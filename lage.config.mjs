import path from 'node:path';

/** @type {import('lage').ConfigOptions} */
const config = {
  npmClient: 'yarn',
  pipeline: {
    // ── Per-package tasks ──────────────────────────────────────────────────
    bundle: {
      inputs: ['**/*', '!node_modules/**/*', '!dist/**/*', '!lib/**/*', '!lib-commonjs/**/*'],
      outputs: ['dist/**/*'],
    },
    clean: {
      cache: false,
    },
    // The root script already cleans TypeScript output before invoking Lage.
    '@fluentui-react-native/root#clean': {
      type: 'noop',
      cache: false,
    },
    'check:spec-contracts': {
      cache: false,
    },
    lint: {
      inputs: ['*', 'src/**/*'],
      outputs: [],
    },
    '@fluentui-react-native/skills#lint': {
      dependsOn: ['@fluentui-react-native/root#root-prebuild'],
      cache: false,
    },
    test: {
      // The unified build is a single root target, not a per-package `build`.
      // A bare 'build' would resolve to <thisPackage>#build,
      // which doesn't exist, so lage silently drops the edge. Point at the
      // specific root target with the packageName#task syntax so every
      // package's tests wait for the whole-repo build to finish.
      dependsOn: ['@fluentui-react-native/root#root-build', 'check:spec-contracts'],
      inputs: [],
      outputs: [],
    },

    // ── Root-only tasks (scripts exist only in the root package.json) ──────
    // These run once for the whole repo. Sub-packages do not have these scripts,
    // so lage naturally scopes them to the root workspace.
    build: {
      // tsc project level build has its own caching
      cache: false,
    },
    'check-agent-instructions': {
      cache: false,
    },
    'check-package-contents': {
      dependsOn: ['@fluentui-react-native/root#root-build'],
      cache: false,
    },
    'check-publishing': {
      cache: false,
    },
    'format:check': {
      cache: false,
    },
    'lint-lockfile': {
      cache: false,
    },
    'lint-repo': {
      cache: false,
    },
    prebuild: {
      /**
       * Prebuild is a pre-build step that can either modify the source code or generate additional files in the project.
       */
      dependsOn: ['^prebuild'],
      cache: false,
    },
    'root-prebuild': {
      cache: false,
    },
    'root-build': {
      dependsOn: ['@fluentui-react-native/root#root-prebuild'],
      cache: false,
    },

    // ── Pipeline aliases ───────────────────────────────────────────────────
    'repo-checks': ['lint-repo', 'check-publishing', 'check-agent-instructions'],
    buildci: [
      'lint-repo',
      'check-publishing',
      'check-agent-instructions',
      'check-package-contents',
      '@fluentui-react-native/root#root-build',
      'test',
      'lint',
    ],

    // ── Worker tasks ───────────────────────────────────────────────────────
    'test-links': {
      // Runs markdown-link-check once per package directory; lage parallelizes
      // across packages. The worker stops at nested package boundaries so the
      // root target does not recurse into workspace directories.
      type: 'worker',
      options: {
        worker: 'scripts/src/worker/test-links.mts',
      },
      cache: false,
    },
    pack: {
      dependsOn: ['@fluentui-react-native/root#build', '^pack'],
      type: 'worker',
      options: {
        worker: 'scripts/src/worker/pack.mts',
        outputDir: path.join(process.env.BUILD_STAGINGDIRECTORY || import.meta.dirname, '_packed'),
      },
      cache: false,
    },
  },
};

export default config;
