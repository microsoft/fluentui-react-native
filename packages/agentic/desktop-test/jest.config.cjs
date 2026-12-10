const config = require('@fluentui-react-native/scripts/jest-config');

module.exports = {
  ...config,
  maxWorkers: config.maxWorkers ?? 1,
  transformIgnorePatterns: ['node_modules[/\\\\](?!.*\\.mjs$)'],
  moduleNameMapper: {
    ...config.moduleNameMapper,
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
};
