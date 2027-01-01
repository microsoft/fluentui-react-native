/** @jsxImportSource @fluentui-react-native/framework-base */
import { View } from 'react-native';
import { Text } from '../components/text/text';

/** Fabric paragraphs are not standalone AX elements on macOS; expose the status on a named View. */
export function StoryStatus({ children, testID }: { children: string; testID: string }) {
  return (
    <View accessible accessibilityLabel={children} accessibilityRole="text" testID={testID}>
      <Text accessible={false}>{children}</Text>
    </View>
  );
}
