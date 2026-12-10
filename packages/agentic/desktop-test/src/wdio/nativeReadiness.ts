import { setTimeout as delay } from 'node:timers/promises';
import { WebDriverError } from '@fluentui-react-native/desktop-driver';
import type { DesktopSessionClient } from '@fluentui-react-native/desktop-driver/client';

export async function waitForNativeReadiness(session: DesktopSessionClient, testId: string, timeoutMs: number, strictSelectors: boolean) {
  const signal = AbortSignal.timeout(Math.min(timeoutMs, 2_147_483_647));
  try {
    for (;;) {
      signal.throwIfAborted();
      try {
        const [marker, duplicate] = await session.findElements('accessibility id', testId, { signal });
        if (strictSelectors && duplicate) {
          throw new Error(`Native readiness marker "${testId}" matched more than one element.`);
        }
        if (marker && (await marker.isDisplayed({ signal }))) {
          signal.throwIfAborted();
          return;
        }
      } catch (error) {
        if (
          !(error instanceof WebDriverError) ||
          (error.code !== 'stale element reference' && error.data?.reason !== 'target-non-response')
        ) {
          throw error;
        }
      }
      await delay(100, undefined, { signal });
    }
  } catch (error) {
    if (!signal.aborted) throw error;
    throw new Error(`Native readiness marker "${testId}" was not displayed within ${timeoutMs} ms.`, { cause: error });
  }
}
