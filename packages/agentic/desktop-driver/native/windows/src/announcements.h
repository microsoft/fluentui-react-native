#pragma once

#include <memory>
#include <string_view>

#include "application.h"
#include "common.h"
#include "json.h"

namespace furn {

class WindowsAnnouncements {
 public:
  WindowsAnnouncements();
  ~WindowsAnnouncements();

  static bool Handles(std::string_view command) noexcept;
  json::Value Execute(std::string_view command, const json::Value& params, ApplicationManager& applications,
                      const CancellationToken& token);
  void Close() noexcept;
  void CloseLease(std::string_view lease) noexcept;
  void CloseWindow(std::string_view window) noexcept;
  void Cancel(const json::Value& params) noexcept;

 private:
  struct Mark;
  std::unique_ptr<Mark> mark_;
};

void RunAnnouncementSelfTests(void (*check)(bool, const std::string&));

}  // namespace furn
