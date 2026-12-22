#include "speechrecap.h"

#include <tlhelp32.h>

#include <array>
#include <memory>

#include "application.h"

namespace furn {
namespace {

constexpr wchar_t kRecapClass[] = L"NarratorSpeechRecapDialog";
constexpr wchar_t kHistoryId[] = L"SpeechHistoryTextBox";
constexpr wchar_t kNarratorExecutable[] = L"Narrator.exe";
// Bounds every cross-process call so a busy or exiting Narrator cannot stall the command worker.
constexpr DWORD kRecapTimeoutMs = 250;

bool HasRecapClass(HWND window) {
  std::array<wchar_t, 64> name{};
  return GetClassNameW(window, name.data(), static_cast<int>(name.size())) > 0 && wcscmp(name.data(), kRecapClass) == 0;
}

struct RecapWindow {
  HWND window{nullptr};
  bool ambiguous{false};
};

BOOL CALLBACK FindRecap(HWND window, LPARAM context) {
  if (!HasRecapClass(window)) return TRUE;
  auto* found = reinterpret_cast<RecapWindow*>(context);
  if (found->window != nullptr) {
    found->ambiguous = true;
    return FALSE;
  }
  found->window = window;
  return TRUE;
}

bool IsSystemNarrator(HANDLE process) {
  std::array<wchar_t, MAX_PATH> system{};
  const UINT length = GetSystemDirectoryW(system.data(), static_cast<UINT>(system.size()));
  if (length == 0 || length >= system.size()) return false;
  const auto expected = std::wstring(system.data(), length) + L"\\" + kNarratorExecutable;
  return _wcsicmp(ReadProcessImagePath(process).c_str(), expected.c_str()) == 0;
}

bool InHelperSession(DWORD processId) {
  DWORD session = 0, helperSession = 0;
  return ProcessSession(processId, session) && ProcessSession(GetCurrentProcessId(), helperSession) &&
         session == helperSession;
}

class BstrVariant {
 public:
  explicit BstrVariant(const wchar_t* text) {
    VariantInit(&value_);
    value_.vt = VT_BSTR;
    value_.bstrVal = SysAllocString(text);
  }
  ~BstrVariant() { VariantClear(&value_); }
  BstrVariant(const BstrVariant&) = delete;
  BstrVariant& operator=(const BstrVariant&) = delete;

  bool Valid() const noexcept { return value_.bstrVal != nullptr; }
  const VARIANT& Get() const noexcept { return value_; }

 private:
  VARIANT value_{};
};

}  // namespace

std::optional<SpeechRecap> SpeechRecap::Open() {
  RecapWindow found;
  EnumWindows(FindRecap, reinterpret_cast<LPARAM>(&found));
  // A minimized Recap hides its descendants from new UI Automation clients, so it must be restored to be bound.
  if (found.window == nullptr || found.ambiguous || !IsWindowVisible(found.window) || IsIconic(found.window)) {
    return std::nullopt;
  }
  SpeechRecap recap;
  recap.window_ = found.window;
  recap.thread_ = GetWindowThreadProcessId(recap.window_, &recap.pid_);
  if (recap.thread_ == 0 || !InHelperSession(recap.pid_)) return std::nullopt;
  recap.process_.Reset(OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION | SYNCHRONIZE, FALSE, recap.pid_));
  HANDLE rawToken = nullptr;
  if (!recap.process_ || !OpenProcessToken(recap.process_.Get(), TOKEN_QUERY, &rawToken)) return std::nullopt;
  const ScopedHandle readerToken(rawToken);
  const Sid readerSid = TokenUserSid(readerToken.Get());
  if (!CurrentUserSid().Equals(readerSid.Get()) || !IsSystemNarrator(recap.process_.Get()) || !recap.Bind() ||
      !recap.IsCurrent()) {
    return std::nullopt;
  }
  return recap;
}

bool SpeechRecap::Bind() {
  winrt::com_ptr<IUIAutomation> automation;
  winrt::com_ptr<IUIAutomation2> bounded;
  if (FAILED(CoCreateInstance(CLSID_CUIAutomation8, nullptr, CLSCTX_INPROC_SERVER, IID_PPV_ARGS(automation.put()))) ||
      FAILED(automation->QueryInterface(IID_PPV_ARGS(bounded.put()))) ||
      FAILED(bounded->put_ConnectionTimeout(kRecapTimeoutMs)) || FAILED(bounded->put_TransactionTimeout(kRecapTimeoutMs))) {
    return false;
  }
  winrt::com_ptr<IUIAutomationElement> root;
  const BstrVariant id(kHistoryId);
  winrt::com_ptr<IUIAutomationCondition> condition;
  winrt::com_ptr<IUIAutomationElementArray> matches;
  int count = 0;
  if (!id.Valid() || FAILED(automation->ElementFromHandle(window_, root.put())) || !root ||
      FAILED(automation->CreatePropertyCondition(UIA_AutomationIdPropertyId, id.Get(), condition.put())) ||
      FAILED(root->FindAll(TreeScope_Descendants, condition.get(), matches.put())) || !matches ||
      FAILED(matches->get_Length(&count)) || count != 1) {
    return false;
  }
  winrt::com_ptr<IUIAutomationElement> history;
  int processId = 0;
  CONTROLTYPEID controlType = 0;
  BOOL password = TRUE;
  BOOL readOnly = FALSE;
  winrt::com_ptr<IUIAutomationValuePattern> value;
  winrt::com_ptr<IUIAutomationTextPattern> text;
  if (FAILED(matches->GetElement(0, history.put())) || !history ||
      FAILED(history->get_CurrentProcessId(&processId)) || static_cast<DWORD>(processId) != pid_ ||
      FAILED(history->get_CurrentControlType(&controlType)) || controlType != UIA_EditControlTypeId ||
      FAILED(history->get_CurrentIsPassword(&password)) || password ||
      FAILED(history->GetCurrentPatternAs(UIA_ValuePatternId, IID_PPV_ARGS(value.put()))) || !value ||
      FAILED(value->get_CurrentIsReadOnly(&readOnly)) || !readOnly ||
      FAILED(history->GetCurrentPatternAs(UIA_TextPatternId, IID_PPV_ARGS(text.put()))) || !text) {
    return false;
  }
  automation_ = std::move(automation);
  history_ = std::move(history);
  text_ = std::move(text);
  return true;
}

bool SpeechRecap::IsCurrent() const {
  DWORD pid = 0;
  return process_ && text_ && WaitForSingleObject(process_.Get(), 0) == WAIT_TIMEOUT && IsWindow(window_) &&
         GetWindowThreadProcessId(window_, &pid) == thread_ && pid == pid_ && HasRecapClass(window_);
}

std::optional<std::wstring> SpeechRecap::Text(ReadStatus* status) const {
  const auto fail = [status](ReadStatus reason) -> std::optional<std::wstring> {
    if (status != nullptr) *status = reason;
    return std::nullopt;
  };
  if (!IsCurrent()) return fail(ReadStatus::Failed);
  winrt::com_ptr<IUIAutomationTextRange> document;
  BSTR raw = nullptr;
  const HRESULT result = SUCCEEDED(text_->get_DocumentRange(document.put())) && document
                             ? document->GetText(static_cast<int>(kMaxChars + 1), &raw)
                             : E_FAIL;
  const std::unique_ptr<OLECHAR, decltype(&SysFreeString)> owned(raw, SysFreeString);
  if (FAILED(result)) return fail(ReadStatus::Failed);
  const std::size_t length = raw == nullptr ? 0 : SysStringLen(raw);
  if (length > kMaxChars) return fail(ReadStatus::TooLarge);
  std::wstring transcript(raw == nullptr ? L"" : raw, length);
  if (!IsCurrent()) return fail(ReadStatus::Failed);
  if (status != nullptr) *status = ReadStatus::Ok;
  return transcript;
}

const char* RecapUnavailableReason(const ProcessIntegrity& reader, const ProcessIntegrity& helper) {
  if (reader.known && helper.known && reader.level > helper.level) return "screen-reader-permission";
  // Narrator runs here, but its Speech Recap is closed, minimized, duplicated or unverified.
  return "screen-reader-profile-mismatch";
}

const char* MissingSpeechRecap() {
  DWORD helperSession = 0;
  const ScopedHandle processes(CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0));
  PROCESSENTRY32W entry{};
  entry.dwSize = sizeof(entry);
  if (!processes || !ProcessSession(GetCurrentProcessId(), helperSession) || !Process32FirstW(processes.Get(), &entry)) {
    return "screen-reader-permission";
  }
  do {
    if (_wcsicmp(entry.szExeFile, kNarratorExecutable) != 0) continue;
    DWORD session = 0;
    if (!ProcessSession(entry.th32ProcessID, session)) return "screen-reader-permission";
    if (session == helperSession) {
      return RecapUnavailableReason(ReadProcessIntegrity(entry.th32ProcessID), HelperIntegrity());
    }
  } while (Process32NextW(processes.Get(), &entry));
  return GetLastError() == ERROR_NO_MORE_FILES ? "screen-reader-not-running" : "screen-reader-permission";
}

}  // namespace furn
