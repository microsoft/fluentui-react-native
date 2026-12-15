const rn81 = require('./furn-preset.cts')['0.81'];

// The event API uses only RN types. Keep React and its types on the development
// toolchain, not as additional version restrictions on the consumer's renderer.
module.exports = {
  'public-api-floor': { core: { name: 'react-native', version: '>=0.81.0' } },
  '0.81': {
    core: rn81.core,
    react: { ...rn81.react, devOnly: true },
    'react-types': { ...rn81['react-types'], devOnly: true },
  },
};
