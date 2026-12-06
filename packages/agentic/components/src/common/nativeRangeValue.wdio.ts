import type { WdioStoryContext } from '@fluentui-react-native/storybook-desktop/testing';

export async function readNativeRangeValue(
  { browser, desktop, platform }: Pick<WdioStoryContext, 'browser' | 'desktop' | 'platform'>,
  testID: string,
): Promise<number | null> {
  if (platform === 'windows') {
    return (await desktop.session.findElement('accessibility id', testID)).getRangeValue();
  }
  const value: unknown = await (await browser.$(`~${testID}`)).getProperty('value');
  if (value == null || (typeof value === 'string' && !value.trim())) return null;
  const number = typeof value === 'number' || typeof value === 'string' ? Number(value) : NaN;
  if (!Number.isFinite(number)) throw new Error('The native range target did not expose a numeric value.');
  return number;
}
