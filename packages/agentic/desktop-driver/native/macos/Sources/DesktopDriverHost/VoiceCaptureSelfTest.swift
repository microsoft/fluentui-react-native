import Darwin
import Foundation

extension SelfTestRunner {
  func testVoiceCapture() {
    let token = String(repeating: "a", count: 32)
    let other = String(repeating: "b", count: 32)
    let phrase = "Checked, again."
    let mark = "furnfixture \(token)"
    check(VoiceCaptureChannel.tagged("\(mark) begin")?.kind == .begin, "VoiceOver reads only an exact fixture boundary")
    check(VoiceCaptureChannel.tagged("\(mark) phrase 1 \(phrase)")?.phrase == phrase, "VoiceOver retains fixture phrase punctuation")
    check(VoiceCaptureChannel.tagged("\(mark) end extra") == nil, "VoiceOver refuses an inexact end boundary")
    check(VoiceCaptureChannel.tagged("Private fixture-free text") == nil, "VoiceOver never forwards untagged text")

    func event(_ sequence: UInt64, _ kind: VoiceCaptureChannel.Kind, _ ordinal: Int? = nil, _ text: String? = nil, nonce: String? = nil)
      -> VoiceCaptureChannel.Event
    {
      .init(version: 1, sequence: sequence, kind: kind, token: nonce ?? token, ordinal: ordinal, phrase: text)
    }

    var transcript = VoiceCaptureTranscript(fixtureToken: token, maxEntries: 2, maxBytes: 32)
    transcript.record(event(1, .begin))
    transcript.record(event(2, .phrase, 1, phrase))
    transcript.record(event(3, .phrase, 2, phrase))
    check(transcript.result == nil, "VoiceOver never treats quiet or a repeated phrase as the end")
    transcript.record(event(4, .end, 2))
    check(transcript.result?["complete"] as? Bool == true, "VoiceOver completes only at the authenticated end boundary")
    check(transcript.result?["phrases"] as? [String] == [phrase, phrase], "VoiceOver preserves identical repeated requests")

    var interrupted = VoiceCaptureTranscript(fixtureToken: token, maxEntries: 2, maxBytes: 32)
    interrupted.record(event(1, .begin))
    interrupted.record(event(2, .cancelled))
    interrupted.record(event(3, .end, 0))
    check(interrupted.result?["truncation"] as? String == "gap" && interrupted.result?["complete"] as? Bool == false,
      "VoiceOver cannot complete an interrupted final render")

    var foreign = VoiceCaptureTranscript(fixtureToken: token, maxEntries: 2, maxBytes: 32)
    foreign.record(event(1, .begin))
    foreign.record(event(2, .phrase, 1, phrase))
    foreign.record(event(3, .phrase, 2, "Foreign fixture text.", nonce: other))
    check(foreign.result?["reason"] as? String == "screen-reader-context-lost" && foreign.result?["phrases"] == nil,
      "VoiceOver withholds every phrase after attribution is lost")

    var gap = VoiceCaptureTranscript(fixtureToken: token, maxEntries: 2, maxBytes: 32)
    gap.record(event(1, .begin))
    gap.record(event(3, .end, 0))
    check(gap.result?["truncation"] as? String == "gap", "VoiceOver detects an interrupted stream before the end")

    var overflow = VoiceCaptureTranscript(fixtureToken: token, maxEntries: 2, maxBytes: 4)
    overflow.record(event(1, .begin))
    overflow.record(event(2, .phrase, 1, "ééé"))
    check(overflow.result?["truncation"] as? String == "overflow" && overflow.result?["phrases"] as? [String] == [],
      "VoiceOver measures truncation in bytes and does not return a partial phrase")

    var omitted = VoiceCaptureTranscript(fixtureToken: token, maxEntries: 2, maxBytes: 32)
    omitted.record(event(1, .begin))
    omitted.record(event(2, .phrase, 1, phrase))
    omitted.record(event(3, .end, 2))
    check(omitted.result?["truncation"] as? String == "gap", "VoiceOver rejects a missing fixture ordinal even on a gap-free socket")

    testVoiceCaptureSocket()
  }

  private func testVoiceCaptureSocket() {
    // Darwin user temp directories can exhaust sockaddr_un's path budget before the filename.
    let root = URL(fileURLWithPath: "/tmp/furn-voice-\(UUID().uuidString.prefix(8))", isDirectory: true)
    defer { try? FileManager.default.removeItem(at: root) }
    do {
      let first = try VoiceCaptureListener.open(root, lifetimeMs: 600)
      defer { first.close() }
      do {
        let unexpected = try VoiceCaptureListener.open(root)
        unexpected.close()
        check(false, "VoiceOver capture excludes a second helper")
      } catch VoiceCaptureListener.Refusal.busy {
        check(true, "VoiceOver capture excludes a second helper")
      }
      guard var address = VoiceCaptureChannel.socketAddress(root.appendingPathComponent(VoiceCaptureChannel.socketName).path) else {
        check(false, "VoiceOver fixture socket fits the native address")
        return
      }
      let peer = socket(AF_UNIX, SOCK_STREAM, 0)
      guard peer >= 0 else {
        check(false, "VoiceOver fixture socket opens")
        return
      }
      defer { close(peer) }
      check(VoiceCaptureChannel.withAddress(&address, { Darwin.connect(peer, $0, $1) }) == 0,
        "VoiceOver capture accepts a connection while marked")
      if case .untrusted = first.next(verify: { _ in false }) {
        check(true, "VoiceOver rejects an unverified peer before reading any text")
      } else {
        check(false, "VoiceOver rejects an unverified peer before reading any text")
      }
      if Bundle.main.bundleIdentifier == VoiceCaptureChannel.helperID {
        let payload = Data([0x61, 0x0a])
        let signedPeer = socket(AF_UNIX, SOCK_STREAM, 0)
        if signedPeer >= 0 {
          defer { close(signedPeer) }
          if VoiceCaptureChannel.withAddress(&address, { Darwin.connect(signedPeer, $0, $1) }) == 0 {
            _ = payload.withUnsafeBytes { send(signedPeer, $0.baseAddress, $0.count, 0) }
            if case .data(let actual) = first.next(verify: {
              VoiceCaptureChannel.isPeer($0, expected: Bundle.main.bundleURL, identifier: VoiceCaptureChannel.helperID)
            }) {
              check(actual == payload, "VoiceOver relays data from the exact code-signed peer")
            } else {
              check(false, "VoiceOver relays data from the exact code-signed peer")
            }
          } else {
            check(false, "VoiceOver qualified peer socket connects")
          }
        } else {
          check(false, "VoiceOver qualified peer socket opens")
        }
      }
      try CancellationToken().wait(milliseconds: 700)
      let next = try VoiceCaptureListener.open(root)
      defer { next.close() }
      check(!first.active && next.active, "VoiceOver capture expiry releases the desktop lease without another command")
      next.close()
      let replacement = try VoiceCaptureListener.open(root)
      defer { replacement.close() }
      check(!next.active && replacement.active, "VoiceOver capture close releases the desktop lease immediately")
    } catch {
      check(false, "VoiceOver capture socket ownership and expiry")
    }
  }
}
