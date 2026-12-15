#include "input.h"

#include <algorithm>
#include <cmath>
#include <exception>

#include "geometry.h"
#include "inputlock.h"
#include "settlement.h"

namespace furn {
namespace {

struct SpecialKey {
  wchar_t value;
  WORD virtualKey;
  bool extended;
};

// W3C WebDriver key code table, restricted to keys the desktop server can
// actually deliver on Windows.
constexpr SpecialKey kSpecialKeys[] = {
    {0xE001, VK_CANCEL, false},  {0xE002, VK_HELP, false},     {0xE003, VK_BACK, false},
    {0xE004, VK_TAB, false},     {0xE005, VK_CLEAR, false},    {0xE006, VK_RETURN, false},
    {0xE007, VK_RETURN, true},   {0xE008, VK_SHIFT, false},    {0xE009, VK_CONTROL, false},
    {0xE00A, VK_MENU, false},    {0xE00B, VK_PAUSE, false},    {0xE00C, VK_ESCAPE, false},
    {0xE00D, VK_SPACE, false},   {0xE00E, VK_PRIOR, true},     {0xE00F, VK_NEXT, true},
    {0xE010, VK_END, true},      {0xE011, VK_HOME, true},      {0xE012, VK_LEFT, true},
    {0xE013, VK_UP, true},       {0xE014, VK_RIGHT, true},     {0xE015, VK_DOWN, true},
    {0xE016, VK_INSERT, true},   {0xE017, VK_DELETE, true},    {0xE018, VK_OEM_1, false},
    {0xE019, VK_OEM_PLUS, false}, {0xE01A, VK_NUMPAD0, false}, {0xE01B, VK_NUMPAD1, false},
    {0xE01C, VK_NUMPAD2, false}, {0xE01D, VK_NUMPAD3, false},  {0xE01E, VK_NUMPAD4, false},
    {0xE01F, VK_NUMPAD5, false}, {0xE020, VK_NUMPAD6, false},  {0xE021, VK_NUMPAD7, false},
    {0xE022, VK_NUMPAD8, false}, {0xE023, VK_NUMPAD9, false},  {0xE024, VK_MULTIPLY, false},
    {0xE025, VK_ADD, false},     {0xE026, VK_SEPARATOR, false}, {0xE027, VK_SUBTRACT, false},
    {0xE028, VK_DECIMAL, false}, {0xE029, VK_DIVIDE, true},    {0xE031, VK_F1, false},
    {0xE032, VK_F2, false},      {0xE033, VK_F3, false},       {0xE034, VK_F4, false},
    {0xE035, VK_F5, false},      {0xE036, VK_F6, false},       {0xE037, VK_F7, false},
    {0xE038, VK_F8, false},      {0xE039, VK_F9, false},       {0xE03A, VK_F10, false},
    {0xE03B, VK_F11, false},     {0xE03C, VK_F12, false},      {0xE03D, VK_LWIN, true},
    {0xE050, VK_RSHIFT, false},  {0xE051, VK_RCONTROL, true},  {0xE052, VK_RMENU, true},
    {0xE053, VK_RWIN, true},     {0xE054, VK_PRIOR, false},    {0xE055, VK_NEXT, false},
    {0xE056, VK_END, false},     {0xE057, VK_HOME, false},     {0xE058, VK_LEFT, false},
    {0xE059, VK_UP, false},      {0xE05A, VK_RIGHT, false},    {0xE05B, VK_DOWN, false},
    {0xE05C, VK_INSERT, false},  {0xE05D, VK_DELETE, false},
};

RECT VirtualDesktopRect() {
  RECT rect{};
  rect.left = GetSystemMetrics(SM_XVIRTUALSCREEN);
  rect.top = GetSystemMetrics(SM_YVIRTUALSCREEN);
  rect.right = rect.left + GetSystemMetrics(SM_CXVIRTUALSCREEN);
  rect.bottom = rect.top + GetSystemMetrics(SM_CYVIRTUALSCREEN);
  if (rect.right <= rect.left || rect.bottom <= rect.top) {
    rect.left = 0;
    rect.top = 0;
    rect.right = std::max(1, GetSystemMetrics(SM_CXSCREEN));
    rect.bottom = std::max(1, GetSystemMetrics(SM_CYSCREEN));
  }
  return rect;
}

void ButtonFlags(int button, DWORD& downFlag, DWORD& upFlag, DWORD& mouseData) {
  downFlag = MOUSEEVENTF_LEFTDOWN;
  upFlag = MOUSEEVENTF_LEFTUP;
  mouseData = 0;
  switch (button) {
    case 0:
      return;
    case 1:
      downFlag = MOUSEEVENTF_MIDDLEDOWN;
      upFlag = MOUSEEVENTF_MIDDLEUP;
      return;
    case 2:
      downFlag = MOUSEEVENTF_RIGHTDOWN;
      upFlag = MOUSEEVENTF_RIGHTUP;
      return;
    case 3:
    case 4:
      downFlag = MOUSEEVENTF_XDOWN;
      upFlag = MOUSEEVENTF_XUP;
      mouseData = button == 3 ? XBUTTON1 : XBUTTON2;
      return;
    default:
      Fail(kErrorInvalidParams, "Pointer button " + std::to_string(button) + " is not supported on Windows.");
  }
}

}  // namespace

// A WebDriver key value names exactly one code point, either a printable
// character or a private-use special key.
bool IsSingleWebDriverKeyValue(std::wstring_view value) {
  if (value.size() == 1) {
    return value[0] < 0xd800 || value[0] > 0xdfff;
  }
  if (value.size() == 2) {
    return value[0] >= 0xd800 && value[0] <= 0xdbff && value[1] >= 0xdc00 && value[1] <= 0xdfff;
  }
  return false;
}

ReleaseLedger ParseReleaseLedger(const json::Value& document) {
  if (!document.IsObject()) {
    Fail(kErrorInvalidParams, "The release ledger must be a JSON object.");
  }
  for (const auto& member : document.Members()) {
    if (member.first != "keys" && member.first != "buttons") {
      Fail(kErrorInvalidParams, "The release ledger contains the unknown field \"" + member.first + "\".");
    }
  }

  ReleaseLedger ledger;
  if (const json::Value* keys = document.Find("keys"); keys != nullptr) {
    if (!keys->IsArray()) {
      Fail(kErrorInvalidParams, "The release ledger field \"keys\" must be an array.");
    }
    for (const json::Value& key : keys->Items()) {
      if (!key.IsString()) {
        Fail(kErrorInvalidParams, "Every release ledger key must be a string.");
      }
      const std::wstring value = ToWide(key.AsString());
      if (!IsSingleWebDriverKeyValue(value)) {
        Fail(kErrorInvalidParams,
             "Release ledger key \"" + key.AsString() + "\" is not a single WebDriver key value.");
      }
      ledger.keys.push_back(value);
    }
  }
  if (const json::Value* buttons = document.Find("buttons"); buttons != nullptr) {
    if (!buttons->IsArray()) {
      Fail(kErrorInvalidParams, "The release ledger field \"buttons\" must be an array.");
    }
    for (const json::Value& button : buttons->Items()) {
      if (!button.IsNumber()) {
        Fail(kErrorInvalidParams, "Every release ledger button must be a number.");
      }
      const double raw = button.AsNumber();
      const std::int64_t value = button.AsInteger(-1);
      if (static_cast<double>(value) != raw || value < 0 || value > 4) {
        Fail(kErrorInvalidParams, "Release ledger buttons must be W3C pointer buttons between 0 and 4.");
      }
      ledger.buttons.push_back(static_cast<int>(value));
    }
  }
  return ledger;
}

POINT NormalizeToVirtualDesktop(POINT screenPoint, RECT virtualDesktop) {
  const double width = static_cast<double>(virtualDesktop.right) - virtualDesktop.left;
  const double height = static_cast<double>(virtualDesktop.bottom) - virtualDesktop.top;
  POINT normalized{};
  normalized.x = RoundToPixel(std::clamp((static_cast<double>(screenPoint.x) - virtualDesktop.left) * 65535.0 /
                                            std::max(1.0, width - 1.0), 0.0, 65535.0));
  normalized.y = RoundToPixel(std::clamp((static_cast<double>(screenPoint.y) - virtualDesktop.top) * 65535.0 /
                                            std::max(1.0, height - 1.0), 0.0, 65535.0));
  return normalized;
}

INPUT MakeAbsoluteMouseInput(POINT screenPoint, DWORD flags, DWORD mouseData) {
  const POINT normalized = NormalizeToVirtualDesktop(screenPoint, VirtualDesktopRect());
  INPUT input{};
  input.type = INPUT_MOUSE;
  input.mi.dx = normalized.x;
  input.mi.dy = normalized.y;
  input.mi.mouseData = mouseData;
  input.mi.dwFlags = flags | MOUSEEVENTF_ABSOLUTE | MOUSEEVENTF_VIRTUALDESK;
  return input;
}

std::vector<INPUT> MakeClickInputs(POINT screenPoint, int button) {
  DWORD downFlag = 0;
  DWORD upFlag = 0;
  DWORD mouseData = 0;
  ButtonFlags(button, downFlag, upFlag, mouseData);
  return {MakeAbsoluteMouseInput(screenPoint, MOUSEEVENTF_MOVE | downFlag, mouseData),
          MakeAbsoluteMouseInput(screenPoint, MOUSEEVENTF_MOVE | upFlag, mouseData)};
}

bool TryMapWebDriverKey(std::wstring_view value, WORD& virtualKey, bool& extended) {
  if (value.size() != 1) {
    return false;
  }
  for (const SpecialKey& key : kSpecialKeys) {
    if (key.value == value[0]) {
      virtualKey = key.virtualKey;
      extended = key.extended;
      return true;
    }
  }
  return false;
}

WORD UnmodifiedLayoutKey(wchar_t character) {
  if (character < 0x20 || character == 0x7f) {
    return 0;
  }
  // Physical keys are translated with the layout of the thread that receives them.
  const HWND foreground = GetForegroundWindow();
  HKL layout = foreground != nullptr ? GetKeyboardLayout(GetWindowThreadProcessId(foreground, nullptr)) : nullptr;
  if (layout == nullptr) {
    layout = GetKeyboardLayout(0);
  }
  const SHORT mapping = VkKeyScanExW(character, layout);
  if (mapping == -1 || HIBYTE(mapping) != 0) {
    return 0;
  }
  const WORD virtualKey = LOBYTE(mapping);
  // A dead key composes with the next key instead of typing its character.
  if ((MapVirtualKeyExW(virtualKey, MAPVK_VK_TO_CHAR, layout) & 0x80000000u) != 0) {
    return 0;
  }
  // Caps Lock changes the case an unmodified letter key types.
  if (IsCharAlphaW(character) != FALSE && (GetKeyState(VK_CAPITAL) & 1) != 0) {
    return 0;
  }
  return virtualKey;
}

InputVerdict InputController::Availability() {
  return EvaluateInputEnvironment(environmentReader_ ? environmentReader_() : ReadInputEnvironment());
}

InputVerdict InputController::IntegrityFor(DWORD processId) {
  if (processId == 0) {
    return InputAvailable();
  }
  const ProcessIntegrity target = integrityReader_ ? integrityReader_(processId) : ReadProcessIntegrity(processId);
  const ProcessIntegrity helper = integrityReader_ ? integrityReader_(0) : HelperIntegrity();
  return EvaluateInjectionTarget(helper, target);
}

void InputController::RequireIntegrityFor(DWORD processId) {
  const InputVerdict verdict = IntegrityFor(processId);
  if (!verdict.available) {
    Fail(kErrorInputUnavailable, verdict.reason);
  }
}

InputVerdict InputController::AvailabilityFor(DWORD processId) {
  const InputVerdict verdict = Availability();
  return verdict.available ? IntegrityFor(processId) : verdict;
}

void InputController::RequireInputFor(DWORD processId) {
  const InputVerdict verdict = AvailabilityFor(processId);
  if (!verdict.available) {
    Fail(kErrorInputUnavailable, verdict.reason);
  }
}

void InputController::RequirePhysicalInput() {
  const InputVerdict verdict = Availability();
  if (!verdict.available) {
    Fail(kErrorInputUnavailable, verdict.reason);
  }
}

void InputController::GuardKeyPress() {
  if (keyboardGuard_) {
    keyboardGuard_();
  }
}

void InputController::SyncPointerFromCursor() {
  POINT position{};
  if (GetCursorPos(&position) != FALSE) {
    pointer_ = position;
    pointerInitialized_ = true;
  }
}

void InputController::Send(std::vector<INPUT>& inputs, bool counted) {
  if (inputs.empty()) {
    return;
  }
  const InputSender send = sender_ != nullptr ? sender_ : &SendInput;
  SetLastError(ERROR_SUCCESS);
  const UINT sent = send(static_cast<UINT>(inputs.size()), inputs.data(), sizeof(INPUT));
  // SendInput returns the number of events it inserted into the input stream,
  // not whether the application has handled them. Any insertion, even part of
  // a batch, may reach the application, so it counts as a partial effect whose
  // outcome only re-observing the application can establish.
  if (counted && sent > 0) {
    RecordDelivered();
  }
  if (sent == inputs.size()) {
    return;
  }
  // SendInput does not report a UIPI or secure-desktop rejection, so a bare
  // "completed successfully" would hide the likely causes.
  const DWORD error = GetLastError();
  std::string message = "Windows accepted " + std::to_string(sent) + " of " + std::to_string(inputs.size()) +
                        " injected input events";
  if (error != ERROR_SUCCESS) {
    message += "; the last error was " + DescribeHresult(HRESULT_FROM_WIN32(error));
  }
  message +=
      ". Windows rejects injected input while another thread blocks it, while the target runs at a higher integrity "
      "level than this helper (UIPI), or while a secure desktop such as the lock screen is active.";
  Fail(kErrorInputFailed, message);
}

void InputController::MovePointer(POINT target, unsigned int durationMs, const CancellationToken& token) {
  RequirePhysicalInput();
  if (!pointerInitialized_) {
    SyncPointerFromCursor();
    pointerInitialized_ = true;
  }
  const POINT start = pointer_;
  const unsigned int steps = durationMs == 0 ? 1 : std::max(1u, std::min(60u, durationMs / 16u));
  for (unsigned int step = 1; step <= steps; step += 1) {
    token.ThrowIfCancelled();
    const double progress = static_cast<double>(step) / static_cast<double>(steps);
    POINT position{};
    position.x = RoundToPixel(start.x + std::round((static_cast<double>(target.x) - start.x) * progress));
    position.y = RoundToPixel(start.y + std::round((static_cast<double>(target.y) - start.y) * progress));
    std::vector<INPUT> inputs{MakeAbsoluteMouseInput(position, MOUSEEVENTF_MOVE, 0)};
    Send(inputs, false);
    pointer_ = position;
    if (step < steps) {
      token.Wait(durationMs / steps);
    }
  }
  pointer_ = target;
  // Another absolute pointing device, such as a remote-desktop or virtual-machine viewer, can move the cursor back
  // shortly after injection. Confirm that the cursor reached the target rather than that it remains there later.
  const Deadline deadline(100);
  for (;;) {
    POINT observed{};
    if (GetCursorPos(&observed) != FALSE && std::abs(static_cast<double>(observed.x) - target.x) <= 2 &&
        std::abs(static_cast<double>(observed.y) - target.y) <= 2) {
      return;
    }
    if (deadline.Expired()) {
      Fail(kErrorInputFailed, "Windows did not move the pointer to the requested native element coordinate.");
    }
    token.ThrowIfCancelled();
    Sleep(0);
  }
}

void InputController::PointerDown(int button, const CancellationToken& token) {
  RequirePhysicalInput();
  token.ThrowIfCancelled();
  DWORD downFlag = 0;
  DWORD upFlag = 0;
  DWORD mouseData = 0;
  ButtonFlags(button, downFlag, upFlag, mouseData);
  if (std::find(pressedButtons_.begin(), pressedButtons_.end(), button) != pressedButtons_.end()) {
    return;
  }
  // Carry the coordinate so the press lands where the pointer was placed even if
  // another input source has since moved the cursor.
  std::vector<INPUT> inputs{MakeAbsoluteMouseInput(pointer_, MOUSEEVENTF_MOVE | downFlag, mouseData)};
  pressedButtons_.reserve(pressedButtons_.size() + 1);
  Send(inputs);
  pressedButtons_.push_back(button);
}

void InputController::PointerUp(int button, const CancellationToken& token) {
  token.ThrowIfCancelled();
  const auto position = std::find(pressedButtons_.begin(), pressedButtons_.end(), button);
  if (position == pressedButtons_.end()) {
    return;
  }
  DWORD downFlag = 0;
  DWORD upFlag = 0;
  DWORD mouseData = 0;
  ButtonFlags(button, downFlag, upFlag, mouseData);
  std::vector<INPUT> inputs{MakeAbsoluteMouseInput(pointer_, MOUSEEVENTF_MOVE | upFlag, mouseData)};
  Send(inputs);
  pressedButtons_.erase(position);
}

void InputController::PointerCancel() {
  std::exception_ptr failure;
  auto iterator = pressedButtons_.end();
  while (iterator != pressedButtons_.begin()) {
    --iterator;
    DWORD downFlag = 0;
    DWORD upFlag = 0;
    DWORD mouseData = 0;
    ButtonFlags(*iterator, downFlag, upFlag, mouseData);
    std::vector<INPUT> inputs{MakeAbsoluteMouseInput(pointer_, upFlag, mouseData)};
    try {
      Send(inputs, false);
      iterator = pressedButtons_.erase(iterator);
    } catch (const HelperError&) {
      if (!failure) {
        failure = std::current_exception();
      }
    }
  }
  if (failure) {
    std::rethrow_exception(failure);
  }
}

void InputController::ClickAt(POINT target, const CancellationToken& token) {
  // An absolute pointing device, such as a remote-desktop or virtual-machine viewer, can return the cursor to its own
  // position between separately injected events. Placing the pointer precedes any press, so it can be repeated.
  for (int attempt = 1;; attempt += 1) {
    try {
      MovePointer(target, 0, token);
      break;
    } catch (const HelperError& error) {
      if (attempt == 3 || error.code() != kErrorInputFailed) {
        throw;
      }
      token.Wait(50);
    }
  }
  token.Wait(50);
  RequirePhysicalInput();
  token.ThrowIfCancelled();
  // One batch is never interleaved with other input, and every event carries the target coordinate, so the press and
  // release reach the element even if the cursor is moved again before or after them.
  std::vector<INPUT> inputs = MakeClickInputs(target, 0);
  pressedButtons_.push_back(0);
  Send(inputs);
  pressedButtons_.erase(std::find(pressedButtons_.begin(), pressedButtons_.end(), 0));
  pointer_ = target;
}

void InputController::Wheel(long nativeDeltaX, long nativeDeltaY, const CancellationToken& token) {
  RequirePhysicalInput();
  token.ThrowIfCancelled();
  std::vector<INPUT> inputs;
  if (nativeDeltaY != 0) {
    inputs.push_back(MakeAbsoluteMouseInput(pointer_, MOUSEEVENTF_WHEEL, static_cast<DWORD>(nativeDeltaY)));
  }
  if (nativeDeltaX != 0) {
    inputs.push_back(MakeAbsoluteMouseInput(pointer_, MOUSEEVENTF_HWHEEL, static_cast<DWORD>(nativeDeltaX)));
  }
  Send(inputs);
}

std::vector<KeyStroke> InputController::StrokesForValue(std::wstring_view value) const {
  std::vector<KeyStroke> strokes;
  WORD virtualKey = 0;
  bool extended = false;
  if (TryMapWebDriverKey(value, virtualKey, extended)) {
    strokes.push_back(KeyStroke{false, virtualKey, extended});
    return strokes;
  }
  // Like a user's press, a character that one unmodified layout key types arrives as that key, so applications
  // observe its key and code. Other characters arrive as Unicode packets.
  if (value.size() == 1) {
    if (const WORD layoutKey = UnmodifiedLayoutKey(value[0]); layoutKey != 0) {
      strokes.push_back(KeyStroke{false, layoutKey, false});
      return strokes;
    }
  }
  for (const wchar_t unit : value) {
    strokes.push_back(KeyStroke{true, static_cast<WORD>(unit), false});
  }
  return strokes;
}

void InputController::SendStroke(const KeyStroke& stroke, bool down, bool counted) {
  INPUT input{};
  input.type = INPUT_KEYBOARD;
  if (stroke.unicode) {
    input.ki.wVk = 0;
    input.ki.wScan = stroke.code;
    input.ki.dwFlags = KEYEVENTF_UNICODE | (down ? 0u : KEYEVENTF_KEYUP);
  } else {
    input.ki.wVk = stroke.code;
    input.ki.wScan = static_cast<WORD>(MapVirtualKeyW(stroke.code, MAPVK_VK_TO_VSC));
    input.ki.dwFlags = (stroke.extended ? KEYEVENTF_EXTENDEDKEY : 0u) | (down ? 0u : KEYEVENTF_KEYUP);
  }
  std::vector<INPUT> inputs{input};
  Send(inputs, counted);
}

void InputController::KeyDown(std::wstring_view value, const CancellationToken& token) {
  RequirePhysicalInput();
  token.ThrowIfCancelled();
  if (!IsSingleWebDriverKeyValue(value)) {
    Fail(kErrorInvalidParams, "A keyDown value must contain exactly one Unicode code point.");
  }
  if (value == L"\uE000") {
    ReleaseAll();
    return;
  }
  const std::vector<KeyStroke> strokes = StrokesForValue(value);
  GuardKeyPress();
  PressStrokes(std::wstring(value), strokes);
}

void InputController::KeyUp(std::wstring_view value, const CancellationToken& token) {
  token.ThrowIfCancelled();
  if (!IsSingleWebDriverKeyValue(value)) {
    Fail(kErrorInvalidParams, "A keyUp value must contain exactly one Unicode code point.");
  }
  if (value == L"\uE000") {
    ReleaseAll();
    return;
  }
  for (auto iterator = pressedKeys_.rbegin(); iterator != pressedKeys_.rend(); ++iterator) {
    if (iterator->first != value) {
      continue;
    }
    RequirePhysicalInput();
    while (!iterator->second.empty()) {
      SendStroke(iterator->second.back(), false);
      iterator->second.pop_back();
    }
    pressedKeys_.erase(std::next(iterator).base());
    return;
  }
  // A key that this helper never pressed still produces the physical release so
  // the application observes a well-formed key sequence.
  RequirePhysicalInput();
  const std::vector<KeyStroke> strokes = StrokesForValue(value);
  for (auto stroke = strokes.rbegin(); stroke != strokes.rend(); ++stroke) {
    SendStroke(*stroke, false);
  }
}

void InputController::TypeText(std::wstring_view text, const CancellationToken& token) {
  RequirePhysicalInput();
  constexpr DWORD kCharacterIntervalMs = 16;
  constexpr DWORD kMaxPacingMs = 1'000;
  const bool pace = text.size() <= kMaxPacingMs / kCharacterIntervalMs;
  bool typed = false;
  for (std::size_t index = 0; index < text.size(); index += 1) {
    token.ThrowIfCancelled();
    if (text[index] == L'\r') {
      continue;
    }
    // Let the target process short bursts without splitting a surrogate pair or delaying long requests.
    const bool continuesPair =
        index != 0 && IS_HIGH_SURROGATE(text[index - 1]) && IS_LOW_SURROGATE(text[index]);
    if (pace && typed && !continuesPair) {
      token.Wait(kCharacterIntervalMs);
    }
    typed = true;
    const std::wstring_view unit = text.substr(index, 1);
    WORD virtualKey = 0;
    bool extended = false;
    if (TryMapWebDriverKey(unit, virtualKey, extended)) {
      PressAndRelease(std::wstring(unit), {KeyStroke{false, virtualKey, extended}}, token);
      continue;
    }
    if (text[index] == L'\n') {
      PressAndRelease(L"\uE006", {KeyStroke{false, VK_RETURN, false}}, token);
      continue;
    }
    PressAndRelease(std::wstring(unit), {KeyStroke{true, static_cast<WORD>(text[index]), false}}, token);
  }
}

void InputController::PressStrokes(std::wstring ledgerKey, const std::vector<KeyStroke>& strokes) {
  std::vector<KeyStroke> recorded;
  // Recording an accepted stroke must not allocate after injection.
  recorded.reserve(strokes.size());
  pressedKeys_.emplace_back(std::move(ledgerKey), std::move(recorded));
  auto& held = pressedKeys_.back().second;
  try {
    for (const KeyStroke& stroke : strokes) {
      SendStroke(stroke, true);
      held.push_back(stroke);
    }
  } catch (...) {
    if (held.empty()) {
      pressedKeys_.pop_back();
    }
    throw;
  }
}

void InputController::PressAndRelease(std::wstring ledgerKey, const std::vector<KeyStroke>& strokes,
                                      const CancellationToken& token) {
  token.ThrowIfCancelled();
  GuardKeyPress();
  PressStrokes(std::move(ledgerKey), strokes);
  auto& recorded = pressedKeys_.back().second;
  while (!recorded.empty()) {
    SendStroke(recorded.back(), false);
    recorded.pop_back();
  }
  pressedKeys_.pop_back();
}

void InputController::PressChord(const std::vector<WORD>& virtualKeys, const CancellationToken& token) {
  RequirePhysicalInput();
  token.ThrowIfCancelled();
  GuardKeyPress();
  const std::size_t base = pressedKeys_.size();
  for (const WORD key : virtualKeys) {
    const KeyStroke stroke{false, key, false};
    // Chord keys enter the ledger under a synthetic name that can never
    // collide with a WebDriver key value, so a failed chord still releases.
    PressStrokes(L"chord:" + std::to_wstring(key), {stroke});
  }
  while (pressedKeys_.size() > base) {
    const std::vector<KeyStroke>& strokes = pressedKeys_.back().second;
    for (auto stroke = strokes.rbegin(); stroke != strokes.rend(); ++stroke) {
      SendStroke(*stroke, false);
    }
    pressedKeys_.pop_back();
  }
}

ReleaseCounts InputController::ReleaseExact(const ReleaseLedger& ledger) {
  ReleaseCounts counts;
  if (ledger.empty()) {
    if (PhysicalInputAvailable()) {
      RecoverPhysicalInputMutexIfIdle();
    }
    return counts;
  }
  RequirePhysicalInput();
  SyncPointerFromCursor();
  for (auto key = ledger.keys.rbegin(); key != ledger.keys.rend(); ++key) {
    const std::vector<KeyStroke> strokes = StrokesForValue(*key);
    for (auto stroke = strokes.rbegin(); stroke != strokes.rend(); ++stroke) {
      SendStroke(*stroke, false, false);
    }
    counts.keys += 1;
  }
  for (auto button = ledger.buttons.rbegin(); button != ledger.buttons.rend(); ++button) {
    DWORD downFlag = 0;
    DWORD upFlag = 0;
    DWORD mouseData = 0;
    ButtonFlags(*button, downFlag, upFlag, mouseData);
    std::vector<INPUT> inputs{MakeAbsoluteMouseInput(pointer_, upFlag, mouseData)};
    Send(inputs, false);
    counts.buttons += 1;
  }
  return counts;
}

std::size_t InputController::ReleaseDesktopModifiers() {
  static constexpr WORD kStickyKeys[] = {VK_LSHIFT, VK_RSHIFT, VK_LCONTROL, VK_RCONTROL,
                                         VK_LMENU,  VK_RMENU,  VK_LWIN,     VK_RWIN};
  static constexpr WORD kStickyButtons[] = {VK_LBUTTON, VK_RBUTTON, VK_MBUTTON, VK_XBUTTON1, VK_XBUTTON2};
  std::size_t released = 0;
  for (const WORD key : kStickyKeys) {
    if ((GetAsyncKeyState(key) & 0x8000) == 0) {
      continue;
    }
    const bool extended = key == VK_RCONTROL || key == VK_RMENU || key == VK_LWIN || key == VK_RWIN;
    SendStroke(KeyStroke{false, key, extended}, false, false);
    released += 1;
  }
  for (const WORD button : kStickyButtons) {
    if ((GetAsyncKeyState(button) & 0x8000) == 0) {
      continue;
    }
    DWORD downFlag = 0;
    DWORD upFlag = 0;
    DWORD mouseData = 0;
    const int index = button == VK_LBUTTON  ? 0
                      : button == VK_MBUTTON ? 1
                      : button == VK_RBUTTON ? 2
                      : button == VK_XBUTTON1 ? 3
                                              : 4;
    ButtonFlags(index, downFlag, upFlag, mouseData);
    SyncPointerFromCursor();
    std::vector<INPUT> inputs{MakeAbsoluteMouseInput(pointer_, upFlag, mouseData)};
    Send(inputs, false);
    released += 1;
  }
  return released;
}

void InputController::ReleaseAll() {
  std::exception_ptr failure;
  auto iterator = pressedKeys_.end();
  while (iterator != pressedKeys_.begin()) {
    --iterator;
    auto stroke = iterator->second.end();
    while (stroke != iterator->second.begin()) {
      --stroke;
      try {
        SendStroke(*stroke, false, false);
        stroke = iterator->second.erase(stroke);
      } catch (const HelperError&) {
        if (!failure) {
          failure = std::current_exception();
        }
      }
    }
    if (iterator->second.empty()) {
      iterator = pressedKeys_.erase(iterator);
    }
  }
  try {
    PointerCancel();
  } catch (const HelperError&) {
    if (!failure) {
      failure = std::current_exception();
    }
  }
  if (failure) {
    std::rethrow_exception(failure);
  }
}

}  // namespace furn
