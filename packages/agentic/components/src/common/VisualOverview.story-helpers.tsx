import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '../components/text/text';

type Variation = { id: string; caption: string; story?: string; width?: number };
type Props = {
  component: string;
  inventory: readonly Variation[];
  examples: Record<string, ReactNode>;
  story?: string;
};

/** Keep captions outside the native crop. The inset leaves room for rings and shadows. */
export function VisualOverview({ component, inventory, examples, story = 'Overview' }: Props) {
  const cells = inventory.filter((item) => (item.story ?? 'Overview') === story);
  if (!cells.length || cells.some(({ id }) => !examples[id]) || Object.keys(examples).length !== cells.length) {
    throw new Error(`Visual inventory does not match ${component}/${story}`);
  }
  return (
    <View style={styles.gallery}>
      {cells.map(({ id, caption, width }) => (
        <View key={id} style={styles.cell}>
          <Text style={styles.caption}>{caption}</Text>
          <View
            accessible
            role="group"
            focusable={false}
            accessibilityLabel={caption}
            testID={`visual-${component}-${id}`}
            style={width ? [styles.frame, { width, alignItems: 'stretch' }] : styles.frame}
          >
            {examples[id]}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  gallery: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'center', gap: 8, maxWidth: '100%' },
  cell: { alignItems: 'center', maxWidth: '100%' },
  caption: { fontSize: 12, fontWeight: '600' },
  frame: { padding: 8, alignItems: 'center', justifyContent: 'center' },
});
