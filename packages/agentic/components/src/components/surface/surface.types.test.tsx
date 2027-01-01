import * as React from 'react';
import type { View } from 'react-native';
import type { SlotProp } from '@fluentui-react-native/framework-base';
import type { ThemeSurfaces } from '@fluentui-react-native/design';
import { Surface } from './surface';
import type { SurfaceProps } from './surface.types';

const props: SurfaceProps = {
  ref: React.createRef<View>(),
  value: 'content',
  style: { borderRadius: 8, overflow: 'hidden' },
  card: { color: { rest: ['white', 'black'] as const, hover: 'gray' } },
};
const slot: SlotProp<typeof Surface> = { value: { flex: 'surfaceNeutralNear' }, tooltip: 'Details' };

it('accepts a native View ref and slot props', () => {
  expect(<Surface {...props} />).toBeDefined();
  expect(<Surface {...slot} />).toBeDefined();
  // @ts-expect-error A region cannot redirect to another region.
  void ({ regions: { window: { background: 'window' } } } satisfies ThemeSurfaces);
  // @ts-expect-error Only neutral surface colors are allowed.
  <Surface value={{ flex: 'foregroundNeutralPrimary' }} />;
  // @ts-expect-error A direct background selects exactly one source.
  <Surface value={{ flex: 'surfaceNeutralNear', color: 'blue' }} />;
});
