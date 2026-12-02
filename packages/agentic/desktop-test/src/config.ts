import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

import type { DesktopEndpoint, DesktopRenderer, NativeDesktopApplicationDescriptor } from '@fluentui-react-native/desktop-driver';
// The leaf subpath, not `/authoring`: a config file is also loaded from source through the CommonJS prebuild fallback,
// which cannot resolve the `.js` specifiers inside the authoring index.
import { resolveDesktopScopeDomains, resolveDesktopScopeValues } from '@fluentui-react-native/desktop-driver/authoring/input';
import type { DesktopScopeDomains, DesktopScopeValues } from '@fluentui-react-native/desktop-driver/authoring/input';
import { resolveDesktopScreenReader } from '@fluentui-react-native/desktop-driver/authoring/screen-reader';
import type { DesktopScreenReaderOptions } from '@fluentui-react-native/desktop-driver/authoring/screen-reader';
import type { DesktopInputLane } from '@fluentui-react-native/desktop-driver/authoring';
import type { DesktopReporterMode } from '@fluentui-react-native/desktop-driver/cli/reporter';
import type { DesktopIntegration } from './integration.ts';
import { captureDesktopApplicationIdentity } from './applicationOwnership.ts';

export type DesktopCommand = {
  command: string;
  args?: readonly string[];
  cwd?: string;
  env?: Readonly<Record<string, string>>;
};

export type DesktopReadiness = { kind: 'native'; testId?: string; timeoutMs?: number };
export type DesktopStage = 'prep' | 'bundle' | 'build' | 'run';
export type DesktopHostConfig = {
  kind: 'installed' | 'react-native-test-app' | 'rex';
  application?: NativeDesktopApplicationDescriptor;
  ownership?: 'session' | 'supervisor' | 'external';
  renderer?: DesktopRenderer;
  appConfigPath?: string;
  component?: string;
  windowTitle?: string;
  bundleRoot?: string;
};

export type DesktopTargetConfig = {
  endpoint?: DesktopEndpoint;
  host: DesktopHostConfig;
  readiness?: DesktopReadiness;
  commands?: Partial<Record<DesktopStage, DesktopCommand | readonly DesktopCommand[] | false>>;
  services?: readonly { id: string; command: DesktopCommand; readyUrl?: string; dependsOn?: readonly string[] }[];
  launchTimeoutMs?: number;
  nativeDriver?: { cacheRoot?: string; helperPath?: string; installRoot?: string };
  screenReader?: DesktopScreenReaderOptions;
  /**
   * The value this target holds for each custom `testScopes` key a test may scope on, such as a product flavor.
   * `rn.renderer` is not set here; it comes from `host.renderer`.
   */
  testScope?: Readonly<Record<string, string>>;
};

export type DesktopTargetReference = { use: { config: string; target: string } };
export type DesktopSpecs = readonly (string | readonly string[])[];
export type DesktopSuiteAgent = { lanes: readonly DesktopInputLane[] };
export type DesktopWdioSuite = {
  kind: 'wdio';
  framework: 'jasmine' | 'mocha' | 'cucumber';
  specs: DesktopSpecs | Partial<Record<DesktopEndpoint, DesktopSpecs>>;
  hooks?: string;
  readiness?: DesktopReadiness;
  maxInstances?: 1;
  specFileRetries?: number;
  bail?: number;
  timeoutMs?: number;
  /** Bounds the whole WDIO launcher run; by default it scales with timeoutMs, spec groups and retries. */
  suiteTimeoutMs?: number;
  optional?: boolean;
  /** Explicitly exposes this suite to the supervisor's bounded workload catalog. */
  agent?: DesktopSuiteAgent;
};

export type DesktopReportingConfig = {
  artifactsRoot?: string;
  console?: 'auto' | 'plain' | 'github-actions';
  reporter?: DesktopReporterMode;
  junit?: boolean;
  summary?: 'auto' | false;
  events?: 'milestones' | 'progress' | 'all';
};

export type DesktopConfig = {
  schemaVersion: 1;
  projectRoot?: string | URL;
  targets: Readonly<Record<string, DesktopTargetConfig | DesktopTargetReference>>;
  suites?: Readonly<Record<string, DesktopWdioSuite | { kind: 'csf-wdio'; agent?: DesktopSuiteAgent }>>;
  integration?: DesktopIntegration;
  reporting?: DesktopReportingConfig;
  /**
   * Custom scope domains: each key lists the values a test may scope on, and every target sets its own in `testScope`.
   * The `rn.*` keys belong to the framework, so a consumer that is not React Native simply declares its own.
   */
  testScopes?: Readonly<Record<string, readonly [string, ...string[]]>>;
};

export type ResolvedDesktopTarget = DesktopTargetConfig & {
  endpoint: DesktopEndpoint;
  id: string;
  registrationId: string;
  instanceId: string;
  projectRoot: string;
  configPath: string;
};

export type ResolvedDesktopConfig = {
  config: DesktopConfig;
  configPath: string;
  projectRoot: string;
  targets: Readonly<Record<string, ResolvedDesktopTarget>>;
  reporting: DesktopReportingConfig & { artifactsRoot: string };
  /** The built-in scope domains plus this config's own. */
  testScopes: DesktopScopeDomains;
};

const configNames = ['desktop.config.mts', 'desktop.config.ts', 'desktop.config.mjs', 'desktop.config.js', 'desktop.config.cjs'];
const endpoints = ['macos', 'windows', 'win32'] as const;
const stages = ['prep', 'bundle', 'build', 'run'] as const;

function validateSuiteAgent(value: unknown, id: string): void {
  const agent = object(value, `${id}.agent`);
  keys(agent, ['lanes'], `${id}.agent`);
  if (
    !/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(id) ||
    !Array.isArray(agent.lanes) ||
    agent.lanes.length < 1 ||
    agent.lanes.length > 2 ||
    agent.lanes.some((lane) => lane !== 'accessible' && lane !== 'physical') ||
    new Set(agent.lanes).size !== agent.lanes.length
  ) {
    throw new TypeError(`${id}: agent workloads require a bounded suite ID and unique accessible or physical lanes.`);
  }
}

/** A structural, source-loadable entry point; config generation does not require a repository build. */
export function defineDesktopConfig<T extends DesktopConfig>(config: T): T {
  validateDesktopConfig(config);
  return config;
}

function registeredTargetId(configPath: string, targetName: string, endpoint: DesktopEndpoint): string {
  return `${endpoint}-${createHash('sha256').update(`${configPath}\0${targetName}`).digest('hex').slice(0, 16)}`;
}

export function validateDesktopConfig(value: unknown): asserts value is DesktopConfig {
  const config = object(value, 'desktop config');
  keys(config, ['schemaVersion', 'projectRoot', 'targets', 'suites', 'integration', 'reporting', 'testScopes'], 'desktop config');
  if (config.schemaVersion !== 1) throw new TypeError('Desktop config schemaVersion must be 1.');
  if (config.projectRoot !== undefined && !(config.projectRoot instanceof URL)) text(config.projectRoot, 'projectRoot');
  const scopeDomains = resolveDesktopScopeDomains(config.testScopes);
  const targets = object(config.targets, 'targets');
  if (Object.keys(targets).length === 0) throw new TypeError('Desktop config must declare at least one target.');
  for (const [id, entry] of Object.entries(targets)) {
    text(id, 'target id');
    const target = object(entry, `target ${id}`);
    if ('use' in target) {
      keys(target, ['use'], `referenced target ${id} (overrides are ambiguous)`);
      const reference = object(target.use, `${id}.use`);
      keys(reference, ['config', 'target'], `${id}.use`);
      text(reference.config, `${id}.use.config`);
      text(reference.target, `${id}.use.target`);
      continue;
    }
    keys(
      target,
      ['endpoint', 'host', 'readiness', 'commands', 'services', 'launchTimeoutMs', 'nativeDriver', 'screenReader', 'testScope'],
      `target ${id}`,
    );
    const endpoint = target.endpoint ?? id;
    oneOf(endpoint, endpoints, `${id}.endpoint`);
    if (target.screenReader !== undefined) resolveDesktopScreenReader(target.screenReader, endpoint as DesktopEndpoint);
    if (target.testScope !== undefined) validateTestScope(target.testScope, scopeDomains, id);
    const host = object(target.host, `${id}.host`);
    keys(host, ['kind', 'application', 'ownership', 'renderer', 'appConfigPath', 'component', 'windowTitle', 'bundleRoot'], `${id}.host`);
    oneOf(host.kind, ['installed', 'react-native-test-app', 'rex'], `${id}.host.kind`);
    optionalEnum(host.ownership, ['session', 'supervisor', 'external'], `${id}.host.ownership`);
    optionalEnum(host.renderer, ['fabric', 'paper'], `${id}.host.renderer`);
    for (const field of ['appConfigPath', 'component', 'windowTitle', 'bundleRoot']) {
      if (host[field] !== undefined) text(host[field], `${id}.host.${field}`);
    }
    if (host.kind === 'rex' && (target.endpoint ?? id) !== 'win32') throw new TypeError('REX requires the win32 endpoint.');
    if (host.kind === 'react-native-test-app' && (target.endpoint ?? id) === 'win32') {
      throw new TypeError('Win32 uses REX, not react-native-test-app.');
    }
    if (host.application !== undefined) {
      validateApplication(host.application, `${id}.host.application`, (target.endpoint ?? id) as DesktopEndpoint);
    }
    if (host.kind === 'installed' && host.application === undefined)
      throw new TypeError(`${id}: installed hosts require application identity.`);
    if (target.readiness !== undefined) validateReadiness(target.readiness);
    positive(target.launchTimeoutMs, `${id}.launchTimeoutMs`);
    if (target.nativeDriver !== undefined) {
      const driver = object(target.nativeDriver, `${id}.nativeDriver`);
      keys(driver, ['cacheRoot', 'helperPath', 'installRoot'], `${id}.nativeDriver`);
      for (const [field, setting] of Object.entries(driver)) text(setting, `${id}.nativeDriver.${field}`);
    }
    if (target.commands !== undefined) {
      const commands = object(target.commands, `${id}.commands`);
      keys(commands, stages, `${id}.commands`);
      for (const command of Object.values(commands)) {
        if (command !== false) for (const item of Array.isArray(command) ? command : [command]) validateCommand(item);
      }
    }
    if (target.services !== undefined) {
      if (!Array.isArray(target.services)) throw new TypeError(`${id}.services must be an array.`);
      const ids = new Set<string>();
      for (const entry of target.services) {
        const service = object(entry, `${id}.service`);
        keys(service, ['id', 'command', 'readyUrl', 'dependsOn'], `${id}.service`);
        text(service.id, 'service id');
        if (ids.has(service.id)) throw new TypeError(`Duplicate service ${service.id}.`);
        ids.add(service.id);
        validateCommand(service.command);
        if (service.readyUrl !== undefined) {
          text(service.readyUrl, 'readyUrl');
          const url = new URL(service.readyUrl);
          if (!['http:', 'https:'].includes(url.protocol) || !['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)) {
            throw new TypeError('Service readiness URLs must be loopback HTTP URLs.');
          }
        }
        if (
          service.dependsOn !== undefined &&
          (!Array.isArray(service.dependsOn) || !service.dependsOn.every((dependency) => typeof dependency === 'string'))
        ) {
          throw new TypeError(`${id}.service ${service.id} dependencies must be an array of IDs.`);
        }
      }
      const services = new Map(
        (target.services as { id: string; readyUrl?: string; dependsOn?: readonly string[] }[]).map((service) => [service.id, service]),
      );
      for (const service of services.values()) {
        const dependencies = service.dependsOn ?? [];
        if (new Set(dependencies).size !== dependencies.length) {
          throw new TypeError(`${id}.service ${service.id} has duplicate dependencies.`);
        }
        for (const dependency of dependencies) {
          const required = services.get(dependency);
          if (!required) throw new TypeError(`${id}.service ${service.id} has unknown dependency "${dependency}".`);
          if (dependency === service.id) throw new TypeError(`${id}.service ${service.id} cannot depend on itself.`);
          if (!required.readyUrl) throw new TypeError(`${id}.service ${service.id} depends on "${dependency}" without a readiness URL.`);
        }
      }
      const visiting = new Set<string>();
      const visited = new Set<string>();
      const visit = (serviceId: string, ancestry: readonly string[]) => {
        if (visited.has(serviceId)) return;
        if (visiting.has(serviceId)) throw new TypeError(`${id}.service dependency cycle: ${[...ancestry, serviceId].join(' -> ')}.`);
        visiting.add(serviceId);
        for (const dependency of services.get(serviceId)?.dependsOn ?? []) visit(dependency, [...ancestry, serviceId]);
        visiting.delete(serviceId);
        visited.add(serviceId);
      };
      for (const serviceId of services.keys()) visit(serviceId, []);
    }
  }
  if (config.suites !== undefined) {
    for (const [id, entry] of Object.entries(object(config.suites, 'suites'))) {
      const suite = object(entry, `suite ${id}`);
      oneOf(suite.kind, ['wdio', 'csf-wdio'], `${id}.kind`);
      if (suite.agent !== undefined) validateSuiteAgent(suite.agent, id);
      if (suite.kind === 'csf-wdio') {
        keys(suite, ['kind', 'agent'], `suite ${id}`);
        if (!config.integration) throw new TypeError('CSF suites require an explicitly imported integration.');
        continue;
      }
      keys(
        suite,
        [
          'kind',
          'framework',
          'specs',
          'hooks',
          'readiness',
          'maxInstances',
          'specFileRetries',
          'bail',
          'timeoutMs',
          'suiteTimeoutMs',
          'optional',
          'agent',
        ],
        `suite ${id}`,
      );
      oneOf(suite.framework, ['jasmine', 'mocha', 'cucumber'], `${id}.framework`);
      if (suite.agent !== undefined && suite.framework !== 'jasmine') {
        throw new TypeError(`${id}: agent workload lanes require the jasmine framework.`);
      }
      if (Array.isArray(suite.specs)) validateSpecs(suite.specs);
      else {
        const specs = object(suite.specs, `${id}.specs`);
        keys(specs, endpoints, `${id}.specs`);
        for (const selection of Object.values(specs)) validateSpecs(selection);
      }
      if (suite.maxInstances !== undefined && suite.maxInstances !== 1) throw new TypeError('Desktop suites require maxInstances: 1.');
      for (const field of ['specFileRetries', 'bail']) positive(suite[field], `${id}.${field}`, true);
      positive(suite.timeoutMs, `${id}.timeoutMs`);
      positive(suite.suiteTimeoutMs, `${id}.suiteTimeoutMs`);
      if (suite.hooks !== undefined) text(suite.hooks, `${id}.hooks`);
      if (suite.readiness !== undefined) validateReadiness(suite.readiness);
      if (suite.optional !== undefined && typeof suite.optional !== 'boolean') throw new TypeError(`${id}.optional must be boolean.`);
    }
  }
  if (config.reporting !== undefined) {
    const reporting = object(config.reporting, 'reporting');
    keys(reporting, ['artifactsRoot', 'console', 'reporter', 'junit', 'summary', 'events'], 'reporting');
    if (reporting.artifactsRoot !== undefined) text(reporting.artifactsRoot, 'reporting.artifactsRoot');
    optionalEnum(reporting.console, ['auto', 'plain', 'github-actions'], 'reporting.console');
    optionalEnum(reporting.reporter, ['auto', 'plain', 'github-actions', 'json', 'ndjson'], 'reporting.reporter');
    optionalEnum(reporting.events, ['milestones', 'progress', 'all'], 'reporting.events');
    if (reporting.junit !== undefined && typeof reporting.junit !== 'boolean') throw new TypeError('reporting.junit must be boolean.');
    if (reporting.summary !== undefined && reporting.summary !== false && reporting.summary !== 'auto') {
      throw new TypeError('reporting.summary must be auto or false.');
    }
  }
  if (config.integration !== undefined) {
    const integration = object(config.integration, 'integration');
    keys(integration, ['name', 'validate', 'createTarget', 'contribute', 'configure'], 'integration');
    text(integration.name, 'integration.name');
    if (typeof integration.validate !== 'function') throw new TypeError('An integration must expose validate().');
    if (integration.createTarget !== undefined && typeof integration.createTarget !== 'function')
      throw new TypeError('integration.createTarget must be a function.');
    if (integration.configure !== undefined && typeof integration.configure !== 'function')
      throw new TypeError('integration.configure must be a function.');
    if (integration.contribute !== undefined && typeof integration.contribute !== 'function')
      throw new TypeError('integration.contribute must be a function.');
    integration.validate();
  }
}

export async function loadDesktopConfig(configPath?: string, cwd = process.cwd()): Promise<ResolvedDesktopConfig> {
  const filename = configPath
    ? path.resolve(cwd, configPath)
    : configNames.map((name) => path.resolve(cwd, name)).find((candidate) => fs.existsSync(candidate));
  if (!filename) throw new Error(`No ${configNames.join(', ')} found in ${cwd}.`);
  const cache = new Map<string, Promise<{ config: DesktopConfig; root: string; file: string }>>();
  const read = (filename: string) => {
    const file = fs.realpathSync(filename);
    let pending = cache.get(file);
    if (!pending) {
      pending = (async () => {
        const loaded = (await import(pathToFileURL(file).href)) as { default?: unknown; config?: unknown };
        const config = loaded.default ?? loaded.config;
        validateDesktopConfig(config);
        const root = fs.realpathSync(
          config.projectRoot instanceof URL
            ? fileURLToPath(config.projectRoot)
            : path.resolve(path.dirname(file), config.projectRoot ?? '.'),
        );
        return { config, root, file };
      })();
      cache.set(file, pending);
    }
    return pending;
  };
  const entry = await read(filename);
  const testScopes = resolveDesktopScopeDomains(entry.config.testScopes);
  const resolve = async (filename: string, id: string, ancestry: readonly string[]): Promise<ResolvedDesktopTarget> => {
    const { config, root, file } = await read(filename);
    const key = `${file}#${id}`;
    if (ancestry.includes(key)) throw new Error(`Desktop target reference cycle: ${[...ancestry, key].join(' -> ')}`);
    const target = config.targets[id];
    if (!target) throw new Error(`Unknown desktop target "${id}" in ${file}.`);
    if ('use' in target) return resolve(path.resolve(path.dirname(file), target.use.config), target.use.target, [...ancestry, key]);
    // A referenced target was checked against its own config's domains; the config that uses it must declare them too.
    if (target.testScope) resolveDesktopScopeValues(target.testScope, testScopes, `${id}.testScope`);
    const endpoint = target.endpoint ?? (id as DesktopEndpoint);
    const host = {
      ...target.host,
      ...(target.host.appConfigPath ? { appConfigPath: path.resolve(root, target.host.appConfigPath) } : {}),
      ...(target.host.bundleRoot ? { bundleRoot: path.resolve(root, target.host.bundleRoot) } : {}),
      ...(target.host.application
        ? {
            application: {
              ...target.host.application,
              ...resolvePaths(root, target.host.application, ['executablePath', 'leasePath', 'workingDirectory']),
            },
          }
        : {}),
    };
    const instanceId = targetInstanceId(root, endpoint, host.renderer);
    const registrationId = registeredTargetId(file, id, endpoint);
    return Object.freeze({
      ...target,
      endpoint,
      host: Object.freeze(host),
      id: registrationId,
      registrationId,
      instanceId,
      projectRoot: root,
      configPath: file,
      nativeDriver: target.nativeDriver
        ? { ...target.nativeDriver, ...resolvePaths(root, target.nativeDriver, ['cacheRoot', 'helperPath', 'installRoot']) }
        : undefined,
    });
  };
  const targets = Object.fromEntries(
    await Promise.all(
      Object.keys(entry.config.targets).map(async (id) => {
        const target = await resolve(entry.file, id, []);
        const registrationId = registeredTargetId(entry.file, id, target.endpoint);
        const registered = Object.freeze({ ...target, id: registrationId, registrationId });
        return [
          id,
          registered.endpoint === 'macos' && registered.host.kind === 'react-native-test-app'
            ? selectDesktopRenderer(registered, registered.host.renderer ?? 'fabric')
            : registered,
        ];
      }),
    ),
  );
  return {
    config: entry.config,
    configPath: entry.file,
    projectRoot: entry.root,
    targets: Object.freeze(targets),
    reporting: {
      ...entry.config.reporting,
      artifactsRoot: path.resolve(entry.root, entry.config.reporting?.artifactsRoot ?? 'artifacts/desktop'),
    },
    testScopes,
  };
}

/**
 * The values a target holds for the scope domains: its own `testScope` plus the renderer its host runs. A caller that
 * knows the renderer better than the host configuration, such as a Storybook run switched to Paper, passes it.
 */
export function resolveDesktopTestScope(
  domains: DesktopScopeDomains,
  target?: Pick<ResolvedDesktopTarget, 'host' | 'id' | 'testScope'>,
  renderer: DesktopRenderer | undefined = target?.host.renderer,
): DesktopScopeValues {
  return resolveDesktopScopeValues(
    { ...target?.testScope, ...(renderer ? { 'rn.renderer': renderer } : {}) },
    domains,
    target ? `${target.id}.testScope` : 'testScope',
  );
}

export function selectDesktopRenderer(target: ResolvedDesktopTarget, renderer: DesktopRenderer): ResolvedDesktopTarget {
  if (target.endpoint !== 'macos' || target.host.kind !== 'react-native-test-app')
    throw new Error('Renderer switching requires a macOS RN Test App target; regenerate with prep after switching.');
  const instanceId = targetInstanceId(target.projectRoot, target.endpoint, renderer);
  const id = `${target.endpoint}-${createHash('sha256').update(`${target.registrationId}\0${renderer}`).digest('hex').slice(0, 16)}`;
  return Object.freeze({
    ...target,
    host: Object.freeze({ ...target.host, renderer }),
    id,
    instanceId,
  });
}

function targetInstanceId(root: string, endpoint: DesktopEndpoint, renderer?: DesktopRenderer): string {
  return createHash('sha256')
    .update(`${root}\0${endpoint}\0${renderer ?? 'native'}`)
    .digest('hex')
    .slice(0, 16);
}

export function resolveDesktopSpecs(suite: DesktopWdioSuite, endpoint: DesktopEndpoint, root: string): (string | string[])[] {
  const specs: DesktopSpecs | undefined = Array.isArray(suite.specs)
    ? suite.specs
    : (suite.specs as Partial<Record<DesktopEndpoint, DesktopSpecs>>)[endpoint];
  if (!specs?.length) throw new Error(`No specs selected for ${endpoint}.`);
  const resolve = (pattern: string) => {
    const matches = [...fs.globSync(pattern, { cwd: root })].sort().map((file) => path.resolve(root, file));
    if (matches.length === 0) throw new Error(`Unmatched ${endpoint} spec pattern "${pattern}" in ${root}; refusing reduced coverage.`);
    return matches;
  };
  return specs.flatMap<string | string[]>((entry) => (typeof entry === 'string' ? resolve(entry) : [entry.flatMap(resolve)]));
}

function resolvePaths(root: string, settings: object, fields: readonly string[]): Record<string, string> {
  return Object.fromEntries(
    Object.entries(settings)
      .filter(([key, value]) => fields.includes(key) && typeof value === 'string')
      .map(([key, value]) => [key, path.resolve(root, value)]),
  );
}

function validateTestScope(value: unknown, domains: DesktopScopeDomains, id: string): void {
  const scope = object(value, `${id}.testScope`);
  for (const key of Object.keys(scope)) {
    if (key.startsWith('rn.')) throw new TypeError(`${id}.testScope cannot set "${key}"; the rn.* values come from ${id}.host.`);
  }
  resolveDesktopScopeValues(scope, domains, `${id}.testScope`);
}

function validateApplication(value: unknown, context: string, endpoint: DesktopEndpoint): void {
  const application = object(value, context);
  keys(
    application,
    [
      'arguments',
      'aumid',
      'bundleIdentifier',
      'executablePath',
      'leaseNonce',
      'leasePath',
      'processIdentity',
      'windowTitle',
      'workingDirectory',
    ],
    context,
  );
  for (const [field, setting] of Object.entries(application)) {
    if (field === 'arguments') {
      if (!Array.isArray(setting) || !setting.every((item) => typeof item === 'string'))
        throw new TypeError(`${context}.arguments must be strings.`);
    } else if (field === 'processIdentity') {
      const identity = object(setting, `${context}.processIdentity`);
      keys(
        identity,
        endpoint === 'macos'
          ? ['processId', 'processStartedAt']
          : ['processId', 'processStartedAt', 'executablePath', 'interactiveSession', 'aumid'],
        `${context}.processIdentity`,
      );
      captureDesktopApplicationIdentity(
        { ...identity, id: 'configured-external-identity', ownership: 'attached' } as Parameters<
          typeof captureDesktopApplicationIdentity
        >[0],
        endpoint,
      );
    } else text(setting, `${context}.${field}`);
  }
  if (Boolean(application.leasePath) !== Boolean(application.leaseNonce))
    throw new TypeError(`${context}: leasePath and leaseNonce must be paired.`);
  if (application.processIdentity !== undefined && application.leasePath)
    throw new TypeError(`${context}: processIdentity cannot be combined with a legacy lease.`);
}

function validateReadiness(value: unknown): void {
  const readiness = object(value, 'readiness');
  keys(readiness, ['kind', 'testId', 'timeoutMs'], 'readiness');
  oneOf(readiness.kind, ['native'], 'readiness.kind');
  if (readiness.testId !== undefined) text(readiness.testId, 'readiness.testId');
  positive(readiness.timeoutMs, 'readiness.timeoutMs');
}

export function validateCommand(value: unknown): asserts value is DesktopCommand {
  const command = object(value, 'command');
  keys(command, ['command', 'args', 'cwd', 'env'], 'command');
  text(command.command, 'command.command');
  if (command.cwd !== undefined) text(command.cwd, 'command.cwd');
  // A NUL cannot reach a process: spawn rejects it, so it is a configuration error, not a launch failure.
  if (
    command.args !== undefined &&
    (!Array.isArray(command.args) || !command.args.every((arg) => typeof arg === 'string' && !arg.includes('\0')))
  ) {
    throw new TypeError('command.args must be strings without NUL.');
  }
  if (command.env !== undefined)
    for (const [key, value] of Object.entries(object(command.env, 'command.env'))) {
      if (key.includes('\0') || typeof value !== 'string' || value.includes('\0'))
        throw new TypeError(`command.env.${key.replaceAll('\0', '\\0')} must be a string without NUL.`);
    }
}

function validateSpecs(value: unknown): void {
  if (!Array.isArray(value) || value.length === 0)
    throw new TypeError('specs must be a nonempty array (nested arrays preserve worker grouping).');
  for (const entry of value) {
    if (Array.isArray(entry)) {
      if (!entry.length) throw new TypeError('A spec group cannot be empty.');
      for (const pattern of entry) text(pattern, 'spec pattern');
    } else text(entry, 'spec pattern');
  }
}

function object(value: unknown, context: string): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new TypeError(`${context} must be an object.`);
  return value as Record<string, unknown>;
}

function keys(value: Record<string, unknown>, allowed: readonly string[], context: string): void {
  for (const key of Object.keys(value)) if (!allowed.includes(key)) throw new TypeError(`Unknown ${context} field "${key}".`);
}

function text(value: unknown, context: string): asserts value is string {
  if (typeof value !== 'string' || !value.trim() || value.includes('\0'))
    throw new TypeError(`${context} must be a nonempty string without NUL.`);
}

function oneOf(value: unknown, allowed: readonly string[], context: string): void {
  if (typeof value !== 'string' || !allowed.includes(value)) throw new TypeError(`${context} must be one of ${allowed.join(', ')}.`);
}

function optionalEnum(value: unknown, allowed: readonly string[], context: string): void {
  if (value !== undefined) oneOf(value, allowed, context);
}

function positive(value: unknown, context: string, zero = false): void {
  if (
    value !== undefined &&
    (typeof value !== 'number' || !Number.isSafeInteger(value) || value < (zero ? 0 : 1) || value > 2_147_483_647)
  ) {
    throw new TypeError(`${context} must be an integer between ${zero ? 0 : 1} and 2147483647.`);
  }
}
