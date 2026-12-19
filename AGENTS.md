# AGENTS.md

Guidance for coding agents working in the FluentUI React Native monorepo, which implements Microsoft's Fluent Design
System for iOS, Android, macOS, Windows, and Win32. This file is always loaded. It holds repository safeguards and
routes each task to the workflow and references it needs; load only what the task requires.

## How guidance is organized

- **`AGENTS.md` files** hold safeguards and local invariants. Copilot CLI loads applicable files from the repository,
  working directory, ancestors, and directories in the path of files being worked on. Read the scoped entries below
  when a task touches them.
- **Skills:** [`.github/skills`](.github/skills) holds repository workflows and generated discovery adapters.
  Public workflow sources live in [the skills package](packages/agentic/skills/AGENTS.md).
- **[Shared references](references/agents/README.md)** in `references/agents/` hold reusable recipes and repository
  knowledge, indexed by task.
- **Product contracts** (`SPEC.md`, `spec/`, `CONTRACT.md`), protocols, and package documentation stay with their
  packages and govern component behavior.

## Safeguards

These apply to every task.

- **Permissions:** [the repository hook](.github/hooks/agent-permissions.json) approves specific operations; it is not a
  sandbox, and other operations use normal permission handling (R-PERM-001). Do not amend commits, discard other
  people's changes, or rewrite history without explicit authorization (R-PERM-002). Never print authentication tokens
  or commit personal permission files, account names, or credentials (R-PERM-003). Unrestricted screen capture,
  `osascript`, debugger attachment, crash-report access, certificate-trust changes, and TCC resets need separate
  authorization (R-PERM-007). Read the [permissions reference](references/agents/repository/permissions.md) before
  using `gh api`, Pod, process, loopback `curl`, or capture operations, or changing the policy.
- **Validation:** run the owning workspace's declared scripts (R-VALID-001). Report each check as passed, failed,
  skipped, not run, or unsupported; JavaScript tests and bundles are not native qualification (R-VALID-002). Iterate
  with focused tests, such as `yarn test <name>` in the package, and finish code or configuration changes with one
  `yarn clean-lage-cache` and then `yarn lage buildci` (R-VALID-003, R-VALID-004).
- **Code:** no barrel exports (R-REPO-001); keep React Native fork imports in platform files (R-REPO-002); add a
  changeset for published packages (R-REPO-003); never copy private source bodies into this public repository
  (R-REPO-004). Keep regular expressions linear-time and never splice values into code that runs, tests included
  (R-SCAN-001, R-SCAN-002; see [code scanning](references/agents/repository/code-scanning.md)).
- **Yarn patches:** check and update the [Yarn patch report](references/agents/repository/yarn-patch-report.md)
  when changing a local patch or upgrading a patched dependency (R-REPO-005).
- **Component generations:** v0 and v1 are maintenance-only; new components use the agentic workflow (R-V0-001,
  R-V1-001). Classify code by imports and structure, not by path (R-CLASSIFY-001).
- **Native boundary:** before changing Swift, Objective-C, C++, headers, podspecs, Windows projects, codegen specs,
  native registration, or a native-backed platform wrapper, use the
  [native component skill](.github/skills/implement-native-component/SKILL.md), directly or as an overlay. iOS and
  macOS changes must keep both CocoaPods-module and Office bridging-header builds working; follow the
  [Apple and Office rules](references/agents/native/apple-office.md).

## Route the task

Classify the change with the [classification guide](references/agents/components/classification.md), then use:

| Task                                                                                | Skill                                                                                                          |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Choose FURN packages, public entry points, or integration boundaries                | [furn-choose-packages](packages/agentic/skills/skills/furn-choose-packages/SKILL.md)                           |
| New component, or change or plan a change to an agentic component or primitive      | [furn-component-authoring](packages/agentic/skills/skills/furn-component-authoring/SKILL.md)                   |
| Agentic contract-only or contract-feasibility work                                  | [furn-component-contract-authoring](packages/agentic/skills/skills/furn-component-contract-authoring/SKILL.md) |
| Fix or maintain an existing v0 or v1 component (not native-core `/legacy`)          | [maintain-v0-v1-component](.github/skills/maintain-v0-v1-component/SKILL.md)                                   |
| Review a component change of any generation                                         | [review-component](.github/skills/review-component/SKILL.md)                                                   |
| Assess the ship readiness of a public component or primitive                        | [furn-assess-component](packages/agentic/skills/skills/furn-assess-component/SKILL.md)                         |
| Native component, TurboModule, service, codegen, or a native-core `/legacy` wrapper | [implement-native-component](.github/skills/implement-native-component/SKILL.md)                               |
| Cross-component agentic extraction or dependency direction                          | [agentic-component-optimization](.github/skills/agentic-component-optimization/SKILL.md)                       |
| Desktop test configuration, execution, reporting, helpers, or CI                    | [furn-desktop-testing](packages/agentic/skills/skills/furn-desktop-testing/SKILL.md)                           |
| Change or review the desktop testing package source                                 | [maintain-desktop-testing](.github/skills/maintain-desktop-testing/SKILL.md)                                   |
| Storybook app catalog, Metro, CocoaPods, or native builds                           | [agentic-storybook-development](.github/skills/agentic-storybook-development/SKILL.md)                         |
| Dependency vulnerability remediation                                                | [fix-security-issues](.github/skills/fix-security-issues/SKILL.md)                                             |

For [read-only evidence queries](references/agents/repository/evidence.md), use `yarn evidence --detail agent`.
Reserve `evidence-collector` for discovery across sources, not mechanical lookups or approval decisions.

Other repository work starts from the [reference index](references/agents/README.md): architecture, commands and
validation, TypeScript, release, focus, and native guidance. Design tokens and theming start from the
[design package](packages/agentic/design/AGENTS.md).
For package-owned knowledge, follow the
[package guidance standard](references/agents/repository/package-guidance.md).

## Scoped instructions

| Path                                                                                               | Scope                                                |
| -------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [packages/agentic/components](packages/agentic/components/AGENTS.md)                               | Agentic components, primitives, and contracts        |
| [packages/agentic/design](packages/agentic/design/AGENTS.md)                                       | Tokens, theming, styling, and color utilities        |
| [packages/agentic/desktop-driver](packages/agentic/desktop-driver/AGENTS.md)                       | Desktop WebDriver driver                             |
| [packages/shims/desktop-driver-mcp](packages/shims/desktop-driver-mcp/AGENTS.md)                   | Deprecated driver-only MCP compatibility shim        |
| [packages/agentic/desktop-mcp](packages/agentic/desktop-mcp/AGENTS.md)                             | Desktop MCP adapter and workload tool                |
| [packages/agentic/desktop-test](packages/agentic/desktop-test/AGENTS.md)                           | Application-neutral desktop test harness             |
| [packages/agentic/native-core](packages/agentic/native-core/AGENTS.md)                             | Native components and modules                        |
| [packages/agentic/skills](packages/agentic/skills/AGENTS.md)                                       | Portable workflows and shared knowledge distribution |
| [packages/agentic/storybook-desktop](packages/agentic/storybook-desktop/AGENTS.md)                 | Storybook desktop integration                        |
| [packages/agentic/storybook-desktop-runtime](packages/agentic/storybook-desktop-runtime/AGENTS.md) | On-device Storybook runtime                          |
| [packages/framework-base](packages/framework-base/AGENTS.md)                                       | Component patterns, hooks, and accessibility helpers |
| [packages/framework/framework](packages/framework/framework/AGENTS.md)                             | v1 framework package                                 |
| [packages/deprecated/foundation-compose](packages/deprecated/foundation-compose/AGENTS.md)         | v0 framework package                                 |
| [apps/storybook](apps/storybook/AGENTS.md)                                                         | Storybook app, native workflows, and diagnostics     |

## Quick facts

- Yarn 4 in pnpm mode; TypeScript 7.0.2 compiled as one `tsc -b` project-references graph; Lage task orchestration.
  New packages must be added to the root `tsconfig.json` `references`.
- `yarn build` builds the repository; `yarn lage test` and `yarn lage lint` test and lint packages, and `yarn test <name>`
  in a package runs only the matching test files; `yarn format` formats.
  `yarn lage buildci` runs the CI aggregate, including `yarn check-agent-instructions`. `yarn clean-lage-cache` clears
  the Lage cache before final validation.
- Details: [commands and validation](references/agents/repository/development.md),
  [architecture](references/agents/repository/architecture.md), [TypeScript](references/agents/repository/typescript.md),
  and [release](references/agents/repository/release.md).
