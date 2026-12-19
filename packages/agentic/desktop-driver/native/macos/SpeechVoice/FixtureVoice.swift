import AudioToolbox
import AVFoundation
import Darwin
import Foundation

@objc(FurnFixtureVoiceFactory)
final class FixtureVoiceFactory: NSObject, AUAudioUnitFactory {
  func beginRequest(with _: NSExtensionContext) {}

  func createAudioUnit(with description: AudioComponentDescription) throws -> AUAudioUnit {
    try FixtureVoice(description: description)
  }
}

private final class FixtureVoice: AVSpeechSynthesisProviderAudioUnit {
  private let bus: AUAudioUnitBus
  private lazy var buses = AUAudioUnitBusArray(audioUnit: self, busType: .output, busses: [bus])
  private let publisher: FixtureSpeechPublisher

  init(description: AudioComponentDescription) throws {
    guard let format = AVAudioFormat(standardFormatWithSampleRate: 22_050, channels: 1) else {
      throw NSError(domain: NSOSStatusErrorDomain, code: Int(kAudioUnitErr_FormatNotSupported))
    }
    guard let publisher = FixtureSpeechPublisher() else {
      throw NSError(domain: NSOSStatusErrorDomain, code: Int(kAudioUnitErr_FailedInitialization))
    }
    self.publisher = publisher
    bus = try AUAudioUnitBus(format: format)
    try super.init(componentDescription: description, options: [])
  }

  override var outputBusses: AUAudioUnitBusArray { buses }
  override var channelCapabilities: [NSNumber]? { [0, 1] }

  override var speechVoices: [AVSpeechSynthesisProviderVoice] {
    get {
      [.init(name: "FURN Silent Fixture Voice", identifier: VoiceCaptureChannel.voiceID,
        primaryLanguages: [VoiceCaptureChannel.locale], supportedLanguages: [VoiceCaptureChannel.locale])]
    }
    set {}
  }

  override func synthesizeSpeechRequest(_ request: AVSpeechSynthesisProviderRequest) {
    guard VoiceCaptureChannel.isFixtureVoice(request.voice.identifier) else { return }
    // Let AVFoundation interpret the SSML. Never forward the markup or untagged reader text.
    let text = request.ssmlRepresentation.utf8.prefix(32_769).count <= 32_768
      ? AVSpeechUtterance(ssmlRepresentation: request.ssmlRepresentation)?.speechString
      : nil
    publisher.publish(text.flatMap(VoiceCaptureChannel.tagged))
  }

  override func cancelSpeechRequest() {
    publisher.cancel()
  }

  override var internalRenderBlock: AUInternalRenderBlock {
    let publisher = publisher
    return { flags, _, _, _, output, _, _ in
      let request = FurnFixtureRenderSnapshot(publisher.render)
      for buffer in UnsafeMutableAudioBufferListPointer(output) {
        if let data = buffer.mData { memset(data, 0, Int(buffer.mDataByteSize)) }
      }
      flags.pointee.insert([.unitRenderAction_OutputIsSilence, .offlineUnitRenderAction_Complete])
      FurnFixtureRenderComplete(publisher.render, request)
      return noErr
    }
  }
}

/// One stream per voice instance. The audio render callback never performs IPC or retains text.
final class FixtureSpeechPublisher {
  let render: UnsafeMutablePointer<FurnFixtureRenderState>
  private let lock = NSLock()
  private let connect: () -> Int32?
  private var socket: Int32 = -1
  private var sequence: UInt64 = 0
  private var pendingEnd: (tag: VoiceCaptureChannel.Tag, timer: DispatchSourceTimer, deadline: DispatchTime)?

  init?(connect: @escaping () -> Int32? = FixtureSpeechPublisher.connectToHelper) {
    guard let render = FurnFixtureRenderCreate() else { return nil }
    self.render = render
    self.connect = connect
  }

  deinit {
    finishEnd()
    disconnect()
    FurnFixtureRenderDestroy(render)
  }

  func publish(_ tagged: VoiceCaptureChannel.Tag?) {
    lock.lock()
    defer { lock.unlock() }
    finishEnd()
    FurnFixtureRenderBegin(render)
    if let tagged, tagged.kind == .begin {
      disconnect()
      guard let fd = connect() else { return }
      socket = fd
      sequence = 0
    }
    if let tagged, tagged.kind == .end {
      guard socket >= 0 else { return }
      // Observe the atomic render state off the audio thread, even if VoiceOver never calls cancel.
      let timer = DispatchSource.makeTimerSource(queue: .global())
      pendingEnd = (tagged, timer, .now() + .seconds(15))
      timer.setEventHandler { [weak self] in self?.checkEnd() }
      timer.schedule(deadline: .now(), repeating: .milliseconds(5))
      timer.resume()
      return
    }
    send(kind: tagged?.kind ?? .foreign, token: tagged?.token, ordinal: tagged?.ordinal, phrase: tagged?.phrase)
  }

  func cancel() {
    lock.lock()
    defer { lock.unlock() }
    if pendingEnd != nil {
      finishEnd()
    } else if FurnFixtureRenderCancel(render) {
      send(kind: .cancelled, token: nil, ordinal: nil, phrase: nil)
    }
  }

  private func checkEnd() {
    lock.lock()
    defer { lock.unlock() }
    guard let pendingEnd, FurnFixtureRenderIsDone(render) || .now() >= pendingEnd.deadline else { return }
    finishEnd()
  }

  private func finishEnd() {
    guard let pendingEnd else { return }
    self.pendingEnd = nil
    pendingEnd.timer.cancel()
    // Cancellation and the last render compete for the same pending generation.
    if FurnFixtureRenderCancel(render) {
      send(kind: .cancelled, token: nil, ordinal: nil, phrase: nil)
    } else {
      send(kind: .end, token: pendingEnd.tag.token, ordinal: pendingEnd.tag.ordinal, phrase: nil)
    }
    disconnect()
  }

  private func send(kind: VoiceCaptureChannel.Kind, token: String?, ordinal: Int?, phrase: String?) {
    guard socket >= 0 else { return }
    VoiceCaptureChannel.diagnostic("send-\(kind.rawValue)")
    sequence += 1
    let event = VoiceCaptureChannel.Event(version: 1, sequence: sequence, kind: kind, token: token, ordinal: ordinal, phrase: phrase)
    guard var data = try? JSONEncoder().encode(event), data.count < VoiceCaptureChannel.maxFrameBytes else {
      disconnect()
      return
    }
    data.append(0x0a)
    let written = data.withUnsafeBytes { Darwin.send(socket, $0.baseAddress, $0.count, 0) }
    if written != data.count { disconnect() }
  }

  private static func connectToHelper() -> Int32? {
    let bundle = Bundle(for: FixtureVoiceFactory.self)
    guard let directory = VoiceCaptureChannel.directory(bundle: bundle),
      var address = VoiceCaptureChannel.socketAddress(directory.appendingPathComponent(VoiceCaptureChannel.socketName).path)
    else { return nil }
    let fd = Darwin.socket(AF_UNIX, SOCK_STREAM, 0)
    guard fd >= 0 else { return nil }
    guard VoiceCaptureChannel.setSocketFlags(fd),
      VoiceCaptureChannel.withAddress(&address, { Darwin.connect(fd, $0, $1) }) == 0,
      VoiceCaptureChannel.isHelperPeer(fd, voice: bundle)
    else {
      Darwin.close(fd)
      return nil
    }
    return fd
  }

  private func disconnect() {
    if socket >= 0 { Darwin.close(socket) }
    socket = -1
  }
}
