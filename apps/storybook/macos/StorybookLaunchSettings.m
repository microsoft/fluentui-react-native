#import <Foundation/Foundation.h>
#import <React/RCTDevLoadingViewSetEnabled.h>

// RN Test App can create the bridge before applicationDidFinishLaunching.
__attribute__((constructor)) static void configureStorybookLaunch(void)
{
  @autoreleasepool {
    if ([NSProcessInfo.processInfo.arguments containsObject:@"--storybook-disable-dev-loading-view"]) {
      RCTDevLoadingViewSetEnabled(NO);
    }
  }
}
