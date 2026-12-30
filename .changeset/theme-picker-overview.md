---
'@fluentui-react-native/components': minor
'@fluentui-react-native/storybook-desktop-runtime': patch
---

Expose the desktop theme picker and selection hook from `@fluentui-react-native/components/test`. Storybook uses
the shared picker and adds a Theme Overview for comparing component colors on the canvas and inside a Card.
Keep TagPicker triggers within narrow fields and prevent macOS Select and SpinButton controls from overlapping when rows wrap.
The runtime now requires the components package's `react-native-svg` peer.
