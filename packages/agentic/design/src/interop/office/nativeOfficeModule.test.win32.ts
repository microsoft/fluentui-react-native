import { NativeEventEmitter, TurboModuleRegistry } from 'react-native';
import { getNativeOfficeModule } from './nativeOfficeModule.win32';

it('discovers only the real Theming module and releases its platform-settings listener', () => {
  const navigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const lookup = jest.spyOn(TurboModuleRegistry, 'get').mockReturnValueOnce(null);
  const remove = jest.fn();
  const add = jest.spyOn(NativeEventEmitter.prototype, 'addListener').mockImplementation(jest.fn().mockReturnValue({ remove }));
  try {
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { product: 'ReactNative' } });
    expect(getNativeOfficeModule()).toBeUndefined();
    expect(lookup).toHaveBeenCalledWith('Theming');
    const module = { getConstants: jest.fn(), getPalette: jest.fn(), addListener: jest.fn(), removeListeners: jest.fn() };
    lookup.mockReturnValue(module);
    const reader = getNativeOfficeModule();
    expect(reader).toBe(getNativeOfficeModule());
    expect(add).not.toHaveBeenCalled();
    reader.getPalette('TaskPane_FluentSV');
    expect(module.getPalette).toHaveBeenCalledWith('TaskPane_FluentSV');
    const listener = jest.fn();
    const detach = reader.subscribe(listener);
    expect(add).toHaveBeenCalledWith('onPlatformDefaultsChanged', listener);
    detach();
    expect(remove).toHaveBeenCalledTimes(1);
  } finally {
    if (navigator) {
      Object.defineProperty(globalThis, 'navigator', navigator);
    } else {
      Reflect.deleteProperty(globalThis, 'navigator');
    }
    jest.restoreAllMocks();
  }
});
