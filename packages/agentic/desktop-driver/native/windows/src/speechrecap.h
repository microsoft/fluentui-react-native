#pragma once

#include "common.h"

#include <UIAutomation.h>

#include <cstddef>
#include <optional>
#include <string>

#include <winrt/base.h>

#include "winsecurity.h"

namespace furn {

// Narrator's own Speech Recap transcript: the read-only SpeechHistoryTextBox of the single
// NarratorSpeechRecapDialog window, owned by the system Narrator running as this user in this session. The
// transcript is read only through UI Automation; nothing here starts, focuses or configures Narrator.
class SpeechRecap {
 public:
  static constexpr std::size_t kMaxChars = 262'144;

  enum class ReadStatus { Ok, TooLarge, Failed };

  // A verified, visible and restored Recap window, or nothing when it is absent, ambiguous or unverified.
  static std::optional<SpeechRecap> Open();

  // The same Narrator incarnation still owns the same Recap window.
  bool IsCurrent() const;

  // The whole transcript, bounded by kMaxChars and read while the window remains current.
  std::optional<std::wstring> Text(ReadStatus* status = nullptr) const;

 private:
  bool Bind();

  ScopedHandle process_;
  DWORD pid_{0};
  DWORD thread_{0};
  HWND window_{nullptr};
  winrt::com_ptr<IUIAutomation> automation_;
  winrt::com_ptr<IUIAutomationElement> history_;
  winrt::com_ptr<IUIAutomationTextPattern> text_;
};

// The unavailable reason when no verified Recap window can be opened.
const char* MissingSpeechRecap();

}  // namespace furn
