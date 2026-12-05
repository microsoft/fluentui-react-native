import Darwin
import Foundation
import OSLog
import Security

enum VoiceCaptureChannel {
  private static let registeredGroup = "group.com.microsoft.furn.desktop.speech"
  static let helperID = "com.microsoft.fluentui-react-native.desktop-driver"
  static let extensionID = "\(helperID).fixture-voice"
  static let voiceID = "\(extensionID).en-US"
  static let systemVoiceID = "\(extensionID).\(voiceID)"
  static let extensionExecutable = "FurnFixtureVoice"
  static let profile = "furn-fixture-voice-v1"
  static let locale = "en-US"
  static let tokenEnvironment = "FURN_DESKTOP_VOICEOVER_FIXTURE_TOKEN"
  static let maxPhraseBytes = 8_192
  static let maxFrameBytes = 50_000
  static let socketName = "s"
  private static let logger = Logger(subsystem: helperID, category: "fixture-voice")

  static func diagnostic(_ stage: String) {
    logger.info("fixture voice: \(stage, privacy: .public)")
  }

  static func isFixtureVoice(_ identifier: String) -> Bool {
    identifier == voiceID || identifier == systemVoiceID
  }

  enum Kind: String, Codable { case begin, phrase, end, foreign, cancelled, overflow }

  struct Tag {
    let kind: Kind
    let token: String
    let ordinal: Int?
    let phrase: String?
  }

  struct Event: Codable {
    let version: Int
    let sequence: UInt64
    let kind: Kind
    let token: String?
    let ordinal: Int?
    let phrase: String?
  }

  static func isToken(_ token: String) -> Bool {
    token.utf8.count == 32 && token.utf8.allSatisfy { (48...57).contains($0) || (97...102).contains($0) }
  }

  /// The marker comes from the test fixture, never from a reader/desktop control command.
  static func tagged(_ text: String) -> Tag? {
    let fields = text.split(separator: " ", maxSplits: 4, omittingEmptySubsequences: false)
    guard fields.count >= 3, fields[0] == "furnfixture", isToken(String(fields[1])),
      let kind = Kind(rawValue: String(fields[2]))
    else { return nil }
    let token = String(fields[1])
    if kind == .begin, fields.count == 3 { return Tag(kind: kind, token: token, ordinal: nil, phrase: nil) }
    guard fields.count >= 4, fields[3].utf8.count <= 3,
      fields[3].utf8.allSatisfy({ (48...57).contains($0) }), let ordinal = Int(fields[3])
    else { return nil }
    if kind == .end, fields.count == 4 { return Tag(kind: kind, token: token, ordinal: ordinal, phrase: nil) }
    if kind == .phrase, fields.count == 5, !fields[4].isEmpty {
      if fields[4].utf8.count > maxPhraseBytes { return Tag(kind: .overflow, token: token, ordinal: nil, phrase: nil) }
      return Tag(kind: kind, token: token, ordinal: ordinal, phrase: String(fields[4]))
    }
    return nil
  }

  static func directory(bundle: Bundle = .main) -> URL? {
    guard let signing = signingInformation(for: bundle),
      let entitlements = signing[kSecCodeInfoEntitlementsDict as String] as? [String: Any],
      let groups = entitlements["com.apple.security.application-groups"] as? [String],
      groups.count == 1, let group = groups.first
    else { return nil }
    let team = signing[kSecCodeInfoTeamIdentifier as String] as? String
    guard group == registeredGroup || team.map({ "\($0).furn.desktop.speech" }) == group else { return nil }
    return FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group)
      .map { $0.appendingPathComponent("v1", isDirectory: true) }
  }

  private static func signingInformation(for bundle: Bundle) -> [String: Any]? {
    let flags = SecCSFlags()
    var code: SecStaticCode?
    var info: CFDictionary?
    guard SecStaticCodeCreateWithPath(bundle.bundleURL as CFURL, flags, &code) == errSecSuccess, let code,
      SecCodeCopySigningInformation(code, SecCSFlags(rawValue: kSecCSSigningInformation), &info) == errSecSuccess
    else { return nil }
    return info as? [String: Any]
  }

  static func socketAddress(_ path: String) -> sockaddr_un? {
    var address = sockaddr_un()
    let bytes = Array(path.utf8CString)
    let capacity = MemoryLayout.size(ofValue: address.sun_path)
    guard bytes.count <= capacity else { return nil }
    address.sun_family = sa_family_t(AF_UNIX)
    address.sun_len = UInt8(MemoryLayout<sockaddr_un>.size)
    withUnsafeMutableBytes(of: &address.sun_path) { $0.copyBytes(from: bytes.map { UInt8(bitPattern: $0) }) }
    return address
  }

  static func withAddress<T>(_ address: inout sockaddr_un, _ body: (UnsafePointer<sockaddr>, socklen_t) -> T) -> T {
    withUnsafePointer(to: &address) { pointer in
      pointer.withMemoryRebound(to: sockaddr.self, capacity: 1) { body($0, socklen_t(MemoryLayout<sockaddr_un>.size)) }
    }
  }

  static func setSocketFlags(_ fd: Int32) -> Bool {
    var yes: Int32 = 1
    return fcntl(fd, F_SETFD, FD_CLOEXEC) == 0
      && fcntl(fd, F_SETFL, O_NONBLOCK) == 0
      && setsockopt(fd, SOL_SOCKET, SO_NOSIGPIPE, &yes, socklen_t(MemoryLayout<Int32>.size)) == 0
  }

  /// The extension cannot read the containing app directory from its sandbox.
  static func isHelperPeer(_ socket: Int32, voice: Bundle) -> Bool {
    var uid: uid_t = 0
    var gid: gid_t = 0
    var audit = audit_token_t()
    var auditSize = socklen_t(MemoryLayout<audit_token_t>.size)
    guard getpeereid(socket, &uid, &gid) == 0, uid == getuid(),
      getsockopt(socket, SOL_LOCAL, LOCAL_PEERTOKEN, &audit, &auditSize) == 0,
      auditSize == MemoryLayout<audit_token_t>.size
    else { diagnostic("helper-audit-token-unavailable"); return false }
    let expected = voice.bundleURL.deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
    let executable = expected.appendingPathComponent("Contents/MacOS/furn-desktop-driver-host")
    guard let signing = signingInformation(for: voice),
      let team = signing[kSecCodeInfoTeamIdentifier as String] as? String,
      let ownLeaf = (signing[kSecCodeInfoCertificates as String] as? [SecCertificate])?.first
    else { diagnostic("extension-signature-unavailable"); return false }
    let token = withUnsafeBytes(of: &audit) { Data($0) }
    let attributes = [
      kSecGuestAttributeAudit as String: token,
      kSecGuestAttributeDynamicCode as String: true,
    ] as [String: Any]
    let flags = SecCSFlags()
    var peer: SecCode?
    var signature: SecStaticCode?
    var info: CFDictionary?
    let lookup = SecCodeCopyGuestWithAttributes(nil, attributes as CFDictionary, flags, &peer)
    guard lookup == errSecSuccess, let peer else { diagnostic("helper-lookup-\(lookup)"); return false }
    let validity = SecCodeCheckValidity(peer, flags, nil)
    guard validity == errSecSuccess else { diagnostic("helper-validity-\(validity)"); return false }
    var codePath: CFURL?
    guard
      SecCodeCopyStaticCode(peer, flags, &signature) == errSecSuccess, let signature,
      SecCodeCopyPath(signature, flags, &codePath) == errSecSuccess, let codePath,
      [expected, executable].contains(where: { $0.standardizedFileURL == (codePath as URL).standardizedFileURL })
    else { diagnostic("helper-path-mismatch"); return false }
    guard
      SecCodeCopySigningInformation(signature, SecCSFlags(rawValue: kSecCSSigningInformation | kSecCSSkipResourceDirectory), &info) == errSecSuccess,
      let reported = info as? [String: Any],
      reported[kSecCodeInfoIdentifier as String] as? String == helperID,
      reported[kSecCodeInfoTeamIdentifier as String] as? String == team,
      let peerLeaf = (reported[kSecCodeInfoCertificates as String] as? [SecCertificate])?.first
    else { diagnostic("helper-signature-unavailable"); return false }
    let matches = (SecCertificateCopyData(peerLeaf) as Data) == (SecCertificateCopyData(ownLeaf) as Data)
    diagnostic(matches ? "helper-authenticated" : "helper-certificate-mismatch")
    return matches
  }

  /// The host checks the live voice peer against its exact signed on-disk extension.
  static func isPeer(_ socket: Int32, expected: URL, identifier: String) -> Bool {
    var uid: uid_t = 0
    var gid: gid_t = 0
    var pid: pid_t = 0
    var size = socklen_t(MemoryLayout<pid_t>.size)
    guard getpeereid(socket, &uid, &gid) == 0, uid == getuid(),
      getsockopt(socket, SOL_LOCAL, LOCAL_PEERPID, &pid, &size) == 0, pid > 0
    else { return false }
    let flags = SecCSFlags()
    var peer: SecCode?
    var peerStatic: SecStaticCode?
    var reference: SecStaticCode?
    var requirement: SecRequirement?
    var path: CFURL?
    var info: CFDictionary?
    guard let bundle = Bundle(url: expected), let executable = bundle.executableURL else { return false }
    guard SecCodeCopyGuestWithAttributes(nil, [kSecGuestAttributePid as String: Int(pid)] as CFDictionary, flags, &peer) == errSecSuccess,
      let peer, SecCodeCopyStaticCode(peer, flags, &peerStatic) == errSecSuccess, let peerStatic,
      SecCodeCopyPath(peerStatic, flags, &path) == errSecSuccess, let path,
      [expected, executable].contains(where: { $0.standardizedFileURL == (path as URL).standardizedFileURL }),
      SecStaticCodeCreateWithPath(expected as CFURL, flags, &reference) == errSecSuccess, let reference,
      SecCodeCopySigningInformation(reference, SecCSFlags(rawValue: kSecCSSigningInformation), &info) == errSecSuccess,
      let values = info as? [String: Any], values[kSecCodeInfoIdentifier as String] as? String == identifier,
      SecCodeCopyDesignatedRequirement(reference, flags, &requirement) == errSecSuccess, let requirement
    else { return false }
    return SecCodeCheckValidity(peer, flags, requirement) == errSecSuccess
  }
}
