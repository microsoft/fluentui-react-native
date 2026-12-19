---
id: index
kind: index
owner_paths:
  - references/agents
---

# Agent references

Shared, tool-neutral knowledge for agents working in this repository. The root [AGENTS.md](../../AGENTS.md) and scoped
`AGENTS.md` files route here. Repository workflows and generated discovery adapters
live in [`.github/skills`](../../.github/skills); public sources and portable shared
knowledge live in [the skills package](../../packages/agentic/skills/README.md). Read only the
documents a task needs; links are navigation, not instructions to load everything they reach.

## Taxonomy

| Area                                                                              | Contents                                                                    |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| [`repository/`](repository)                                                       | Architecture, commands and validation, TypeScript, permissions, and release |
| [`components/`](components)                                                       | Classification, v0 and v1 recipes, and legacy test apps                     |
| [`focus/`](../../packages/agentic/skills/references/shared/focus)                 | Desktop focus behavior across component generations                         |
| [`accessibility/`](../../packages/agentic/skills/references/shared/accessibility) | Version-bound accessibility action evidence                                 |
| [`portable/`](../../packages/agentic/skills/references/shared/portable)           | Consumer context and shared public workflow guidance                        |
| [`native/`](native)                                                               | Native components, modules, and platform guidance                           |
| [`evals/`](evals/README.md)                                                       | Portable evaluation case fixtures; not instructions                         |

## Document index

| ID                                        | Document                                                                                                                              | Read when                                                                       |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `repository.architecture`                 | [Architecture](repository/architecture.md)                                                                                            | Orienting in the monorepo or choosing where code belongs                        |
| `repository.development`                  | [Commands and validation](repository/development.md)                                                                                  | Building, testing, linting, validating, or adding a package                     |
| `repository.evidence`                     | [Evidence collection](repository/evidence.md)                                                                                         | Prepare, filter, page or compare packets                                        |
| `repository.evidence-desktop`             | [Desktop evidence](repository/evidence-desktop.md)                                                                                    | Interpret callback results, delivered input or exclusions                       |
| `repository.evidence-inventory`           | [Inventory evidence](repository/evidence-inventory.md)                                                                                | Interpret source, contract or screenshot inventory                              |
| `repository.typescript`                   | [TypeScript](repository/typescript.md)                                                                                                | Changing compiler settings, platform types, or the JSX runtime                  |
| `repository.permissions`                  | [Agent permissions](repository/permissions.md)                                                                                        | Using `gh api`, Pod, process, loopback, or capture operations; changing policy  |
| `repository.release`                      | [Changesets and release](repository/release.md)                                                                                       | Changing a published package or release tooling                                 |
| `repository.dependency-security`          | [Dependency security procedures](repository/dependency-security.md)                                                                   | Remediating dependency advisories with the `fix-security-issues` skill          |
| `repository.yarn-patch-report`            | [Yarn patch report](repository/yarn-patch-report.md)                                                                                  | Adding, rebasing, or retiring a local patch, or upgrading a patched dependency  |
| `repository.code-scanning`                | [Code scanning](repository/code-scanning.md)                                                                                          | Writing regular expressions or generated code; fixing CodeQL alerts             |
| `repository.package-guidance`             | [Package-owned guidance standard](repository/package-guidance.md)                                                                     | Adding package instructions, references, skills, or documentation               |
| `components.classification`               | [Classification and routing](components/classification.md)                                                                            | Starting any component task                                                     |
| `components.v0`                           | [v0 maintenance](components/v0.md)                                                                                                    | Changing or reviewing `foundation-compose` components                           |
| `components.v1`                           | [v1 maintenance](components/v1.md)                                                                                                    | Changing or reviewing `compose` or `compressible` components                    |
| `components.legacy-test-apps`             | [FluentTester and E2E](components/legacy-test-apps.md)                                                                                | Changing v0 or v1 test pages or E2E specs                                       |
| `focus.common`                            | [Common focus authoring](../../packages/agentic/skills/references/shared/focus/common.md)                                             | Any focusable component, collection, popup, focus hook, or native focus adapter |
| `focus.windows-win32`                     | [Windows and Win32 focus](../../packages/agentic/skills/references/shared/focus/windows-win32.md)                                     | Focus work on React Native Windows or Win32                                     |
| `focus.macos`                             | [macOS focus](../../packages/agentic/skills/references/shared/focus/macos.md)                                                         | Focus work on macOS                                                             |
| `focus.platform-evidence`                 | [Desktop focus platform evidence](../../packages/agentic/skills/references/shared/focus/platform-evidence.md)                         | Checking or updating a version-bound focus observation (`C-FOCUS-*`)            |
| `accessibility.action-transport-evidence` | [Accessibility action transport evidence](../../packages/agentic/skills/references/shared/accessibility/action-transport-evidence.md) | Checking or updating toggle/select transport observations (`C-A11Y-*`)          |
| `portable.context`                        | [Portable consumer context](../../packages/agentic/skills/references/shared/portable/context.md)                                      | Using a public FURN workflow or resolving installed package references          |
| `skills.live-inspection`                  | [Live desktop inspection](../../packages/agentic/skills/references/shared/portable/live-inspection.md)                                | Inspecting a live desktop story with the native driver or MCP                   |
| `portable.accessibility`                  | [Portable accessibility guidance](../../packages/agentic/skills/references/shared/portable/accessibility.md)                          | Authoring component semantics or qualifying native accessibility actions        |
| `native.components-and-modules`           | [Native components and modules](native/components-and-modules.md)                                                                     | Any native component, module, service, or native-backed wrapper                 |
| `native.apple-office`                     | [Apple native authoring and Office integration](native/apple-office.md)                                                               | Any iOS or macOS Swift, Objective-C, header, podspec, or bridge-manager change  |
| `native.windows-fabric`                   | [Windows Fabric native components](native/windows-fabric.md)                                                                          | React Native Windows Fabric views, codegen, registration, or UIA                |

## Placement and extension

- Put guidance here when more than one skill, reviewer, scoped `AGENTS.md`, or evaluation uses it, or when it is general
  repository-only knowledge. Public shared knowledge is authored inside the
  skills package; repository workflows link to it. Keep workflow-only guidance
  with that workflow.
- Keep product contracts (`SPEC.md`, `spec/`, `CONTRACT.md`), protocols, token maps, and package documentation with
  their packages, and link to them. Packages listed in the
  [guided package registry](repository/package-guidance-packages.json) own their guidance in their `AGENTS.md` and
  `references/`; for example, design tokens and theming live in the
  [design package references](../../packages/agentic/design/references/README.md), and agentic component recipes and
  contract source adapters live in the [components package references](../../packages/agentic/components/references/README.md).
- Follow the [package-owned guidance standard](repository/package-guidance.md) when adding or extending a governed
  package's agent entry point, user README, package references, or skill routing.
- Place a new document in the narrowest existing area. Create a new area only for a distinct domain, and add it to the
  taxonomy table. Add every new document to the document index with a concrete "Read when" condition.
- When moving a document, keep its `id` and update every inbound link in the same change. Leave a
  `compatibility-reference` at the old path only when known external links depend on it, and link it directly to the
  new location.

## Frontmatter standard

Every Markdown file in this directory, and every Markdown file under a skill's `references/` directory, starts with
exactly these keys in this order:

```yaml
---
id: components.v1
kind: instruction-reference
owner_paths:
  - packages/framework/framework
---
```

- `id`: lowercase, dot-separated segments of letters, digits, and hyphens. IDs are unique and permanent, including
  across moves.
- `kind`: `index` for directory indexes, `instruction-reference` for guidance agents follow, `evidence-reference` for
  version-bound observations, or `compatibility-reference` for a redirect left at a retired path.
- `owner_paths`: one or more existing repository paths whose maintainers own the technical content.

Do not add other keys. Load conditions belong in this index and in routers, not in frontmatter.

## Rule and claim IDs

- `R-<AREA>-<NNN>` identifies a consequential, testable obligation, such as `R-V1-003`. Define it once, in an
  instruction file, as a list item that begins with the bold ID and a colon. Elsewhere, cite the ID.
- `C-<AREA>-<NNN>` identifies a version-bound observation. Its definition states the source, inspected version or
  revision, and date.
- Assign IDs only where an implementation, review, or evaluation needs to cite the obligation. Never renumber or reuse
  an ID; retire it by removing its definition and every citation.
- These IDs cannot collide with component requirement IDs such as `BTN-006`, which belong to component contracts.

## Routing conventions

- State a prerequisite explicitly: "Read [common focus authoring](../../packages/agentic/skills/references/shared/focus/common.md) first", a sentence such as "Focus
  work starts with" followed by the linked document, or a `Read first` section. Prerequisites must not form cycles, and
  a chain may be at most three reads deep.
- Compatibility references are terminal. Link to the replacement document, never to a compatibility path.
- Routing tables, meaning tables with a `Skill` or `Workflow` column, route each task to exactly one skill. A task
  routed in more than one table must route to the same skill everywhere. Overlays belong in the workflow, not the
  routing table.
- Route every project skill from the root `AGENTS.md` routing table.

## Validation

`yarn check-agent-instructions` validates frontmatter, links and fragments in instruction files, inbound fragments to
instruction files, skill metadata, rule definitions and citations, this index, the routing conventions above, and the
evaluation fixtures. It also runs in `yarn lage buildci`.
