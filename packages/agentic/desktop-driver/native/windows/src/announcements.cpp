#include "announcements.h"

#include <bcrypt.h>
#include <shlobj.h>
#include <tlhelp32.h>
#include <wtsapi32.h>

#include <array>
#include <optional>
#include <string>

#include "inputauthority.h"
#include "speechrecap.h"
#include "winsecurity.h"

namespace furn {
namespace {

constexpr wchar_t kViewerTitle[] = L"NVDA Speech Viewer";
constexpr wchar_t kViewerClass[] = L"wxWindowNR";
constexpr wchar_t kTextClass[] = L"RICHEDIT50W";
constexpr std::array<const wchar_t*, 3> kNvdaExecutables{L"nvda.exe", L"nvda_uiAccess.exe", L"nvda_noUIAccess.exe"};
constexpr wchar_t kTokenEnvironment[] = L"FURN_DESKTOP_WINDOWS_FIXTURE_TOKEN";
constexpr std::wstring_view kFixturePrefix = L"furnfixture ";
constexpr std::wstring_view kFixtureSuffix = L" phrase ";
constexpr char kProfile[] = "furn-fixture-speech-viewer-v1";
constexpr char kRecapProfile[] = "furn-fixture-speech-recap-v1";
constexpr DWORD kViewerTimeoutMs = 75;
constexpr std::size_t kMaxViewerChars = 16'384;
constexpr ULONGLONG kLifetimeMs = 15'000;

json::Value Unavailable(const char* reason) {
  auto result = json::Value::Object();
  result.Set("available", json::Value::Bool(false));
  result.Set("reason", json::Value::String(reason));
  return result;
}

json::Value Available() {
  auto result = json::Value::Object();
  result.Set("available", json::Value::Bool(true));
  return result;
}

json::Value Sample(const char* truncation, std::string phrase = {}) {
  auto result = Available();
  auto phrases = json::Value::Array();
  if (!phrase.empty()) {
    phrases.Append(json::Value::String(std::move(phrase)));
  }
  result.Set("phrases", std::move(phrases));
  result.Set("complete", json::Value::Bool(false));
  result.Set("truncation", json::Value::String(truncation));
  return result;
}

constexpr bool IsLowerHex(wchar_t ch) {
  return (ch >= L'0' && ch <= L'9') || (ch >= L'a' && ch <= L'f');
}

std::wstring FixtureTag() {
  std::array<wchar_t, 33> token{};
  if (GetEnvironmentVariableW(kTokenEnvironment, token.data(), static_cast<DWORD>(token.size())) != 32) {
    return {};
  }
  for (std::size_t i = 0; i < 32; ++i) {
    if (!IsLowerHex(token[i])) {
      return {};
    }
  }
  return std::wstring(kFixturePrefix) + std::wstring(token.data(), 32) + std::wstring(kFixtureSuffix);
}

const std::string& RequireText(const json::Value& object, std::string_view field, std::size_t limit) {
  const auto* value = object.Find(field);
  if (value == nullptr || !value->IsString() || value->AsString().empty() || value->AsString().size() > limit ||
      value->AsString().find('\0') != std::string::npos) {
    Fail(kErrorInvalidParams, "Invalid Windows announcement context.");
  }
  return value->AsString();
}

unsigned int RequireBudget(const json::Value& object, std::string_view field, unsigned int min, unsigned int max) {
  const auto* value = object.Find(field);
  if (value == nullptr || !value->IsNumber()) {
    Fail(kErrorInvalidParams, "Invalid Windows announcement budget.");
  }
  const auto number = value->AsNumber();
  if (!(number >= min && number <= max) || number != static_cast<unsigned int>(number)) {
    Fail(kErrorInvalidParams, "Invalid Windows announcement budget.");
  }
  return static_cast<unsigned int>(number);
}

bool IsCaptureId(std::string_view value) {
  if (value.size() != 36) return false;
  for (std::size_t i = 0; i < value.size(); ++i) {
    const char ch = value[i];
    if (i == 8 || i == 13 || i == 18 || i == 23) {
      if (ch != '-') return false;
    } else if (!IsLowerHex(ch) && !(ch >= 'A' && ch <= 'F')) {
      return false;
    }
  }
  return true;
}

struct Request {
  Request(std::string_view command, const json::Value& params) {
    const bool probe = command == "announcementProbe";
    const bool close = command == "announcementClose";
    const bool read = command == "announcementRead";
    const std::size_t fields = probe ? 2 : close ? 3 : read ? 9 : 5;
    const auto* reader = params.Find("screenReader");
    if (!params.IsObject() || params.Members().size() != fields || reader == nullptr || !reader->IsObject() ||
        reader->Members().size() != 3) {
      Fail(kErrorInvalidParams, "Invalid Windows announcement context.");
    }
    lease = RequireText(params, "leaseId", 128);
    provider = RequireText(*reader, "provider", 16);
    profile = RequireText(*reader, "profile", 48);
    locale = RequireText(*reader, "locale", 35);
    if (!probe) {
      capture = RequireText(params, "captureId", 36);
      if (!IsCaptureId(capture)) Fail(kErrorInvalidParams, "Invalid Windows announcement capture identifier.");
    }
    if (!probe && !close) {
      window = RequireText(params, "windowId", 128);
      mode = RequireText(params, "mode", 7);
    }
    if (read) {
      cursor = RequireText(params, "cursor", 128);
      RequireBudget(params, "maxEntries", 1, 32);
      maxBytes = RequireBudget(params, "maxBytes", 1, 8192);
      waitMs = RequireBudget(params, "waitMs", 0, 4000);
    }
  }

  std::string_view lease, provider, profile, locale, capture, window, mode, cursor;
  unsigned int maxBytes{0}, waitMs{0};
};

bool InteractiveDesktop() {
  const auto env = ReadInputEnvironment();
  return env.connectState == WTSActive && env.lock == SessionLock::Unlocked && env.inputDesktopOpened &&
         _wcsicmp(env.inputDesktopName.c_str(), L"Default") == 0 &&
         _wcsicmp(env.windowStation.c_str(), L"WinSta0") == 0;
}

bool LeaseIsLive(ApplicationManager& applications, const Request& request) {
  const auto* lease = applications.FindLease(std::string(request.lease));
  return lease != nullptr && lease->process != nullptr && WaitForSingleObject(lease->process, 0) == WAIT_TIMEOUT;
}

bool IsForegroundTarget(ApplicationManager& applications, const Request& request) {
  try {
    const auto info = applications.RequireWindow(std::string(request.window));
    const auto* lease = applications.LeaseForWindow(info.window);
    return lease != nullptr && lease->id == request.lease && info.window == GetForegroundWindow();
  } catch (const HelperError&) {
    return false;
  }
}

// The context Narrator speaks before an element when focus enters the target window.
std::wstring NarratorWindowContext(ApplicationManager& applications, const Request& request) {
  try {
    const auto title = ReadWindowTitle(applications.RequireWindow(std::string(request.window)).window);
    return title.empty() ? std::wstring() : title + L" window, ";
  } catch (const HelperError&) {
    return {};
  }
}

bool HasClass(HWND window, const wchar_t* expected) {
  std::array<wchar_t, 128> buffer{};
  return GetClassNameW(window, buffer.data(), static_cast<int>(buffer.size())) > 0 &&
         wcscmp(buffer.data(), expected) == 0;
}

struct UniqueWindow {
  BOOL Add(HWND candidate) {
    if (window != nullptr) {
      ambiguous = true;
      return FALSE;
    }
    window = candidate;
    return TRUE;
  }
  HWND window{nullptr};
  bool ambiguous{false};
};

bool HasViewerTitle(HWND window) {
  std::array<wchar_t, 64> title{};
  return GetWindowTextW(window, title.data(), static_cast<int>(title.size())) > 0 &&
         wcscmp(title.data(), kViewerTitle) == 0;
}

BOOL CALLBACK FindViewer(HWND window, LPARAM context) {
  if (IsWindowVisible(window) && HasClass(window, kViewerClass) && HasViewerTitle(window)) {
    return reinterpret_cast<UniqueWindow*>(context)->Add(window);
  }
  return TRUE;
}

BOOL CALLBACK FindViewerText(HWND window, LPARAM context) {
  const auto style = GetWindowLongPtrW(window, GWL_STYLE);
  if (IsWindowVisible(window) && HasClass(window, kTextClass) && (style & ES_MULTILINE) && (style & ES_READONLY)) {
    return reinterpret_cast<UniqueWindow*>(context)->Add(window);
  }
  return TRUE;
}

bool InstalledNvda(HANDLE process) {
  const auto image = ReadProcessImagePath(process);
  for (const auto* folderId : {&FOLDERID_ProgramFiles, &FOLDERID_ProgramFilesX86}) {
    PWSTR directory = nullptr;
    const HRESULT status = SHGetKnownFolderPath(*folderId, KF_FLAG_DONT_VERIFY, nullptr, &directory);
    std::unique_ptr<wchar_t, decltype(&CoTaskMemFree)> folder(directory, CoTaskMemFree);
    if (SUCCEEDED(status) && folder != nullptr) {
      const auto root = std::wstring(folder.get()) + L"\\NVDA\\";
      for (const auto* executable : kNvdaExecutables) {
        if (_wcsicmp(image.c_str(), (root + executable).c_str()) == 0) {
          return true;
        }
      }
    }
  }
  return false;
}

const char* MissingViewer() {
  DWORD helperSession = 0;
  const ScopedHandle processes(CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0));
  PROCESSENTRY32W entry{};
  entry.dwSize = sizeof(entry);
  if (!processes || !ProcessSession(GetCurrentProcessId(), helperSession) || !Process32FirstW(processes.Get(), &entry)) {
    return "screen-reader-permission";
  }
  do {
    for (const auto* executable : kNvdaExecutables) {
      if (_wcsicmp(executable, entry.szExeFile) != 0) continue;
      DWORD session = 0;
      if (!ProcessSession(entry.th32ProcessID, session)) return "screen-reader-permission";
      if (session == helperSession) return "screen-reader-profile-mismatch";
      break;
    }
  } while (Process32NextW(processes.Get(), &entry));
  return GetLastError() == ERROR_NO_MORE_FILES ? "screen-reader-not-running" : "screen-reader-permission";
}

struct Viewer {
  bool IsCurrent() const {
    DWORD panelPid = 0, textPid = 0;
    return WaitForSingleObject(process.Get(), 0) == WAIT_TIMEOUT && IsWindowVisible(panel) && IsWindowVisible(text) &&
           GetWindowThreadProcessId(panel, &panelPid) == panelThread &&
           GetWindowThreadProcessId(text, &textPid) == textThread && panelPid == pid && textPid == pid &&
           IsChild(panel, text) && HasClass(panel, kViewerClass) && HasViewerTitle(panel) && HasClass(text, kTextClass);
  }

  ScopedHandle process;
  DWORD pid{0};
  DWORD panelThread{0}, textThread{0};
  HWND panel{nullptr}, text{nullptr};
};

std::optional<Viewer> OpenViewer() {
  UniqueWindow panel, text;
  EnumWindows(FindViewer, reinterpret_cast<LPARAM>(&panel));
  if (panel.window == nullptr || panel.ambiguous) {
    return std::nullopt;
  }
  EnumChildWindows(panel.window, FindViewerText, reinterpret_cast<LPARAM>(&text));
  if (text.window == nullptr || text.ambiguous) {
    return std::nullopt;
  }
  Viewer viewer;
  viewer.panel = panel.window;
  viewer.text = text.window;
  viewer.panelThread = GetWindowThreadProcessId(viewer.panel, &viewer.pid);
  DWORD textPid = 0, session = 0, helperSession = 0;
  viewer.textThread = GetWindowThreadProcessId(viewer.text, &textPid);
  if (viewer.panelThread == 0 || viewer.textThread == 0 || viewer.pid != textPid ||
      !ProcessSession(viewer.pid, session) || !ProcessSession(GetCurrentProcessId(), helperSession) ||
      session != helperSession) {
    return std::nullopt;
  }
  viewer.process.Reset(OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION | SYNCHRONIZE, FALSE, viewer.pid));
  HANDLE rawToken = nullptr;
  if (!viewer.process || !OpenProcessToken(viewer.process.Get(), TOKEN_QUERY, &rawToken)) {
    return std::nullopt;
  }
  const ScopedHandle readerToken(rawToken);
  const Sid readerSid = TokenUserSid(readerToken.Get());
  if (!CurrentUserSid().Equals(readerSid.Get()) || !InstalledNvda(viewer.process.Get()) || !viewer.IsCurrent()) {
    return std::nullopt;
  }
  return viewer;
}

std::optional<std::size_t> ViewerLength(HWND text) {
  DWORD_PTR length = 0;
  if (!SendMessageTimeoutW(text, WM_GETTEXTLENGTH, 0, 0, SMTO_BLOCK | SMTO_ABORTIFHUNG | SMTO_ERRORONEXIT,
                           kViewerTimeoutMs, &length)) {
    return std::nullopt;
  }
  return static_cast<std::size_t>(length);
}

std::optional<std::wstring> ViewerText(const Viewer& viewer) {
  const auto length = ViewerLength(viewer.text);
  if (!length || *length > kMaxViewerChars) {
    return std::nullopt;
  }
  std::wstring text(kMaxViewerChars + 2, L'\0');
  DWORD_PTR written = 0;
  if (!SendMessageTimeoutW(viewer.text, WM_GETTEXT, text.size(), reinterpret_cast<LPARAM>(text.data()),
                           SMTO_BLOCK | SMTO_ABORTIFHUNG | SMTO_ERRORONEXIT, kViewerTimeoutMs, &written) ||
      written > kMaxViewerChars || ViewerLength(viewer.text) != length || !viewer.IsCurrent()) {
    return std::nullopt;
  }
  text.resize(written);
  return text;
}

using Digest = std::array<UCHAR, 32>;

std::optional<Digest> Fingerprint(std::wstring_view text) {
  Digest digest{};
  if (BCryptHash(BCRYPT_SHA256_ALG_HANDLE, nullptr, 0,
                 reinterpret_cast<PUCHAR>(const_cast<wchar_t*>(text.data())), static_cast<ULONG>(text.size() * sizeof(wchar_t)),
                 digest.data(), static_cast<ULONG>(digest.size())) < 0) {
    return std::nullopt;
  }
  return digest;
}

std::wstring_view LatestTaggedPhrase(std::wstring_view appended, std::wstring_view tag) {
  const auto token = tag.substr(kFixturePrefix.size(), tag.size() - kFixturePrefix.size() - kFixtureSuffix.size());
  std::wstring_view latest;
  while (!appended.empty()) {
    const auto end = appended.find_first_of(L"\r\n");
    if (end == std::wstring_view::npos) {
      break;
    }
    const auto line = appended.substr(0, end);
    if (line.starts_with(tag) && line.size() > tag.size() && line.find(token, tag.size()) == std::wstring_view::npos) {
      latest = line.substr(tag.size());
    }
    appended.remove_prefix(end + 1);
  }
  return latest;
}

// Speech Recap appends each utterance as "\r<utterance>" with no terminator. An utterance is complete once the next
// begins, and the last one only once the caller has seen the transcript stop growing. Narrator may precede the tagged
// element with the exact target window context ("<title> window, ") when focus enters that window. Text that does not
// start a new utterance changed one from before the mark, so the context is lost. A newer tagged tail takes precedence
// over an earlier complete match until the tail settles.
std::optional<std::wstring_view> LatestRecapPhrase(std::wstring_view appended, std::wstring_view tag, bool lastComplete,
                                                   std::wstring_view windowContext) {
  if (appended.empty()) return std::wstring_view{};
  if (appended.front() != L'\r') return std::nullopt;
  const auto token = tag.substr(kFixturePrefix.size(), tag.size() - kFixturePrefix.size() - kFixtureSuffix.size());
  std::wstring_view latest;
  appended.remove_prefix(1);
  for (;;) {
    const auto end = appended.find(L'\r');
    auto utterance = appended.substr(0, end);
    if (!windowContext.empty() && utterance.starts_with(windowContext)) utterance.remove_prefix(windowContext.size());
    if (utterance.starts_with(tag) && utterance.find(token, tag.size()) == std::wstring_view::npos) {
      const auto phrase = utterance.substr(tag.size());
      latest = end == std::wstring_view::npos && !lastComplete ? std::wstring_view{} : phrase;
    }
    if (end == std::wstring_view::npos) break;
    appended.remove_prefix(end + 1);
  }
  return latest;
}

// Existence, not the signaled state, reserves the desktop. Expiry closes the
// sole retained handle even when the owner sends no further commands.
class Reservation {
 public:
  const char* Acquire() {
    HANDLE event = CreateEventW(nullptr, TRUE, FALSE, L"Local\\FurnDesktopDriverAnnouncementCapture-v1");
    const DWORD error = GetLastError();
    if (event == nullptr) return "screen-reader-permission";
    owner_.Reset(event);
    if (error == ERROR_ALREADY_EXISTS) return "screen-reader-busy";
    timer_ = CreateThreadpoolTimer(Expire, this, nullptr);
    if (timer_ == nullptr) return "screen-reader-permission";
    ULARGE_INTEGER due{};
    due.QuadPart = static_cast<ULONGLONG>(-static_cast<LONGLONG>(kLifetimeMs * 10'000));
    FILETIME dueTime{due.LowPart, due.HighPart};
    SetThreadpoolTimer(timer_, &dueTime, 0, 0);
    return nullptr;
  }

  ~Reservation() {
    if (timer_ != nullptr) {
      SetThreadpoolTimer(timer_, nullptr, 0, 0);
      WaitForThreadpoolTimerCallbacks(timer_, TRUE);
      CloseThreadpoolTimer(timer_);
    }
  }

 private:
  static void CALLBACK Expire(PTP_CALLBACK_INSTANCE, PVOID context, PTP_TIMER) {
    static_cast<Reservation*>(context)->owner_.Reset();
  }

  ScopedHandle owner_;
  PTP_TIMER timer_{nullptr};
};

}  // namespace

struct WindowsAnnouncements::Mark {
  bool IsCurrent() const { return recap ? recap->IsCurrent() : viewer && viewer->IsCurrent(); }
  std::optional<std::wstring> Text() const { return recap ? recap->Text() : viewer ? ViewerText(*viewer) : std::nullopt; }

  std::string provider, lease, capture, window, cursor;
  std::wstring windowContext;
  std::optional<Viewer> viewer;
  std::optional<SpeechRecap> recap;
  std::size_t start{0};
  Digest baseline{};
  std::uint64_t foregroundChanges{0};
  ULONGLONG expires{0};
  Reservation reservation;
};

WindowsAnnouncements::WindowsAnnouncements() = default;
WindowsAnnouncements::~WindowsAnnouncements() = default;

bool WindowsAnnouncements::Handles(std::string_view command) noexcept {
  return command == "announcementProbe" || command == "announcementMark" || command == "announcementRead" ||
         command == "announcementClose";
}

void WindowsAnnouncements::Close() noexcept { mark_.reset(); }

void WindowsAnnouncements::CloseLease(std::string_view lease) noexcept {
  if (mark_ && mark_->lease == lease) Close();
}

void WindowsAnnouncements::CloseWindow(std::string_view window) noexcept {
  if (mark_ && mark_->window == window) Close();
}

void WindowsAnnouncements::Cancel(const json::Value& params) noexcept {
  const auto* reader = params.Find("screenReader");
  const auto* provider = reader == nullptr ? nullptr : reader->Find("provider");
  const auto* lease = params.Find("leaseId");
  const auto* capture = params.Find("captureId");
  if (mark_ && provider != nullptr && provider->AsString() == mark_->provider && lease != nullptr &&
      lease->AsString() == mark_->lease && capture != nullptr && capture->AsString() == mark_->capture) {
    Close();
  }
}

json::Value WindowsAnnouncements::Execute(std::string_view command, const json::Value& params,
                                         ApplicationManager& applications, const CancellationToken& token) {
  const Request request(command, params);
  if (command == "announcementClose") {
    Cancel(params);
    return json::Value::Null();
  }
  if (request.provider != "nvda" && request.provider != "narrator") return Unavailable("announcements-unsupported");
  const bool narrator = request.provider == "narrator";
  const auto tag = FixtureTag();
  if (request.profile != (narrator ? kRecapProfile : kProfile) || request.locale != "en-US" || tag.empty()) {
    return Unavailable("screen-reader-profile-mismatch");
  }
  if (!InteractiveDesktop() || !LeaseIsLive(applications, request)) {
    CloseLease(request.lease);
    return Unavailable("screen-reader-context-lost");
  }
  token.ThrowIfCancelled();
  if (command == "announcementProbe") {
    if (narrator) {
      const auto recap = SpeechRecap::Open();
      if (!recap) return Unavailable(MissingSpeechRecap());
      auto status = SpeechRecap::ReadStatus::Failed;
      if (!recap->Text(&status)) {
        return Unavailable(status == SpeechRecap::ReadStatus::TooLarge ? "screen-reader-profile-mismatch"
                                                                       : "screen-reader-permission");
      }
    } else {
      const auto viewer = OpenViewer();
      if (!viewer) return Unavailable(MissingViewer());
      const auto length = ViewerLength(viewer->text);
      if (!length) return Unavailable("screen-reader-permission");
      if (*length > kMaxViewerChars) return Unavailable("screen-reader-profile-mismatch");
    }
    auto result = Available();
    auto modes = json::Value::Array();
    modes.Append(json::Value::String("latest"));
    result.Set("modes", std::move(modes));
    return result;
  }
  if (request.mode != "latest") return Unavailable("announcements-unsupported");
  if (!IsForegroundTarget(applications, request)) {
    CloseLease(request.lease);
    return Unavailable("screen-reader-context-lost");
  }
  if (command == "announcementMark") {
    if (mark_ && GetTickCount64() < mark_->expires &&
        (mark_->lease != request.lease || mark_->capture != request.capture)) {
      return Unavailable("screen-reader-busy");
    }
    Close();
    auto mark = std::make_unique<Mark>();
    if (narrator) {
      mark->recap = SpeechRecap::Open();
      if (!mark->recap) return Unavailable(MissingSpeechRecap());
    } else {
      mark->viewer = OpenViewer();
      if (!mark->viewer) return Unavailable(MissingViewer());
    }
    mark->expires = GetTickCount64() + kLifetimeMs;
    if (const char* reason = mark->reservation.Acquire()) return Unavailable(reason);
    // Counted before the baseline, so any later switch loses the context even
    // when the target is back in the foreground by the read.
    const auto foreground = applications.ForegroundChanges();
    if (!foreground) return Unavailable("screen-reader-context-lost");
    mark->foregroundChanges = *foreground;
    const auto text = mark->Text();
    // Speech Viewer lines end with a newline; Speech Recap utterances each begin with a carriage return.
    const bool aligned = text && (text->empty() || (narrator ? text->front() == L'\r'
                                                             : text->back() == L'\n' || text->back() == L'\r'));
    if (!aligned) {
      return Unavailable("screen-reader-context-lost");
    }
    const auto digest = Fingerprint(*text);
    if (!digest || !IsForegroundTarget(applications, request) || !InteractiveDesktop()) {
      return Unavailable("screen-reader-context-lost");
    }
    token.ThrowIfCancelled();
    mark->baseline = *digest;
    mark->start = text->size();
    mark->provider = request.provider;
    if (narrator) mark->windowContext = NarratorWindowContext(applications, request);
    mark->lease = request.lease;
    mark->capture = request.capture;
    mark->window = request.window;
    mark->cursor = NextIdentifier("announcement");
    auto result = Available();
    result.Set("cursor", json::Value::String(mark->cursor));
    mark_ = std::move(mark);
    return result;
  }
  if (!mark_ || mark_->provider != request.provider || mark_->lease != request.lease ||
      mark_->window != request.window || mark_->capture != request.capture || mark_->cursor != request.cursor) {
    return Unavailable("announcement-mark-expired");
  }
  const auto mark = std::move(mark_);
  const Deadline deadline(request.waitMs);
  const auto contextIsCurrent = [&]() {
    return IsForegroundTarget(applications, request) && InteractiveDesktop() && mark->IsCurrent() &&
           applications.ForegroundChanges() == mark->foregroundChanges;
  };
  std::optional<std::size_t> previousSize;
  bool finalPoll = false;
  for (;;) {
    token.ThrowIfCancelled();
    if (GetTickCount64() >= mark->expires) return Unavailable("announcement-mark-expired");
    if (!contextIsCurrent()) return Unavailable("screen-reader-context-lost");
    const auto text = mark->Text();
    if (!text || text->size() < mark->start ||
        Fingerprint(std::wstring_view(*text).substr(0, mark->start)) != mark->baseline) {
      return Unavailable("screen-reader-context-lost");
    }
    const auto appended = std::wstring_view(*text).substr(mark->start);
    std::wstring_view phrase;
    // Recap's last utterance counts once a poll interval passes without growth; the deadline allows one more poll.
    bool settled = true;
    if (mark->recap) {
      settled = previousSize == text->size();
      previousSize = text->size();
      const auto latest = LatestRecapPhrase(appended, tag, settled, mark->windowContext);
      if (!latest) return Unavailable("screen-reader-context-lost");
      phrase = *latest;
    } else {
      phrase = LatestTaggedPhrase(appended, tag);
    }
    if (!phrase.empty() || (deadline.Expired() && (settled || finalPoll))) {
      token.ThrowIfCancelled();
      if (GetTickCount64() >= mark->expires) return Unavailable("announcement-mark-expired");
      if (!contextIsCurrent()) return Unavailable("screen-reader-context-lost");
      if (phrase.empty()) return Sample("deadline");
      auto utf8 = ToUtf8(phrase);
      if (ToWide(utf8) != phrase) return Unavailable("screen-reader-context-lost");
      if (utf8.size() > request.maxBytes) return Sample("overflow");
      return Sample("sampled", std::move(utf8));
    }
    finalPoll = deadline.Expired();
    token.Wait(20);
  }
}

void RunAnnouncementSelfTests(void (*check)(bool, const std::string&)) {
  const std::wstring_view tag = L"furnfixture test phrase ";
  check(LatestTaggedPhrase(L"unrelated\r\nfurnfixture test phrase First.\r\nfurnfixture test phrase Again!\r\n", tag) ==
            L"Again!",
        "NVDA sampling returns only the latest matching complete line");
  check(LatestTaggedPhrase(L"foreign furnfixture test phrase Leaked.\n"
                           L"furnfixture another phrase Foreign.\n"
                           L"furnfixture test phrase token test repeated.\n"
                           L"furnfixture test phrase Still writing",
                           tag)
            .empty(),
        "NVDA sampling excludes foreign, embedded and unfinished lines");
  check(Fingerprint(L"same").has_value() && Fingerprint(L"same") != Fingerprint(L"reset"),
        "NVDA freshness fingerprint detects a replaced transcript prefix");
  check(LatestRecapPhrase(L"\rUnrelated, button, \rfurnfixture test phrase First., button, "
                          L"\rfurnfixture test phrase Again!, button, \rOther window, ",
                          tag, false, L"") == L"Again!, button, ",
        "Narrator sampling returns only the latest matching utterance that another has followed");
  check(LatestRecapPhrase(L"\rfurnfixture test phrase Last., button, ", tag, false, L"") == L"" &&
            LatestRecapPhrase(L"\rfurnfixture test phrase Last., button, ", tag, true, L"") == L"Last., button, ",
        "Narrator sampling counts the final utterance only once the transcript has stopped growing");
  const auto pendingLatest =
      LatestRecapPhrase(L"\rfurnfixture test phrase First., button, "
                        L"\rfurnfixture test phrase Again!, button, ",
                        tag, false, L"");
  check(pendingLatest.has_value() && pendingLatest->empty() &&
            LatestRecapPhrase(L"\rfurnfixture test phrase First., button, "
                              L"\rfurnfixture test phrase Again!, button, ",
                              tag, true, L"") == L"Again!, button, ",
        "Narrator waits for the newest tagged utterance instead of returning an earlier match");
  check(LatestRecapPhrase(L"\rforeign furnfixture test phrase Leaked.\rfurnfixture another phrase Foreign."
                          L"\rfurnfixture test phrase token test repeated.\rfurnfixture test phrase ",
                          tag, true, L"") == L"",
        "Narrator sampling excludes foreign, embedded and empty utterances");
  check(LatestRecapPhrase(L"\rTarget window, furnfixture test phrase Entered., button, ", tag, true, L"Target window, ") ==
                L"Entered., button, " &&
            LatestRecapPhrase(L"\rOther window, furnfixture test phrase Elsewhere., button, ", tag, true,
                              L"Target window, ") == L"",
        "Narrator sampling accepts only the exact target window context before the tagged element");
  check(!LatestRecapPhrase(L"continued earlier speech\rfurnfixture test phrase Late.", tag, true, L"").has_value() &&
            LatestRecapPhrase(L"", tag, true, L"") == L"",
        "Narrator sampling loses context when text extends an utterance from before the mark");
  const ProcessIntegrity medium{true, SECURITY_MANDATORY_MEDIUM_RID, 0};
  const ProcessIntegrity high{true, SECURITY_MANDATORY_HIGH_RID, 0};
  check(std::string(RecapUnavailableReason(high, medium)) == "screen-reader-permission" &&
            std::string(RecapUnavailableReason(medium, medium)) == "screen-reader-profile-mismatch" &&
            std::string(RecapUnavailableReason(medium, high)) == "screen-reader-profile-mismatch" &&
            std::string(RecapUnavailableReason(ProcessIntegrity{}, medium)) == "screen-reader-profile-mismatch",
        "Narrator above the helper's integrity is a permission failure, not a Recap setup mismatch");
  check(IsCaptureId("b3c5642a-aaaa-4bbc-9d98-e23dbc864203") && !IsCaptureId("b3c5642a-aaaa-4bbc-9d98-e23dbc86420x"),
        "Windows capture IDs reject malformed values");
}

}  // namespace furn
