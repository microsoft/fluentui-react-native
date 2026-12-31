import { fluentTypographyFromOffice } from '@fluentui-react-native/design/interop';
import { createFontAliasTokens } from './createFontAliasTokens';

export function win32Typography() {
  return fluentTypographyFromOffice(createFontAliasTokens());
}
