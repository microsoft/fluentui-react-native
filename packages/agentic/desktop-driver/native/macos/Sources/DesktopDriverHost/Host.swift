import Foundation
import Darwin

func createHello() -> JSONObject {
  [
    "type": "hello",
    "provider": "macos",
    "architecture": "arm64",
    "buildId": FurnBuildInfo.buildId,
    "sourceDigest": FurnBuildInfo.sourceDigest,
    "minimumOs": "14.0",
    "protocol": [
      "major": 1,
      "minor": 0,
    ],
    "features": [
      "accessibilityActions",
      "accessibilityClick",
      "activeElement",
      "attach",
      "boundedObservation",
      "capture",
      "elementCapture",
      "find",
      "hitTest",
      "inspectApplication",
      "keyboard",
      "launch",
      "performAccessibilityAction",
      "pointer",
      "probe",
      "releaseActions",
      "setWindowRect",
      "source",
      "strictClear",
      "tree",
      "wheel",
      "windowEvents",
    ] + (VoiceOverAnnouncements.compiled ? ["voiceoverFixtureVoice"] : []),
  ]
}

private final class EventSequence: @unchecked Sendable {
  private let lock = NSLock()
  private var value = 0

  func next() -> Int {
    lock.lock()
    defer { lock.unlock() }
    value += 1
    return value
  }
}

private struct PendingRequest {
  let id: String
  let command: String
  let params: JSONObject
}

/// A frame that no conforming client sends. The transport cannot be trusted afterwards, so the helper stops.
private struct TransportViolation: Error, CustomStringConvertible {
  let description: String
}

final class Host {
  private let condition = NSCondition()
  private let token = CancellationToken()
  private let driver: Driver
  private var queue: [PendingRequest] = []
  private var activeID: String?
  private var stopping = false
  private var transportFailed = false
  private var workerThread: Thread?
  private var writer: FrameWriter?
  private var output: FileHandle?
  private let workerDone = DispatchSemaphore(value: 0)
  /// Called on the worker with each request's id and command just before the driver executes it. Set before `run`;
  /// self-tests use it to hold the worker and record dispatch.
  var beforeExecuteForTesting: ((String, String) -> Void)?
  /// Replaces the process exit after the worker finds the transport broken. Set before `run`; self-tests use it to
  /// observe the exit instead of ending the test process.
  var exitForTesting: ((Int32) -> Void)?

  /// Self-tests pass a driver with recording input and a private input lock.
  init(driver: Driver = Driver()) {
    self.driver = driver
  }
  /// Serves FDR1 on the process's standard input and output.
  func run() -> Int32 {
    run(input: .standardInput, output: .standardOutput)
  }

  /// Serves FDR1 on the given handles until the input ends. Self-tests drive the host in process through pipes.
  func run(input: FileHandle, output: FileHandle) -> Int32 {
    // A client that disappears must surface as a failed write that releases input, not as a signal that kills the helper.
    signal(SIGPIPE, SIG_IGN)
    let writer = FrameWriter(output)
    self.writer = writer
    self.output = output
    let eventSequence = EventSequence()
    driver.setWindowClosedPublisher { windowID in
      do {
        try writer.writeJSON([
          "event": "window-closed",
          "payload": ["windowId": windowID],
          "sequence": eventSequence.next(),
          "type": "event",
        ])
      } catch {
        writeDiagnostic("furn-desktop-driver-host: publishing a window event failed: \(error)")
      }
    }
    let reader = FrameReader(input)
    do {
      try writer.writeJSON(createHello())
    } catch {
      writeDiagnostic("furn-desktop-driver-host: writing hello failed: \(error)")
      return 1
    }

    let worker = Thread { [weak self] in
      self?.workerLoop()
    }
    worker.name = "furn-desktop-driver-worker"
    workerThread = worker
    worker.start()

    var exitCode: Int32 = 0
    do {
      var open = true
      while open {
        // This thread runs no run loop either, so its autorelease pool is never drained. The frame reads and the JSON
        // parser autorelease on every request, which would otherwise grow the helper's memory with each one.
        open = try autoreleasepool {
          guard let frame = try reader.read() else {
            return false
          }
          try accept(frame)
          return !isTransportFailed()
        }
      }
    } catch {
      writeDiagnostic("furn-desktop-driver-host: \(error)")
      exitCode = 1
    }
    if isTransportFailed() {
      exitCode = 1
    }

    condition.lock()
    stopping = true
    queue.removeAll()
    token.cancel()
    condition.broadcast()
    condition.unlock()
    workerDone.wait()
    // The client is gone, so nothing will ever release the keys or buttons a cancelled or abandoned command held.
    driver.releaseAnnouncementCapture()
    driver.releaseInput()
    self.writer = nil
    return exitCode
  }

  private func isTransportFailed() -> Bool {
    condition.lock()
    defer { condition.unlock() }
    return transportFailed
  }

  /// Validates one inbound frame, then cancels the request it names or queues it for the worker.
  private func accept(_ frame: Frame) throws {
    if frame.type != .json {
      writeDiagnostic("The native helper ignored an unexpected binary frame on stdin.")
      return
    }
    let value: Any
    do {
      value = try parseJSON(frame.payload)
    } catch {
      throw TransportViolation(description: "A JSON frame on stdin did not contain valid JSON.")
    }
    guard let message = value as? JSONObject else {
      throw TransportViolation(description: "A JSON frame on stdin did not contain a JSON object.")
    }
    let type = message["type"] as? String ?? ""
    let id = message["id"] as? String ?? ""
    if (type == "cancel" || type == "request")
      && (id.isEmpty || id.utf8.count > Framing.maximumCorrelationIDBytes)
    {
      writeDiagnostic("The native helper ignored a request with an invalid correlation identifier.")
      return
    }
    if type == "cancel" {
      handleCancel(id)
      return
    }
    guard type == "request" else {
      writeDiagnostic("The native helper received a message that is not a correlated request.")
      return
    }
    let command = message["command"] as? String ?? ""
    let params = message["params"] as? JSONObject ?? [:]
    condition.lock()
    queue.append(PendingRequest(id: id, command: command, params: params))
    condition.signal()
    condition.unlock()
  }

  private func handleCancel(_ id: String) {
    condition.lock()
    if activeID == id {
      token.cancel()
      condition.unlock()
      return
    }
    // A command that never started cannot have changed anything, and only mutations carry an effect. An id the helper
    // does not hold reports none: a settled request already reported its own effect.
    var effect: MutationEffect? = .noEffect
    if let index = queue.firstIndex(where: { $0.id == id }) {
      let request = queue.remove(at: index)
      if !Driver.isTrackedMutation(request.command) {
        effect = nil
      }
    }
    condition.unlock()
    writeCancelled(id, effect: effect)
  }

  private func workerLoop() {
    defer { workerDone.signal() }
    while true {
      condition.lock()
      while queue.isEmpty && !stopping {
        condition.wait()
      }
      // Once the transport is stopping, queued work has no client left to answer and must not start: it could press
      // keys or buttons nobody will release.
      if stopping {
        queue.removeAll()
        condition.unlock()
        return
      }
      let request = queue.removeFirst()
      activeID = request.id
      token.reset()
      condition.unlock()

      // This thread lives as long as the helper and runs no run loop, so nothing drains its autorelease pool between
      // requests. Draining one per request frees what Accessibility and Foundation autoreleased while serving it;
      // without it every tree read and observation adds to the helper's memory for the life of the session.
      let succeeded = autoreleasepool { process(request) }

      // The helper exits once a dispose has released everything. A dispose that failed or was cancelled left a
      // launched application running under a lease, which only this process can still close, so it must stay up.
      if request.command == "dispose" && succeeded {
        try? output?.synchronize()
        Darwin.exit(EXIT_SUCCESS)
      }
    }
  }

  /// Runs one request to its response, error, or cancellation, and reports whether it answered with a result.
  private func process(_ request: PendingRequest) -> Bool {
    var cancellation: CancelledError?
    var succeeded = false
    do {
      beforeExecuteForTesting?(request.id, request.command)
      let result = try driver.execute(command: request.command, params: request.params, token: token)
      try writeResponse(id: request.id, command: request.command, result: result)
      succeeded = true
    } catch let error as CancelledError {
      cancellation = error
    } catch let error as HelperError {
      writeError(
        id: request.id,
        command: request.command,
        code: error.code,
        message: error.message,
        data: error.data,
        effect: error.effect
      )
    } catch {
      writeError(
        id: request.id,
        command: request.command,
        code: ErrorCode.internalError,
        message: error.localizedDescription
      )
    }

    if let cancellation {
      driver.releaseInput()
      writeCancelled(request.id, effect: cancellation.effect, data: cancellation.data)
    }
    condition.lock()
    activeID = nil
    condition.unlock()
    return succeeded
  }

  private func writeResponse(id: String, command: String, result: CommandResult) throws {
    if let binaryID = result.binaryID, let binaryData = result.binaryData {
      guard 4 + binaryID.utf8.count + binaryData.count <= Framing.maximumBinaryBytes else {
        writeError(
          id: id,
          command: command,
          code: ErrorCode.captureFailed,
          message: "The captured image exceeds the 64 MiB native binary frame limit."
        )
        return
      }
    }
    var response: JSONObject = [
      "type": "response",
      "id": id,
      "result": result.result,
    ]
    if let metadata = result.binaryMetadata {
      response["binary"] = metadata
    }
    let serialized = try serializeJSON(response)
    if serialized.count > Framing.maximumJSONBytes {
      let treeCommand = command == "find" || command == "source" || command == "tree"
      writeError(
        id: id,
        command: command,
        code: treeCommand ? ErrorCode.treeTooLarge : ErrorCode.internalError,
        message: "The native command response exceeds the 8 MiB JSON frame limit."
      )
      return
    }
    try writer?.writeJSON(response)
    if let binaryID = result.binaryID, let binaryData = result.binaryData {
      try writer?.writeBinary(id: binaryID, data: binaryData)
    }
  }

  private func writeError(
    id: String,
    command: String,
    code: String,
    message: String,
    data: JSONObject? = nil,
    effect: MutationEffect? = nil
  ) {
    var errorData = data ?? [:]
    errorData["command"] = bounded(command, bytes: 256)
    var error: JSONObject = [
      "code": code,
      "message": bounded(message, bytes: 4096),
      "data": errorData,
    ]
    if let effect {
      error["effect"] = effect.rawValue
    }
    var response: JSONObject = [
      "type": "response",
      "id": id,
      "error": error,
    ]
    do {
      if try serializeJSON(response).count > Framing.maximumJSONBytes {
        error["data"] = [
          "command": bounded(command, bytes: 256),
          "diagnosticsTruncated": true,
        ]
        response["error"] = error
      }
      try writer?.writeJSON(response)
    } catch {
      transportWriteFailed("Native error write failed: \(error)")
    }
  }

  private func writeCancelled(_ id: String, effect: MutationEffect? = nil, data: JSONObject? = nil) {
    var message: JSONObject = [
      "type": "cancelled",
      "id": id,
    ]
    if let effect {
      message["effect"] = effect.rawValue
    }
    if let data { message["data"] = data }
    do {
      try writer?.writeJSON(message)
    } catch {
      transportWriteFailed("Native cancellation write failed: \(error)")
    }
  }

  /// A response can no longer reach the client. The worker releases whatever input its command still holds and exits;
  /// the reader thread cannot touch input the worker may be using, so it stops the host through the shutdown path.
  private func transportWriteFailed(_ diagnostic: String) {
    writeDiagnostic(diagnostic)
    condition.lock()
    transportFailed = true
    stopping = true
    queue.removeAll()
    token.cancel()
    condition.broadcast()
    let onWorker = Thread.current === workerThread
    condition.unlock()
    if onWorker {
      driver.releaseAnnouncementCapture()
      driver.releaseInput()
      if let exitForTesting {
        exitForTesting(EXIT_FAILURE)
      } else {
        Darwin.exit(EXIT_FAILURE)
      }
    }
  }
}
