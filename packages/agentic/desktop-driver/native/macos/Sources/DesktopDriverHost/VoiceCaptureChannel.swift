import Darwin
import Foundation
import Security

enum VoiceCaptureChannel {
  static let group = "group.com.microsoft.furn.desktop.speech"
  static let helperID = "com.microsoft.fluentui-react-native.desktop-driver"
  static let extensionID = "\(helperID).fixture-voice"
  static let voiceID = "\(extensionID).en-US"
  static let extensionExecutable = "FurnFixtureVoice"
  static let profile = "furn-fixture-voice-v1"
  static let locale = "en-US"
  static let tokenEnvironment = "FURN_DESKTOP_VOICEOVER_FIXTURE_TOKEN"
  static let maxPhraseBytes = 8_192
  static let maxFrameBytes = 50_000
  static let socketName = "s"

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

  static func directory() -> URL? {
    FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group)
      .map { $0.appendingPathComponent("v1", isDirectory: true) }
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

  /// Both ends belong to this signed bundle. Compare the live peer to the expected on-disk code and exact bundle path.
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
