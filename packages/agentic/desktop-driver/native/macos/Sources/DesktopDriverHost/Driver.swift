import AppKit
import ApplicationServices
import Foundation

struct CommandResult {
  var result: Any = NSNull()
  var binaryID: String?
  var binaryData: Data?
  var binaryMetadata: JSONObject?
}

struct ActionOriginFrames {
  let element: (String, CancellationToken) throws -> CGRect?
  let viewport: () throws -> CGRect?
}

final class Driver {
  // Commands whose failure or cancellation can leave the target changed. Lifecycle commands are not tracked.
  private static let trackedMutations: Set<String> = [
    "activate", "clear", "click", "closeWindow", "performAccessibilityAction", "performActions", "releaseActions",
    "sendKeys", "setWindowRect",
  ]

  static func isTrackedMutation(_ command: String) -> Bool {
    trackedMutations.contains(command)
  }

  private let applications = ApplicationManager()
  private let effects: EffectLedger
  private let accessibility: AccessibilityEngine
  private let input: InputController
  private let capture = CaptureEngine()
  private let announcements = VoiceOverAnnouncements()
  private let inputLock: PhysicalInputLock
  private let actionOriginFrames: ActionOriginFrames?
  private let actionTargetOwnership: ActionTargetOwnership?
  private var persistentInputLock = false
  // Commands execute serially on the worker thread, so one current journal entry is sufficient.
  private var journalEntry: Int?

  /// Input and action data sources are replaceable so self-tests do not depend on live UI or post events.
  init(
    effects: EffectLedger = EffectLedger(),
    input: InputController? = nil,
    inputLock: PhysicalInputLock = .shared,
    actionOriginFrames: ActionOriginFrames? = nil,
    actionTargetOwnership: ActionTargetOwnership? = nil
  ) {
    self.effects = effects
    self.inputLock = inputLock
    self.actionOriginFrames = actionOriginFrames
    self.actionTargetOwnership = actionTargetOwnership
    accessibility = AccessibilityEngine(effects: effects)
    self.input = input ?? InputController(effects: effects)
  }

  /// Publishes advisory `window-closed` events for tracked windows that Accessibility reports destroyed.
  func setWindowClosedPublisher(_ publish: @escaping (String) -> Void) {
    applications.windowEvents.publishWindowClosed = publish
  }

  func execute(command: String, params: JSONObject, token: CancellationToken) throws -> CommandResult {
    let entry = applications.commands.begin(command, detail: VoiceOverAnnouncements.handles(command) ? [:] : journalDetail(params))
    journalEntry = entry
    defer { journalEntry = nil }
    let tracked = Self.trackedMutations.contains(command)
    effects.reset()
    do {
      let result = try executeCommand(command: command, params: params, token: token)
      applications.commands.finish(entry, outcome: "ok", detail: journalResult(command, result.result))
      return result
    } catch var error as HelperError {
      applications.commands.finish(entry, outcome: error.code, detail: failureDetail(tracked))
      if tracked {
        error.effect = effects.effect
      }
      throw error
    } catch var error as CancelledError {
      applications.commands.finish(entry, outcome: "cancelled", detail: failureDetail(tracked))
      if tracked { error.effect = effects.effect }
      throw error
    } catch {
      applications.commands.finish(entry, outcome: "internal-error", detail: failureDetail(tracked))
      guard tracked else {
        throw error
      }
      throw HelperError(code: ErrorCode.internalError, message: error.localizedDescription, effect: effects.effect)
    }
  }

  private func failureDetail(_ tracked: Bool) -> JSONObject {
    tracked ? ["effect": effects.effect.rawValue] : [:]
  }

  // Journal only identifiers needed to correlate commands with window events, never text or native handles.
  private func journalDetail(_ params: JSONObject) -> JSONObject {
    var detail: JSONObject = [:]
    for key in ["elementId", "windowId", "mode"] {
      if let value = params[key] as? String {
        detail[key] = bounded(value, bytes: 128)
      }
    }
    return detail
  }

  private func journalResult(_ command: String, _ result: Any) -> JSONObject {
    guard command == "windows", let windows = result as? [JSONObject] else {
      return [:]
    }
    return ["windowIds": windows.compactMap { $0["id"] as? String }]
  }

  private func executeCommand(command: String, params: JSONObject, token: CancellationToken) throws -> CommandResult {
    try token.throwIfCancelled()
    if VoiceOverAnnouncements.handles(command) {
      return CommandResult(result: try announcements.execute(command, params: params, applications: applications, token: token))
    }
    switch command {
    case "probe":
      return CommandResult(result: probe(params))
    case "launch":
      return CommandResult(result: try applications.launch(params, token: token).json())
    case "attach":
      return CommandResult(result: try applications.attach(params, token: token).json())
    case "inspectApplication":
      return CommandResult(result: try applications.inspectApplication(params, token: token))
    case "closeApplication":
      let lease = try requireObject(params["lease"], "The closeApplication request is missing its lease.")
      let leaseID = try requireString(lease, "id")
      announcements.close(lease: leaseID)
      // Element records go only once the application is proven gone: a failed close keeps the lease, and the caller
      // still needs the records to retry.
      for windowID in try applications.closeApplication(leaseID, token: token) {
        accessibility.forgetWindow(windowID)
      }
      return CommandResult()
    case "windows":
      let lease = try requireObject(params["lease"], "The windows request is missing its lease.")
      let records = try applications.listWindows(try requireString(lease, "id"), token: token)
      return CommandResult(result: try records.map(windowJSON))
    case "windowEvents":
      let lease = try requireObject(params["lease"], "The windowEvents request is missing its lease.")
      return CommandResult(result: try applications.windowEventLog(try requireString(lease, "id")))
    case "closeWindow":
      let windowID = try requireString(params, "windowId")
      let window = try applications.requireWindow(windowID)
      announcements.close(window: windowID)
      try withFocusLock(token: token) {
        applications.windowEvents.beginHelperClose(windowID: windowID)
        do {
          try closeWindow(window)
        } catch {
          applications.windowEvents.cancelHelperClose(windowID: windowID)
          throw error
        }
      }
      accessibility.forgetWindow(windowID)
      applications.forgetWindow(windowID)
      return CommandResult()
    case "activate":
      let window = try applications.requireWindow(try requireString(params, "windowId"))
      announcements.willActivate(window: window.id)
      try withFocusLock(token: token) {
        try activate(window, token: token)
      }
      return CommandResult()
    case "getWindowRect":
      let window = try applications.requireWindow(try requireString(params, "windowId"))
      return CommandResult(result: rectJSON(try window.currentFrame()))
    case "setWindowRect":
      let window = try applications.requireWindow(try requireString(params, "windowId"))
      let rect = try requireObject(params["rect"], "The setWindowRect request is missing its rectangle.")
      let frame = try withFocusLock(token: token) {
        try setWindowRect(window, requested: rect, token: token)
      }
      return CommandResult(result: rectJSON(frame))
    case "find":
      let root = try requireObject(params["root"], "The find request requires a root and a selector.")
      let selector = try requireObject(params["selector"], "The find request requires a root and a selector.")
      let window = try applications.requireWindow(try requireString(root, "windowId"))
      guard let lease = applications.lease(for: window) else {
        try fail(ErrorCode.noSuchLease, "The requested window no longer belongs to a held application lease.")
      }
      let snapshots = try accessibility.find(
        window: window,
        lease: lease,
        rootElementID: optionalString(root, "elementId"),
        selector: selector,
        token: token
      )
      return CommandResult(result: snapshots.map { $0.json() })
    case "snapshot":
      let elementID = try requireString(params, "elementId")
      let window = try windowForElement(elementID)
      return CommandResult(result: try accessibility.snapshot(elementID: elementID, window: window, token: token).json())
    case "accessibilityActions":
      let actions = try accessibility.accessibilityActions(try requireString(params, "elementId"), token: token)
      return CommandResult(result: ["actions": actions.names, "keys": actions.keys])
    case "performAccessibilityAction":
      let elementID = try requireString(params, "elementId")
      let key = try requireString(params, "key")
      _ = try accessibility.snapshot(elementID: elementID, window: try windowForElement(elementID), token: token)
      try accessibility.performAccessibilityAction(elementID, key: key, token: token)
      return CommandResult()
    case "observe":
      let request = try ObserveRequest.parse(params)
      let window = try applications.requireWindow(request.windowID)
      // `no-such-lease` has no Node translation, and a window without a lease is not one a caller can observe.
      guard let lease = applications.lease(for: window) else {
        try fail(ErrorCode.noSuchWindow, "The requested window no longer belongs to a held application lease.")
      }
      return CommandResult(result: try accessibility.observe(request, window: window, lease: lease, token: token).json())
    case "releaseElements":
      let released = accessibility.releaseRecords(try parseReleasedElementIDs(params))
      return CommandResult(result: ["released": released])
    case "activeElement":
      let window = try applications.requireWindow(try requireString(params, "windowId"))
      let snapshot = try accessibility.activeElement(window: window, token: token)
      return CommandResult(result: snapshot?.json() ?? NSNull())
    case "hitTest":
      let window = try applications.requireWindow(try requireString(params, "windowId"))
      let snapshot = try accessibility.hitTest(
        window: window,
        x: CGFloat(number(params, "x")),
        y: CGFloat(number(params, "y")),
        token: token
      )
      return CommandResult(result: snapshot?.json() ?? NSNull())
    case "click":
      try click(
        elementID: try requireString(params, "elementId"),
        mode: optionalString(params, "mode") ?? "auto",
        token: token
      )
      return CommandResult()
    case "clear":
      let elementID = try requireString(params, "elementId")
      let mechanism = try clearMechanism(params)
      return CommandResult(result: ["mechanism": try clear(elementID: elementID, mechanism: mechanism, token: token)])
    case "sendKeys":
      guard let text = params["text"] as? String else {
        try fail(ErrorCode.invalidParams, "The sendKeys request requires a string \"text\".")
      }
      try sendKeys(elementID: try requireString(params, "elementId"), text: text, token: token)
      return CommandResult()
    case "performActions":
      guard let actions = params["actions"] as? [Any] else {
        try fail(ErrorCode.invalidParams, "The performActions request requires an array of input sources.")
      }
      try withPhysicalInput(token: token) {
        try performActions(actions, token: token)
      }
      return CommandResult()
    case "releaseActions":
      // With nothing pressed there is nothing to release, so an idle helper must not queue behind another helper's
      // physical input for a release that cannot do anything.
      guard persistentInputLock || input.hasDepressedInput else {
        return CommandResult()
      }
      try withPhysicalInput(token: token) {
        input.releaseAll()
      }
      return CommandResult()
    case "captureWindow":
      let window = try applications.requireWindow(try requireString(params, "windowId"))
      return try captureResult(
        capture.captureWindow(window: window, title: try windowTitle(window), token: token)
      )
    case "captureElement":
      let elementID = try requireString(params, "elementId")
      let window = try windowForElement(elementID)
      let snapshot = try accessibility.snapshot(elementID: elementID, window: window, token: token)
      return try captureResult(
        capture.captureElement(
          window: window,
          title: try windowTitle(window),
          element: snapshot,
          token: token
        )
      )
    case "source":
      let window = try applications.requireWindow(try requireString(params, "windowId"))
      guard let lease = applications.lease(for: window) else {
        try fail(ErrorCode.noSuchLease, "The requested window no longer belongs to a held application lease.")
      }
      return CommandResult(result: try accessibility.source(accessibility.tree(window: window, lease: lease, token: token)))
    case "tree":
      let window = try applications.requireWindow(try requireString(params, "windowId"))
      guard let lease = applications.lease(for: window) else {
        try fail(ErrorCode.noSuchLease, "The requested window no longer belongs to a held application lease.")
      }
      return CommandResult(
        result: try accessibility.tree(window: window, lease: lease, token: token).map { $0.json() }
      )
    case "dispose":
      announcements.close()
      releaseInput()
      try applications.dispose(token: token) { windowIDs in
        for windowID in windowIDs {
          accessibility.forgetWindow(windowID)
        }
      }
      accessibility.reset()
      return CommandResult()
    default:
      try fail(ErrorCode.unsupported, "The macOS helper does not implement the \"\(command)\" command.")
    }
  }

  func releaseAnnouncementCapture() { announcements.close() }

  func releaseInput() {
    if persistentInputLock {
      input.releaseAll()
      inputLock.release()
      persistentInputLock = false
      return
    }
    guard input.hasDepressedInput else {
      return
    }
    let idle = CancellationToken()
    do {
      try inputLock.withLock(token: idle, timeoutMilliseconds: 5_000, policy: .adopt) {
        input.releaseAll()
      }
    } catch {
      writeDiagnostic("furn-desktop-driver-host: input cleanup failed: \(error)")
    }
  }

  private func probe(_ params: JSONObject) -> JSONObject {
    let trusted = AXIsProcessTrusted()
    let screenshot = capture.available
    return [
      "endpoint": optionalString(params, "endpoint") ?? "macos",
      "features": [
        "accessibilityActions": trusted,
        "accessibilityClick": trusted,
        "announcementProviders": VoiceOverAnnouncements.compiled ? ["voiceover"] : [],
        "boundedObservation": trusted,
        "elementScreenshot": screenshot,
        "focus": trusted,
        "keyboard": trusted,
        "performAccessibilityAction": trusted,
        "physicalClick": trusted,
        "screenshot": screenshot,
        "setWindowRect": trusted,
        "strictClear": true,
        "wheel": trusted,
        "windowEvents": trusted,
      ],
      "platformName": "macos",
      "protocolVersion": 1,
    ]
  }

  private func windowJSON(_ window: WindowRecord) throws -> JSONObject {
    [
      "id": window.id,
      "rect": rectJSON(try window.currentFrame()),
      "title": try windowTitle(window),
    ]
  }

  private func windowTitle(_ window: WindowRecord) throws -> String {
    axString(try copyAXAttribute(window.element, kAXTitleAttribute)) ?? ""
  }

  private func windowForElement(_ elementID: String) throws -> WindowRecord {
    let record = try accessibility.requireRecord(elementID)
    return try applications.requireWindow(record.windowID)
  }

  private func closeWindow(_ window: WindowRecord) throws {
    try requireAccessibility("Closing an application window")
    guard
      let closeButtonValue = try copyAXAttribute(window.element, kAXCloseButtonAttribute),
      let closeButton = axElement(closeButtonValue)
    else {
      try fail(ErrorCode.unsupported, "The application window does not expose an accessibility close button.")
    }
    effects.dispatching()
    let error = AXUIElementPerformAction(closeButton, kAXPressAction as CFString)
    effects.completed(error)
    guard error == .success else {
      try fail(ErrorCode.automationFailed, "Closing the application window failed because \(describeAXError(error)).")
    }
  }

  private func activate(_ window: WindowRecord, token: CancellationToken) throws {
    try requireAccessibility("Activating an application window")
    guard let application = NSRunningApplication(processIdentifier: window.processID) else {
      try fail(ErrorCode.noSuchWindow, "The requested window's application is no longer running.")
    }
    let started = DispatchTime.now()
    let applicationElement = AXUIElementCreateApplication(window.processID)
    var diagnostics: JSONObject = [:]
    if let focused = focusedApplicationIdentity() {
      diagnostics["focusedApplicationBefore"] = focused
    }
    func isFrontmost() -> Bool {
      axNumber(try? copyOptionalAXAttribute(applicationElement, kAXFrontmostAttribute))?.boolValue == true
    }
    let activation = activateApplication(
      isFrontmost: isFrontmost,
      accessibility: {
        AXUIElementSetAttributeValue(applicationElement, kAXFrontmostAttribute as CFString, kCFBooleanTrue)
      },
      workspace: { _ = application.activate(options: []) }
    )
    diagnostics["method"] = activation.method
    if let error = activation.accessibilityError {
      diagnostics["accessibilityError"] = axErrorName(error)
    }
    _ = AXUIElementSetAttributeValue(window.element, kAXMainAttribute as CFString, kCFBooleanTrue)
    let raised = AXUIElementPerformAction(window.element, kAXRaiseAction as CFString)
    // SwiftUI windows, such as Calculator's on macOS 27, answer AXRaise with attributeUnsupported rather than
    // actionUnsupported. Either way the loop below decides whether the window became frontmost and main.
    if raised != .success {
      diagnostics["raiseError"] = axErrorName(raised)
    }
    if raised != .success && raised != .actionUnsupported && raised != .attributeUnsupported {
      try fail(ErrorCode.windowActivation, "Raising the application window failed because \(describeAXError(raised)).")
    }
    let deadline = DispatchTime.now() + .seconds(2)
    var main = false
    var frontmost = false
    while DispatchTime.now() < deadline {
      try token.throwIfCancelled()
      main = axNumber(try copyAXAttribute(window.element, kAXMainAttribute))?.boolValue == true
      frontmost = isFrontmost()
      if frontmost && (main || !window.primary) {
        diagnostics["elapsedMs"] = Int((DispatchTime.now().uptimeNanoseconds - started.uptimeNanoseconds) / 1_000_000)
        annotateJournal(diagnostics)
        return
      }
      try token.wait(milliseconds: 50)
    }
    diagnostics["frontmost"] = frontmost
    diagnostics["main"] = main
    if let focused = focusedApplicationIdentity() {
      diagnostics["focusedApplication"] = focused
    }
    annotateJournal(diagnostics)
    let owner = (diagnostics["focusedApplication"] as? JSONObject)?["name"] as? String
    try fail(
      ErrorCode.windowActivation,
      "The target window did not become the active foreground application window"
        + (owner.map { " (\($0) kept keyboard focus)." } ?? "."),
      data: diagnostics
    )
  }

  private func annotateJournal(_ detail: JSONObject) {
    if let journalEntry {
      applications.commands.annotate(journalEntry, detail: detail)
    }
  }

  private func setWindowRect(
    _ window: WindowRecord,
    requested: JSONObject,
    token: CancellationToken
  ) throws -> CGRect {
    try requireAccessibility("Setting an application window rectangle")
    try token.throwIfCancelled()
    let current = try window.currentFrame()
    var target = CGRect(
      x: requested["x"] == nil ? current.minX : CGFloat(number(requested, "x")),
      y: requested["y"] == nil ? current.minY : CGFloat(number(requested, "y")),
      width: requested["width"] == nil ? current.width : CGFloat(number(requested, "width")),
      height: requested["height"] == nil ? current.height : CGFloat(number(requested, "height"))
    )
    guard
      target.minX.isFinite,
      target.minY.isFinite,
      target.width.isFinite,
      target.height.isFinite,
      target.width > 0,
      target.height > 0
    else {
      try fail(ErrorCode.invalidParams, "The requested window rectangle must contain finite positive dimensions.")
    }
    // Settle support for both attributes first so an unsupported size cannot leave the window moved but not resized.
    try requireSettableGeometry(window.element, attribute: kAXPositionAttribute, noun: "position")
    try requireSettableGeometry(window.element, attribute: kAXSizeAttribute, noun: "size")
    try setAXGeometry(window.element, attribute: kAXPositionAttribute, point: target.origin)
    try setAXGeometry(window.element, attribute: kAXSizeAttribute, size: target.size)
    try token.wait(milliseconds: 16)
    let refreshed = try axFrame(window.element)
    if refreshed.width > 0, refreshed.height > 0 {
      target = refreshed
    }
    window.lastKnownFrame = target
    return target
  }

  private func requireSettableGeometry(_ element: AXUIElement, attribute: String, noun: String) throws {
    var settable: DarwinBoolean = false
    let check = AXUIElementIsAttributeSettable(element, attribute as CFString, &settable)
    try throwAX(check, operation: "Checking window \(noun) support")
    guard settable.boolValue else {
      try fail(ErrorCode.unsupported, "The application window \(noun) cannot be changed through Accessibility.")
    }
  }

  private func setAXGeometry(_ element: AXUIElement, attribute: String, point: CGPoint) throws {
    var point = point
    guard let value = AXValueCreate(.cgPoint, &point) else {
      try fail(ErrorCode.internalError, "Creating the accessibility window position failed.")
    }
    effects.dispatching()
    let error = AXUIElementSetAttributeValue(element, attribute as CFString, value)
    effects.completed(error)
    guard error == .success else {
      try fail(ErrorCode.automationFailed, "Setting the window position failed because \(describeAXError(error)).")
    }
  }

  private func setAXGeometry(_ element: AXUIElement, attribute: String, size: CGSize) throws {
    var size = size
    guard let value = AXValueCreate(.cgSize, &size) else {
      try fail(ErrorCode.internalError, "Creating the accessibility window size failed.")
    }
    effects.dispatching()
    let error = AXUIElementSetAttributeValue(element, attribute as CFString, value)
    effects.completed(error)
    guard error == .success else {
      try fail(ErrorCode.automationFailed, "Setting the window size failed because \(describeAXError(error)).")
    }
  }

  private func click(elementID: String, mode: String, token: CancellationToken) throws {
    let window = try windowForElement(elementID)
    _ = try accessibility.snapshot(elementID: elementID, window: window, token: token)
    if mode == "accessibility" {
      try accessibility.accessibilityClick(elementID, token: token)
      return
    }
    guard mode == "physical" || mode == "auto" else {
      try fail(ErrorCode.invalidParams, "Click mode \"\(mode)\" is not supported.")
    }
    if !input.physicalInputAvailable() {
      if mode == "auto" {
        try accessibility.accessibilityClick(elementID, token: token)
        return
      }
      try fail(
        ErrorCode.inputUnavailable,
        "Physical pointer input requires Accessibility permission in System Settings > Privacy & Security > Accessibility."
      )
    }
    try withPhysicalInput(token: token) {
      try activate(window, token: token)
      let snapshot = try accessibility.snapshot(elementID: elementID, window: window, token: token)
      guard
        snapshot.enabled.value != false,
        snapshot.visible.value == true,
        snapshot.screenRect.width > 0,
        snapshot.screenRect.height > 0
      else {
        try fail(ErrorCode.notInteractable, "The element is disabled, hidden, or does not occupy a clickable area.")
      }
      let point = CGPoint(x: snapshot.screenRect.midX, y: snapshot.screenRect.midY)
      guard try accessibility.elementOwnsPoint(elementID: elementID, point: point, token: token) else {
        try fail(ErrorCode.notInteractable, "Another desktop element owns the element's physical click point.")
      }
      try input.click(at: point, token: token)
    }
  }

  /// The clear mechanism a request names, or nil when the helper may choose. Anything else is refused before dispatch.
  private func clearMechanism(_ params: JSONObject) throws -> String? {
    guard let value = params["mechanism"] else {
      return nil
    }
    guard let mechanism = value as? String, mechanism == "semantic" || mechanism == "keyboard" else {
      try fail(ErrorCode.invalidParams, "The clear mechanism must be \"semantic\" or \"keyboard\".")
    }
    return mechanism
  }

  /// Clears the element and returns the mechanism that did. Without a requested mechanism the value write comes first
  /// and the keyboard is its fallback; a requested mechanism is the only one used.
  private func clear(elementID: String, mechanism: String?, token: CancellationToken) throws -> String {
    let window = try windowForElement(elementID)
    _ = try accessibility.snapshot(elementID: elementID, window: window, token: token)
    if mechanism != "keyboard", try accessibility.tryClearValue(elementID, strict: mechanism == "semantic") {
      return "semantic"
    }
    guard mechanism != "semantic" else {
      try fail(ErrorCode.internalError, "The semantic clear ended without clearing or failing.")
    }
    guard input.physicalInputAvailable() else {
      try fail(
        ErrorCode.inputUnavailable,
        mechanism == "keyboard"
          ? "Physical keyboard input requires Accessibility permission in System Settings > Privacy & Security > Accessibility."
          : "The element does not expose a writable value and physical input requires Accessibility permission."
      )
    }
    try withPhysicalInput(token: token) {
      try activate(window, token: token)
      try clearWithKeyboard(
        token: token,
        focus: { try accessibility.setFocus(elementID) },
        hasFocus: { try accessibility.hasFocus(elementID) },
        value: { try accessibility.snapshot(elementID: elementID, window: window, token: token).value },
        selectedRange: { try accessibility.selectedTextRange(elementID) },
        selectAll: { try input.selectAll(token: token) },
        delete: { try input.deleteSelection(token: token) },
        wait: { try token.wait(milliseconds: $0) }
      )
    }
    return "keyboard"
  }

  private func sendKeys(elementID: String, text: String, token: CancellationToken) throws {
    guard input.physicalInputAvailable() else {
      try fail(
        ErrorCode.inputUnavailable,
        "Physical keyboard input requires Accessibility permission in System Settings > Privacy & Security > Accessibility."
      )
    }
    let window = try windowForElement(elementID)
    _ = try accessibility.snapshot(elementID: elementID, window: window, token: token)
    try withPhysicalInput(token: token) {
      try activate(window, token: token)
      try accessibility.setFocus(elementID)
      for _ in 0..<10 where try !accessibility.hasFocus(elementID) {
        try token.wait(milliseconds: 20)
      }
      guard try accessibility.hasFocus(elementID) else {
        try fail(ErrorCode.notInteractable, "The element did not take keyboard focus, so text could not be typed.")
      }
      try input.typeText(text, token: token)
    }
  }

  /// Focus and geometry changes move keyboard focus and windows another helper may be typing into, so they wait for
  /// the same cross-process lock as physical input. Unlike `withPhysicalInput` they never release input already held.
  private func withFocusLock<T>(token: CancellationToken, _ body: () throws -> T) throws -> T {
    try inputLock.withLock(token: token, timeoutMilliseconds: 30_000, policy: .fail, body)
  }

  private func withPhysicalInput<T>(
    token: CancellationToken,
    _ body: () throws -> T
  ) throws -> T {
    let hadPersistentLock = persistentInputLock
    try inputLock.acquire(token: token, timeoutMilliseconds: 30_000, policy: .fail)
    input.syncPointer()
    do {
      let result = try body()
      if hadPersistentLock {
        inputLock.release()
        if !input.hasDepressedInput {
          inputLock.release()
          persistentInputLock = false
        }
      } else if input.hasDepressedInput {
        persistentInputLock = true
      } else {
        inputLock.release()
      }
      return result
    } catch {
      input.releaseAll()
      inputLock.release()
      if hadPersistentLock {
        inputLock.release()
        persistentInputLock = false
      }
      throw error
    }
  }

  private func performActions(_ actions: [Any], token: CancellationToken) throws {
    let sources = try actions.map {
      try requireObject($0, "Every input source must be an object.")
    }
    let ticks = sources.reduce(0) { maximum, source in
      max(maximum, (source["actions"] as? [Any])?.count ?? 0)
    }
    let ownership = actionTargetOwnership ?? ActionTargetOwnership(
      windowOwner: accessibility.actionWindowOwner,
      focusedApplication: applications.inputForegroundPID,
      leaseStarts: applications.inputLeaseStarts,
      observe: ApplicationIncarnation.observeExact,
      activatePrimary: { token in
        guard let window = try self.applications.primaryWindowForInputActivation() else { return false }
        try token.throwIfCancelled()
        try self.activate(window, token: token)
        return true
      }
    )
    var firstKeyPress = true
    let guardPointer: (CGPoint) throws -> Void = { point in try ownership.requirePointerTarget(point, token: token) }
    for tick in 0..<ticks {
      try token.throwIfCancelled()
      var pause = 0
      for source in sources {
        guard let list = source["actions"] as? [Any], tick < list.count else {
          continue
        }
        let action = try requireObject(list[tick], "Every input action must be an object.")
        let type = optionalString(action, "type") ?? ""
        let sourceType = optionalString(source, "type") ?? "none"
        if type == "pause" {
          pause = max(pause, try parseActionDuration(action))
          continue
        }
        switch sourceType {
        case "key":
          guard let value = action["value"] as? String, isSingleWebDriverKey(value) else {
            try fail(ErrorCode.invalidParams, "A key action value must contain exactly one Unicode code point.")
          }
          if type == "keyDown" {
            try input.keyDown(value, token: token) {
              try ownership.requireKeyboardTarget(allowActivation: firstKeyPress, token: token)
              firstKeyPress = false
            }
          } else if type == "keyUp" {
            try input.keyUp(value, token: token)
          } else {
            try fail(ErrorCode.invalidParams, "Key input sources support only keyDown, keyUp, and pause.")
          }
        case "pointer":
          if type == "pointerMove" {
            try input.movePointer(
              to: try resolveActionPoint(action, token: token),
              durationMilliseconds: try parseActionDuration(action),
              token: token,
              guardDrag: guardPointer
            )
          } else if type == "pointerDown" {
            let button = try parseActionButton(action)
            try input.pointerDown(button, token: token, guardTarget: guardPointer)
          } else if type == "pointerUp" {
            try input.pointerUp(parseActionButton(action), token: token)
          } else if type == "pointerCancel" {
            input.pointerCancel()
          } else {
            try fail(ErrorCode.invalidParams, "Pointer input sources support only move, down, up, cancel, and pause.")
          }
        case "wheel":
          guard type == "scroll" else {
            try fail(ErrorCode.invalidParams, "Wheel input sources support only scroll and pause.")
          }
          let deltaX = try requireActionNumber(action, "deltaX")
          let deltaY = try requireActionNumber(action, "deltaY")
          let point = try resolveActionPoint(action, token: token)
          try guardPointer(point)
          try input.movePointer(to: point, durationMilliseconds: 0, token: token, guardDrag: guardPointer)
          let actual = try input.requireCurrentPointer()
          try input.wheel(deltaX: deltaX, deltaY: deltaY, at: actual, token: token, guardTarget: guardPointer)
        case "none":
          try fail(ErrorCode.invalidParams, "None input sources support only pause.")
        default:
          try fail(ErrorCode.invalidParams, "Input source type \"\(sourceType)\" is not supported.")
        }
      }
      if pause > 0 {
        try token.wait(milliseconds: pause)
      }
    }
  }

  private func resolveActionPoint(_ action: JSONObject, token: CancellationToken) throws -> CGPoint {
    let x = try requireActionNumber(action, "x")
    let y = try requireActionNumber(action, "y")
    let coordinateRange = Double(Int32.min)...Double(Int32.max)
    guard coordinateRange.contains(x), coordinateRange.contains(y) else {
      try fail(ErrorCode.invalidParams, "Action coordinates must be within the signed 32-bit range.")
    }
    if let origin = action["origin"] as? JSONObject {
      let elementID = try requireString(origin, "elementId")
      let frame = try requireActionOriginFrame("element") {
        if let actionOriginFrames {
          return try actionOriginFrames.element(elementID, token)
        }
        return try accessibility.readActionOriginFrame(elementID: elementID, window: windowForElement(elementID), token: token)
      }
      return CGPoint(x: frame.midX + x, y: frame.midY + y)
    }
    if action["origin"] as? String == "pointer" {
      let pointer = try input.requireCurrentPointer()
      return CGPoint(x: pointer.x + x, y: pointer.y + y)
    }
    let frame = try requireActionOriginFrame("viewport") {
      if let actionOriginFrames {
        return try actionOriginFrames.viewport()
      }
      guard let primaryWindowID = applications.primaryLease()?.primaryWindowID else { return nil }
      return try applications.requireWindow(primaryWindowID).readActionOriginFrame()
    }
    return CGPoint(x: frame.minX + x, y: frame.minY + y)
  }

  private func captureResult(_ image: EncodedImage) throws -> CommandResult {
    let binaryID = IdentifierGenerator.shared.next("image")
    let metadata: JSONObject = [
      "id": binaryID,
      "mimeType": "image/png",
      "height": image.height,
      "width": image.width,
      "scaleFactor": image.scaleFactor,
    ]
    return CommandResult(
      result: [
        "height": image.height,
        "mimeType": "image/png",
        "scaleFactor": image.scaleFactor,
        "width": image.width,
      ],
      binaryID: binaryID,
      binaryData: image.data,
      binaryMetadata: metadata
    )
  }
}
