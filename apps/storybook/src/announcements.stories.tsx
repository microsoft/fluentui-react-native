import { Pressable, Text, View } from 'react-native';
import { useDesktopFixtureAnnouncement } from '@fluentui-react-native/storybook-desktop-runtime';
import { desktopIt } from '@fluentui-react-native/storybook-desktop/testing';

export default { title: 'Desktop/Announcements' };

function AnnouncementFixture() {
  const announce = useDesktopFixtureAnnouncement();
  const send = () => announce?.('Storybook signal');
  const label = 'Announce';
  return (
    // Narrator reads the nearest named group on focus. Don't make it read the story root's JSON marker.
    <View accessible accessibilityLabel="Speech test">
      <Pressable
        accessibilityLabel={label}
        accessibilityRole="button"
        disabled={!announce}
        onPress={send}
        onAccessibilityTap={send}
        testID="announcement-trigger"
      >
        <Text>{label}</Text>
      </Pressable>
    </View>
  );
}

export const Tagged = {
  tags: ['desktop-announcement-fixture'],
  render: () => <AnnouncementFixture />,
  wdio: [
    desktopIt(
      'reports a fresh sample',
      { requires: ['accessibility-click'], platforms: ['windows', 'win32'] },
      async ({ browser, platform }) => {
        const trigger = await browser.$('~announcement-trigger');
        const mark = await browser.desktopMarkAnnouncements('latest');
        await trigger.click();
        const sample = await browser.desktopReadAnnouncements(mark.mark, { waitMs: 4000, maxEntries: 1 });
        const profile = sample.provider === 'nvda' ? 'furn-fixture-speech-viewer-v1' : 'furn-fixture-speech-recap-v1';
        if (
          sample.endpoint !== platform ||
          sample.provider !== mark.provider ||
          sample.profile !== profile ||
          sample.locale !== 'en-US' ||
          sample.mode !== 'latest' ||
          sample.complete ||
          sample.truncation !== 'sampled' ||
          sample.phrases.length !== 1 ||
          sample.phrases[0] !== 'Storybook signal'
        ) {
          throw new Error('The reader did not return the expected fresh fixture sample.');
        }
      },
    ),
  ],
};
