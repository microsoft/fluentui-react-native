import { WebDriverError } from '@fluentui-react-native/desktop-driver';
import { createDesktopDriverClient, DesktopElementClient, DesktopSessionClient } from '@fluentui-react-native/desktop-driver/client';
import { waitForNativeReadiness } from './nativeReadiness.js';

function fixture() {
  // eslint-disable-next-line @microsoft/sdl/no-insecure-url -- No requests leave the mocked session.
  const session = new DesktopSessionClient(createDesktopDriverClient({ url: 'http://127.0.0.1:1234' }), 'fixture', {});
  const marker = new DesktopElementClient(session, 'marker');
  return { session, marker, find: jest.spyOn(session, 'findElements'), displayed: jest.spyOn(marker, 'isDisplayed') };
}

describe('WDIO native readiness', () => {
  test('polls through an unresponsive provider and a replaced marker in the same session', async () => {
    const { session, marker, find, displayed } = fixture();
    find
      .mockRejectedValueOnce(new WebDriverError('unknown error', 'Native failure', { reason: 'target-non-response' }))
      .mockResolvedValueOnce([])
      .mockResolvedValue([marker]);
    displayed.mockRejectedValueOnce(new WebDriverError('stale element reference', 'Replaced marker')).mockResolvedValueOnce(true);

    await expect(waitForNativeReadiness(session, 'ready', 3000, true)).resolves.toBeUndefined();
    expect(find).toHaveBeenCalledTimes(4);
    expect(find).toHaveBeenCalledWith('accessibility id', 'ready', { signal: expect.any(AbortSignal) });
  });

  test('aborts an in-flight lookup when the readiness deadline expires', async () => {
    const { session, find } = fixture();
    find.mockImplementation((_using, _value, options) => {
      const signal = options!.signal!;
      return new Promise((_resolve, reject) => signal.addEventListener('abort', () => reject(signal.reason), { once: true }));
    });

    await expect(waitForNativeReadiness(session, 'ready', 200, true)).rejects.toThrow('was not displayed within 200 ms');
    expect(find).toHaveBeenCalledTimes(1);
  });

  test('does not retry a non-transient lookup failure or accept ambiguous markers in strict mode', async () => {
    const { session, marker, find, displayed } = fixture();
    const failure = new WebDriverError('unknown error', 'Unclassified provider failure');
    find.mockRejectedValueOnce(failure).mockResolvedValue([marker, marker]);
    displayed.mockResolvedValue(true);

    await expect(waitForNativeReadiness(session, 'ready', 3000, true)).rejects.toBe(failure);
    expect(find).toHaveBeenCalledTimes(1);
    await expect(waitForNativeReadiness(session, 'ready', 3000, true)).rejects.toThrow('matched more than one element');
    expect(displayed).not.toHaveBeenCalled();
    await expect(waitForNativeReadiness(session, 'ready', 3000, false)).resolves.toBeUndefined();
  });
});
