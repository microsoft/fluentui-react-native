import Darwin
import Foundation

@main
struct FixtureVoiceTest {
  enum Cancellation { case beforeRender, afterRender, none }

  static func main() throws {
    try check(.beforeRender, expected: .cancelled)
    try check(.afterRender, expected: .end)
    try check(.none, expected: .end)
  }

  private static func check(_ cancellation: Cancellation, expected: VoiceCaptureChannel.Kind) throws {
    var pair: [Int32] = [-1, -1]
    precondition(socketpair(AF_UNIX, SOCK_STREAM, 0, &pair) == 0)
    let reader = FileHandle(fileDescriptor: pair[0], closeOnDealloc: true)
    let publisher = FixtureSpeechPublisher(connect: { pair[1] })!
    let mark = "furnfixture \(String(repeating: "a", count: 32))"
    publisher.publish(VoiceCaptureChannel.tagged("\(mark) begin"))
    FurnFixtureRenderComplete(publisher.render, FurnFixtureRenderSnapshot(publisher.render))
    publisher.publish(VoiceCaptureChannel.tagged("\(mark) end 0"))
    let final = FurnFixtureRenderSnapshot(publisher.render)
    if cancellation == .beforeRender { publisher.cancel() }
    FurnFixtureRenderComplete(publisher.render, final)
    if cancellation == .afterRender { publisher.cancel() }

    let data = try withExtendedLifetime(publisher) { try reader.readToEnd() }
    let events = try data!.split(separator: 0x0a).map { try JSONDecoder().decode(VoiceCaptureChannel.Event.self, from: Data($0)) }
    precondition(events.map(\.kind) == [.begin, expected], "Unexpected final event for \(cancellation)")
  }
}
