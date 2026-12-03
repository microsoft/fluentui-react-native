import AppKit

@MainActor
final class ApplicationFixture: NSObject, NSApplicationDelegate {
  private var window: NSWindow?
  private var count = 0
  private let value = NSTextField(labelWithString: "Count: 0")
  private var descendant: Process?
  private let speechToken = ProcessInfo.processInfo.environment["FURN_DESKTOP_VOICEOVER_FIXTURE_TOKEN"]

  func applicationDidFinishLaunching(_ notification: Notification) {
    // A crashed test owner must not leave this uncontained fixture running indefinitely.
    DispatchQueue.main.asyncAfter(deadline: .now() + 300) {
      NSApplication.shared.terminate(nil)
    }
    let arguments = ProcessInfo.processInfo.arguments
    let titleIndex = arguments.firstIndex(of: "--title").map { $0 + 1 }
    let title = titleIndex.flatMap { arguments.indices.contains($0) ? arguments[$0] : nil }
      ?? "FURN Application Ownership Fixture"
    let window = NSWindow(
      contentRect: NSRect(x: 120, y: 120, width: 420, height: 240),
      styleMask: [.titled, .closable, .miniaturizable, .resizable],
      backing: .buffered,
      defer: false
    )
    window.title = title
    window.identifier = NSUserInterfaceItemIdentifier("ownership-fixture-window")
    let button = NSButton(title: "Increment", target: self, action: #selector(increment))
    button.frame = NSRect(x: 30, y: 120, width: 140, height: 32)
    button.setAccessibilityIdentifier("ownership-fixture-increment")
    value.frame = NSRect(x: 30, y: 80, width: 240, height: 24)
    value.setAccessibilityIdentifier("ownership-fixture-count")
    window.contentView?.addSubview(button)
    window.contentView?.addSubview(value)
    if let speechToken, speechToken.utf8.count == 32,
      speechToken.utf8.allSatisfy({ (48...57).contains($0) || (97...102).contains($0) })
    {
      let speech = NSButton(title: "Announce fixture", target: self, action: #selector(announceFixture))
      speech.frame = NSRect(x: 30, y: 170, width: 140, height: 32)
      speech.setAccessibilityIdentifier("voiceover-fixture-announce")
      window.contentView?.addSubview(speech)
      window.initialFirstResponder = speech
    }
    self.window = window
    window.makeKeyAndOrderFront(nil)
    NSApplication.shared.activate(ignoringOtherApps: true)
    if let childIndex = arguments.firstIndex(of: "--descendant-ready-file").map({ $0 + 1 }),
      arguments.indices.contains(childIndex)
    {
      let child = Process()
      child.executableURL = URL(fileURLWithPath: "/bin/sleep")
      child.arguments = ["300"]
      do {
        try child.run()
        descendant = child
        let record = [
          "processId": Int(child.processIdentifier),
          "parentProcessId": Int(ProcessInfo.processInfo.processIdentifier),
        ]
        let data = try JSONSerialization.data(withJSONObject: record)
        try data.write(to: URL(fileURLWithPath: arguments[childIndex]), options: .atomic)
      } catch {
        NSApplication.shared.terminate(nil)
        return
      }
    }
    if let readyIndex = arguments.firstIndex(of: "--ready-file").map({ $0 + 1 }),
      arguments.indices.contains(readyIndex)
    {
      try? String(ProcessInfo.processInfo.processIdentifier).write(
        toFile: arguments[readyIndex], atomically: true, encoding: .utf8
      )
    }
  }

  @objc private func increment() {
    count += 1
    value.stringValue = "Count: \(count)"
  }

  @objc private func announceFixture() {
    guard let speechToken, let window else { return }
    let prefix = "furnfixture \(speechToken)"
    let messages = ["begin", "phrase 1 FURN checkbox checked.", "phrase 2 FURN checkbox checked.", "end 2"]
    for (index, message) in messages.enumerated() {
      DispatchQueue.main.asyncAfter(deadline: .now() + .milliseconds(200 + 400 * index)) {
        NSAccessibility.post(
          element: window,
          notification: .announcementRequested,
          userInfo: [.announcement: "\(prefix) \(message)", .priority: NSAccessibilityPriorityLevel.high.rawValue]
        )
      }
    }
  }

  func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
}

@main
struct FixtureMain {
  @MainActor static func main() {
    let application = NSApplication.shared
    let delegate = ApplicationFixture()
    application.delegate = delegate
    application.setActivationPolicy(.regular)
    withExtendedLifetime(delegate) { application.run() }
  }
}
