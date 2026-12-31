import { Appearance, NativeEventEmitter, TurboModuleRegistry } from 'react-native';
import type { NativeModule } from 'react-native';
import type { NativeOfficeModule } from './nativeOfficeModule';

export { hcDarkAliasColors as officeContrastColors } from '../../fluent/defaults/fluentTokens.generated';

export function officeSystemScheme() {
  return Appearance.getColorScheme();
}

type ThemingModule = NativeModule & Pick<NativeOfficeModule, 'getPalette' | 'getConstants'>;
let reader: NativeOfficeModule | undefined;

export function getNativeOfficeModule(): NativeOfficeModule | undefined {
  if (reader) {
    return reader;
  }
  if (__DEV__ && typeof globalThis.navigator !== 'undefined' && globalThis.navigator.userAgent !== undefined) {
    return undefined;
  }
  const module = TurboModuleRegistry.get<ThemingModule>('Theming');
  if (!module || typeof module.getPalette !== 'function' || typeof module.getConstants !== 'function') {
    return undefined;
  }
  reader = {
    getConstants: () => module.getConstants(),
    getPalette: (name) => module.getPalette(name),
    subscribe(listener) {
      const subscription = new NativeEventEmitter(module).addListener('onPlatformDefaultsChanged', listener);
      return () => subscription.remove();
    },
  };
  return reader;
}
