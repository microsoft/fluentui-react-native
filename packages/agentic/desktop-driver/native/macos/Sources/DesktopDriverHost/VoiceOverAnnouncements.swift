import AppKit
import ApplicationServices
import AVFoundation
import Darwin
import Foundation

private let markLifetimeMs = 15_000
private let captureCommands = ["announcementProbe", "announcementMark", "announcementRead", "announcementClose"]

private func unavailable(_ reason: String) -> JSONObject {
  ["available": false, "reason": reason]
}

private struct VoiceOverIncarnation: Equatable {
  let pid: pid_t
  let start: String
  let version: Int32

  static func current() -> VoiceOverIncarnation? {
    identify(NSRunningApplication.runningApplications(withBundleIdentifier: "com.apple.VoiceOver"))
  }

  static func identify(_ candidates: [NSRunningApplication]) -> VoiceOverIncarnation? {
    guard candidates.count == 1, let candidate = candidates.first, !candidate.isTerminated,
      let identity = try? ServiceIdentity.inspect(candidate.processIdentifier),
      identity.executablePath == "/System/Library/CoreServices/VoiceOver.app/Contents/MacOS/VoiceOver"
    else { return nil }
    return VoiceOverIncarnation(pid: identity.pid, start: identity.startedAt, version: identity.pidVersion)
  }
}

private struct VoiceCaptureRequest {
  let lease: String
  let profile: String
  let locale: String
  let capture: UUID?
  let window: String?
  let mode: String?
  let cursor: UUID?
  let maxEntries: Int
  let maxBytes: Int
  let waitMs: Int

  init(_ command: String, _ params: JSONObject) throws {
    let common = ["leaseId", "screenReader"]
    let extra: [String]
    switch command {
    case "announcementProbe": extra = []
    case "announcementMark": extra = ["captureId", "windowId", "mode"]
    case "announcementRead": extra = ["captureId", "windowId", "mode", "cursor", "maxEntries", "maxBytes", "waitMs"]
    default: extra = ["captureId"]
    }
    guard Set(params.keys) == Set(common + extra),
      let reader = params["screenReader"] as? JSONObject, Set(reader.keys) == ["provider", "profile", "locale"],
      reader["provider"] as? String == "voiceover",
      let profile = reader["profile"] as? String, profile.utf8.count <= 48,
      let locale = reader["locale"] as? String, locale.utf8.count <= 35,
      let lease = params["leaseId"] as? String, !lease.isEmpty, lease.utf8.count <= 128
    else { try fail(ErrorCode.invalidParams, "Invalid VoiceOver announcement context.") }
    self.lease = lease
    self.profile = profile
    self.locale = locale
    capture = try Self.uuid(params, "captureId", required: extra.contains("captureId"))
    cursor = try Self.uuid(params, "cursor", required: extra.contains("cursor"))
    window = params["windowId"] as? String
    mode = params["mode"] as? String
    if extra.contains("windowId") {
      guard let window, !window.isEmpty, window.utf8.count <= 128, mode == "ordered" || mode == "latest" else {
        try fail(ErrorCode.invalidParams, "Invalid VoiceOver announcement window or mode.")
      }
    }
    let read = command == "announcementRead"
    maxEntries = read ? try Self.integer(params, "maxEntries", 1...32) : 32
    maxBytes = read ? try Self.integer(params, "maxBytes", 1...VoiceCaptureChannel.maxPhraseBytes) : VoiceCaptureChannel.maxPhraseBytes
    waitMs = read ? try Self.integer(params, "waitMs", 0...4000) : 0
  }

  private static func uuid(_ params: JSONObject, _ key: String, required: Bool) throws -> UUID? {
    guard required else { return nil }
    guard let text = params[key] as? String, text.utf8.count == 36, let id = UUID(uuidString: text) else {
      try fail(ErrorCode.invalidParams, "Invalid VoiceOver capture identifier.")
    }
    return id
  }

  private static func integer(_ params: JSONObject, _ key: String, _ range: ClosedRange<Int>) throws -> Int {
    guard let number = params[key] as? NSNumber, CFGetTypeID(number) != CFBooleanGetTypeID(),
      let integer = Int(exactly: number.doubleValue), range.contains(integer)
    else { try fail(ErrorCode.invalidParams, "Invalid VoiceOver announcement budget.") }
    return integer
  }
}

/// Collects one bracketed stream. Untagged or foreign content is never included in the result.
struct VoiceCaptureTranscript {
  private let fixtureToken: String
  private let maxEntries: Int
  private let maxBytes: Int
  private var sequence: UInt64 = 0
  private var began = false
  private var bytes = 0
  private var phrases: [String] = []
  private(set) var result: JSONObject?

  init(fixtureToken: String, maxEntries: Int, maxBytes: Int) {
    self.fixtureToken = fixtureToken
    self.maxEntries = maxEntries
    self.maxBytes = maxBytes
  }

  mutating func record(_ event: VoiceCaptureChannel.Event) {
    guard result == nil else { return }
    guard event.version == 1, event.sequence == sequence + 1 else {
      finish("gap")
      return
    }
    sequence = event.sequence
    guard event.kind != .foreign && (event.kind == .cancelled || event.token == fixtureToken) else {
      result = unavailable("screen-reader-context-lost")
      return
    }
    switch event.kind {
    case .begin:
      if began || event.phrase != nil || event.ordinal != nil { finish("gap") }
      began = true
    case .phrase:
      guard began, event.ordinal == phrases.count + 1,
        let phrase = event.phrase, !phrase.isEmpty
      else { finish("gap"); return }
      guard phrases.count < maxEntries, phrase.utf8.count <= maxBytes - bytes else { finish("overflow"); return }
      guard !phrase.contains(fixtureToken) else {
        result = unavailable("screen-reader-context-lost")
        return
      }
      phrases.append(phrase)
      bytes += phrase.utf8.count
    case .end:
      finish(began && event.phrase == nil && event.ordinal == phrases.count ? nil : "gap")
    case .cancelled: finish("gap")
    case .overflow: finish("overflow")
    case .foreign: break
    }
  }

  mutating func finish(_ truncation: String?) {
    result = ["available": true, "phrases": phrases, "complete": truncation == nil, "truncation": truncation as Any? ?? NSNull()]
  }
}

/// A Unix socket is open only for a marked capture. All descriptor access, including expiry, uses the same mutex.
final class VoiceCaptureListener: @unchecked Sendable {
  private let mutex = NSLock()
  private let filename: String
  private let ownerDescriptor: Int32
  private let endpoint: stat
  private var listener: Int32
  private var peer: Int32 = -1

  enum Read { case pending, ended, untrusted, data(Data) }

  private init(filename: String, owner: Int32, endpoint: stat, listener: Int32, lifetimeMs: Int) {
    self.filename = filename
    ownerDescriptor = owner
    self.endpoint = endpoint
    self.listener = listener
    DispatchQueue.global().asyncAfter(deadline: .now() + .milliseconds(lifetimeMs)) { [weak self] in self?.close() }
  }

  static func open(_ root: URL, lifetimeMs: Int = markLifetimeMs) throws -> VoiceCaptureListener {
    var status = stat()
    if lstat(root.path, &status) != 0, errno == ENOENT { _ = mkdir(root.path, 0o700) }
    guard lstat(root.path, &status) == 0, status.st_uid == getuid(),
      status.st_mode & S_IFMT == S_IFDIR, status.st_mode & 0o077 == 0
    else { throw Refusal.context }
    let lockPath = root.appendingPathComponent("owner").path
    let owner = Darwin.open(lockPath, O_CREAT | O_RDWR | O_CLOEXEC | O_NOFOLLOW, 0o600)
    guard owner >= 0 else { throw Refusal.context }
    var held = false
    defer { if !held { Darwin.close(owner) } }
    guard fstat(owner, &status) == 0, status.st_uid == getuid(), status.st_nlink == 1,
      status.st_mode & S_IFMT == S_IFREG, status.st_mode & 0o077 == 0
    else { throw Refusal.context }
    guard flock(owner, LOCK_EX | LOCK_NB) == 0 else { throw errno == EWOULDBLOCK ? Refusal.busy : Refusal.context }
    let filename = root.appendingPathComponent(VoiceCaptureChannel.socketName).path
    guard var address = VoiceCaptureChannel.socketAddress(filename) else { throw Refusal.context }
    if lstat(filename, &status) == 0 {
      guard status.st_mode & S_IFMT == S_IFSOCK, status.st_uid == getuid(), unlink(filename) == 0 else { throw Refusal.context }
    } else if errno != ENOENT { throw Refusal.context }

    let listener = Darwin.socket(AF_UNIX, SOCK_STREAM, 0)
    guard listener >= 0 else { throw Refusal.context }
    defer { if !held { Darwin.close(listener) } }
    guard VoiceCaptureChannel.setSocketFlags(listener),
      VoiceCaptureChannel.withAddress(&address, { Darwin.bind(listener, $0, $1) }) == 0
    else { throw Refusal.context }
    guard chmod(filename, 0o600) == 0, lstat(filename, &status) == 0, listen(listener, 1) == 0 else {
      _ = unlink(filename)
      throw Refusal.context
    }
    held = true
    return VoiceCaptureListener(filename: filename, owner: owner, endpoint: status, listener: listener, lifetimeMs: lifetimeMs)
  }

  enum Refusal: Error { case busy, context }

  var active: Bool { mutex.withLock { listener >= 0 } }

  func next(verify: (Int32) -> Bool) -> Read {
    mutex.withLock {
      guard listener >= 0 else { return .ended }
      if peer < 0 {
        let candidate = Darwin.accept(listener, nil, nil)
        if candidate < 0 { return errno == EWOULDBLOCK || errno == EINTR ? .pending : .ended }
        guard VoiceCaptureChannel.setSocketFlags(candidate), verify(candidate) else {
          Darwin.close(candidate)
          return .untrusted
        }
        peer = candidate
      }
      var buffer = [UInt8](repeating: 0, count: 4096)
      let received = recv(peer, &buffer, buffer.count, 0)
      if received < 0, errno == EWOULDBLOCK || errno == EINTR { return .pending }
      return received > 0 ? .data(Data(buffer.prefix(received))) : .ended
    }
  }

  func close() {
    mutex.withLock {
      guard listener >= 0 else { return }
      if peer >= 0 { Darwin.close(peer) }
      Darwin.close(listener)
      listener = -1
      peer = -1
      var status = stat()
      if lstat(filename, &status) == 0, status.st_dev == endpoint.st_dev, status.st_ino == endpoint.st_ino {
        _ = unlink(filename)
      }
      Darwin.close(ownerDescriptor)
    }
  }

  deinit { close() }
}

final class VoiceOverAnnouncements {
  private struct Mark {
    let lease: String
    let capture: UUID
    let window: String
    let cursor: UUID
    let reader: VoiceOverIncarnation
    let listener: VoiceCaptureListener
  }
  private var mark: Mark?
  private var lostBoundary = false

  static func handles(_ command: String) -> Bool { captureCommands.contains(command) }

  static var extensionURL: URL {
    Bundle.main.bundleURL.appendingPathComponent("Contents/PlugIns/\(VoiceCaptureChannel.extensionExecutable).appex")
  }

  static var compiled: Bool { Bundle(url: extensionURL)?.bundleIdentifier == VoiceCaptureChannel.extensionID }

  func close(lease: String? = nil, window: String? = nil, complete: Bool = false) {
    guard let mark, lease == nil || mark.lease == lease, window == nil || mark.window == window else { return }
    self.mark = nil
    mark.listener.close()
    if !complete { lostBoundary = true }
  }

  func willActivate(window: String) {
    if let mark, mark.window != window { close() }
  }

  func execute(
    _ command: String, params: JSONObject, applications: ApplicationManager, token: CancellationToken
  ) throws -> Any {
    let request = try VoiceCaptureRequest(command, params)
    if command == "announcementClose" {
      if mark?.capture == request.capture, mark?.lease == request.lease { close() }
      return NSNull()
    }
    guard Self.compiled else { return unavailable("announcements-unsupported") }
    guard request.profile == VoiceCaptureChannel.profile, request.locale == VoiceCaptureChannel.locale,
      let fixtureToken = ProcessInfo.processInfo.environment[VoiceCaptureChannel.tokenEnvironment],
      VoiceCaptureChannel.isToken(fixtureToken)
    else { return unavailable("screen-reader-profile-mismatch") }
    guard !lostBoundary else { return unavailable("screen-reader-context-lost") }
    guard applications.announcementLeaseIsLive(request.lease), Self.isOnConsole else {
      close(lease: request.lease)
      return unavailable("screen-reader-context-lost")
    }
    guard AXIsProcessTrusted() else {
      close(lease: request.lease)
      return unavailable("screen-reader-permission")
    }
    let candidates = NSRunningApplication.runningApplications(withBundleIdentifier: "com.apple.VoiceOver")
    guard !candidates.isEmpty else {
      close(lease: request.lease)
      return unavailable("screen-reader-not-running")
    }
    guard let reader = VoiceOverIncarnation.identify(candidates) else {
      close(lease: request.lease)
      return unavailable("screen-reader-context-lost")
    }
    if command == "announcementProbe" {
      guard VoiceCaptureChannel.directory() != nil,
        AVSpeechSynthesisVoice(identifier: VoiceCaptureChannel.systemVoiceID) != nil
          || AVSpeechSynthesisVoice(identifier: VoiceCaptureChannel.voiceID) != nil
      else {
        return unavailable("screen-reader-profile-mismatch")
      }
      return ["available": true, "modes": ["ordered"]]
    }
    guard let capture = request.capture, let window = request.window, request.mode == "ordered" else {
      return unavailable("announcements-unsupported")
    }
    guard Self.contextIsCurrent(applications, lease: request.lease, window: window, reader: reader) else {
      close(lease: request.lease)
      return unavailable("screen-reader-context-lost")
    }
    if command == "announcementMark" {
      if let mark, mark.listener.active && mark.capture != capture { return unavailable("screen-reader-busy") }
      close()
      guard !lostBoundary else { return unavailable("screen-reader-context-lost") }
      guard let directory = VoiceCaptureChannel.directory() else { return unavailable("screen-reader-permission") }
      let listener: VoiceCaptureListener
      do { listener = try VoiceCaptureListener.open(directory) }
      catch VoiceCaptureListener.Refusal.busy { return unavailable("screen-reader-busy") }
      catch { return unavailable("screen-reader-context-lost") }
      do { try token.throwIfCancelled() }
      catch { listener.close(); throw error }
      let cursor = UUID()
      mark = Mark(lease: request.lease, capture: capture, window: window, cursor: cursor, reader: reader, listener: listener)
      return ["available": true, "cursor": cursor.uuidString.lowercased()]
    }
    guard let mark, mark.capture == capture, mark.lease == request.lease,
      mark.window == window, mark.cursor == request.cursor
    else { return unavailable("announcement-mark-expired") }
    var complete = false
    defer { close(complete: complete) }
    guard mark.listener.active else { return unavailable("announcement-mark-expired") }
    guard mark.reader == reader else { return unavailable("screen-reader-context-lost") }
    let result = try read(
      request, mark: mark, fixtureToken: fixtureToken, applications: applications, token: token
    )
    complete = result["complete"] as? Bool == true
    return result
  }

  private func read(
    _ request: VoiceCaptureRequest, mark: Mark, fixtureToken: String, applications: ApplicationManager, token: CancellationToken
  ) throws -> JSONObject {
    let deadline = DispatchTime.now() + .milliseconds(request.waitMs)
    var transcript = VoiceCaptureTranscript(fixtureToken: fixtureToken, maxEntries: request.maxEntries, maxBytes: request.maxBytes)
    var partial = Data()
    repeat {
      try token.throwIfCancelled()
      switch mark.listener.next(verify: { VoiceCaptureChannel.isPeer($0, expected: Self.extensionURL, identifier: VoiceCaptureChannel.extensionID) }) {
      case .untrusted: return unavailable("screen-reader-context-lost")
      case .ended: transcript.finish("gap")
      case .pending:
        if DispatchTime.now() >= deadline { transcript.finish("deadline") }
        else { try token.wait(milliseconds: 15) }
      case .data(let data):
        partial.append(data)
        while let delimiter = partial.firstIndex(of: 0x0a), transcript.result == nil {
          guard delimiter - partial.startIndex < VoiceCaptureChannel.maxFrameBytes,
            let event = try? JSONDecoder().decode(VoiceCaptureChannel.Event.self, from: partial.prefix(upTo: delimiter))
          else {
            transcript.finish("gap")
            break
          }
          transcript.record(event)
          partial.removeSubrange(partial.startIndex...delimiter)
        }
        if transcript.result == nil, partial.count >= VoiceCaptureChannel.maxFrameBytes { transcript.finish("overflow") }
        if request.waitMs > 0, transcript.result == nil, DispatchTime.now() >= deadline { transcript.finish("deadline") }
      }
    } while transcript.result == nil
    try token.throwIfCancelled()
    guard mark.listener.active, Self.contextIsCurrent(applications, lease: mark.lease, window: mark.window, reader: mark.reader) else {
      return unavailable("screen-reader-context-lost")
    }
    return transcript.result ?? unavailable("screen-reader-context-lost")
  }

  private static var isOnConsole: Bool {
    let state = LoginSessionState.current()
    return state.available && state.onConsole == true && state.loginDone == true && state.screenLocked == false
  }

  private static func contextIsCurrent(
    _ applications: ApplicationManager, lease: String, window: String, reader: VoiceOverIncarnation
  ) -> Bool {
    isOnConsole && VoiceOverIncarnation.current() == reader && applications.announcementWindowIsFocused(window, leaseID: lease)
  }
}
