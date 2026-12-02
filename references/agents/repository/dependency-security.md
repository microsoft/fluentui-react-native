---
id: repository.dependency-security
kind: instruction-reference
owner_paths:
  - package.json
  - .yarnrc.yml
---

# Dependency security procedures

Detailed procedures for the [fix-security-issues skill](../../../.github/skills/fix-security-issues/SKILL.md). The skill owns the workflow, safeguards (R-SEC-001 and R-SEC-002), completion checklist, and failure behavior.

## Inventory the complete problem

Start with the full recursive audit rather than a partial summary:

```bash
yarn npm audit --all --recursive --json --no-deprecations
```

Cross-check open Dependabot alerts and, when registry audit coverage differs
or the endpoint is unavailable, query the full resolved npm graph against
another advisory source such as OSV. Normalize the output by severity, package,
installed version, advisory, and dependent. For every finding:

1. Read the advisory and identify the first patched version, affected
   functions, exploit preconditions, and whether a patch exists.
2. Run `yarn why <package>` to find every path. A fixed direct path does not
   help if a stale compatible transitive path remains.
3. Search repository source and installed dependent source to determine
   whether the vulnerable capability is used at runtime, only used by tooling,
   or unused.
4. Group duplicate advisories for the same package, but do not omit findings
   because one report calls them low priority.

Treat critical and high findings as required fixes. Address moderate and low
findings whenever a compatible, policy-eligible remediation exists.

## Enforce the package age policy

Before resolving versions, inspect the effective Yarn policy:

```bash
yarn config get npmMinimalAgeGate
yarn config get npmPreapprovedPackages
```

Calculate the exact cutoff from the session time. Verify publication timestamps
for proposed versions and, after lockfile generation, every newly selected npm
version in the lockfile diff.

- Never disable or reduce the age gate to obtain a security fix (R-SEC-001).
- Do not assume `latest` is eligible.
- Check preapproved-package exceptions explicitly; an exception does not prove
  that a newly selected release meets the requested age policy.
- Prefer the newest eligible fixed patch within the existing compatible range,
  not the newest package release overall.

## Choose the least risky complete remediation

Use this order:

1. **Upgrade the direct dependency.** Prefer a patched version within the
   current major and update the shared catalog when it is the source of truth.
2. **Upgrade the transitive parent.** This is preferable when the parent has
   already adopted the fixed dependency.
3. **Add a narrow root resolution.** Use the exact vulnerable descriptor when
   possible. Review API and module-format compatibility before forcing a new
   major, and exercise the dependent package's real code path.
4. **Remove an unused vulnerable capability with `ignore:`.** Use the installed
   `@rnx-kit/yarn-plugin-ignore` only after proving the package is not required
   by repository workflows.
5. **Carry a local Yarn patch.** Reserve this for required packages with no
   eligible published fix. Base it on authoritative upstream work, add a
   focused regression check, and document that version-based scanners may
   still report the patched version.

Do not add a broad catch, audit exclusion, or warning suppression in place of a runtime fix (R-SEC-002).

## Evaluate and retire carried security patches

On every security refresh, inventory `.yarn/patches/` and all `patch:` references.
Use patch history to distinguish security backports from unrelated compatibility
patches, which are outside the refresh. For each security patch:

1. Map every hunk to its advisory, upstream fix, and regression. Check for
   revised or withdrawn advisories and additional findings in the same package.
2. Verify that a published release contains **all** the fixes the patch supplies
   and satisfies the package age gate. Check the installed entry points, including
   bundled dependencies that overrides do not replace. Prefer the existing major;
   verify actual consumer APIs, module formats, and supported Node versions
   before selecting a new one.
3. Switch every affected dependency path to the fixed release. Remove the patch
   file and its manifest references, including any package extensions needed only
   by the patch. Keep the existing behavior regressions and point them at the
   published entry points.
4. Regenerate the lockfile with Yarn. Use `yarn why`, the lockfile, a fresh audit,
   and the regressions to verify that no patched locator or unpatched vulnerable
   copy remains and that each consumer still works.

If a patch must stay, record which fix is still missing, unavailable under the
age gate, or incompatible, and what would allow retirement. Document residual
version-based reports rather than excluding them.

## Safely use the ignore plugin

The repository's `ignore:` protocol replaces a package with an empty module.
It is appropriate when a transitive dependency implements an optional
capability that this repository intentionally does not support, such as a
browser downloader in a native-only test path.

Before adding a resolution such as:

```json
{
  "resolutions": {
    "unused-vulnerable-package": "ignore:"
  }
}
```

prove all of the following:

- no repository source imports or invokes the package;
- each dependent imports it lazily or can load with an empty module;
- the unsupported capability fails closed if invoked;
- declared builds, tests, bundles, and CLIs do not require it;
- `yarn why` shows only the understood optional paths.

After installation, verify the npm package is absent from `yarn.lock`, the
`ignore:` locator is present, dependent modules still load, and an attempted
call cannot silently succeed. Never ignore a package merely to make the audit
output clean.

## Resolve, audit, and deduplicate iteratively

After each coherent manifest change:

```bash
yarn install
yarn npm audit --all --recursive --json --no-deprecations
yarn why <remaining-vulnerable-package>
```

Yarn may retain an older resolution that still satisfies a transitive range,
even when a fixed version is also installed. Once the remediation set is
complete, run:

```bash
yarn dedupe --strategy highest
yarn dedupe --check
yarn install --immutable --mode=skip-build
```

Re-run the audit after dedupe. If stale vulnerable paths remain, update their
owning range or add a narrow compatible resolution; do not assume another
dedupe pass will update a package with only one descriptor.

Keep related package families aligned. If repository lint expects an older
vulnerable version, update the shared alignment preset or catalog rather than
scattering exceptions or reverting the security floor.

## Validate the affected behavior

Use declared workspace scripts and validate in increasing scope:

1. Format changed manifests and configuration.
2. Run lockfile and repository structural lint.
3. Run affected workspace lint, build, and tests.
4. Exercise the runtime path affected by every major-version resolution.
5. Bundle each affected Metro/native target when bundler dependencies change.
6. Run the root build and repository test graph when shared manifests,
   catalogs, resolutions, or the lockfile change broadly.
7. Add a normal or empty changeset as required by repository policy.
8. Finish with `yarn clean-lage-cache` and then `yarn lage buildci` (R-VALID-003).

## Example

If `extract-zip` is present only through optional browser installation code
while the repository runs native desktop automation, inspect both dependents,
confirm their normal modules load without extraction, resolve `extract-zip` to
`ignore:`, regenerate and deduplicate the lockfile, then prove the browser
archive path fails closed and the native tooling still works.

## Published security fixes

The November 16, 2026 refresh fixes nine advisories with published releases:

- `@hono/node-server` 2.1.6 and `hono` 4.13.17 replace the vulnerable MCP SDK
  transitive dependencies. This repository's MCP adapter uses stdio, not the
  SDK's Hono HTTP transport; retain the fixed lockfile selections anyway.
- `basic-ftp` 6.2.6 fixes inherited MLSD fact-handler lookups. Its path is
  Markdown link checking through `proxy-agent`, `pac-proxy-agent`, and
  `get-uri`; keep the existing narrow resolution rather than restoring 5.x.
- `fast-xml-parser` 5.12.0 fixes unterminated stop-node scanning in React Native
  CLI and test-app tooling. Update both the older CLI's narrow resolution and
  the compatible 5.x lockfile paths.

The scripts security suite checks FTP metadata parsing, bounded XML parsing,
and Hono hyperlink-auditing CSRF protection against the installed releases.
It also verifies that the published Windows CLI loads on non-Windows hosts:
CLI 0.81.11 supersedes the local 0.81.8 PowerShell-discovery patch.

The seven-day gate was unchanged. All 19 newly selected npm versions predate
the session cutoff of November 9, 2026 at 17:51:33.340 UTC. React Native Windows
0.81.38 is the newest eligible 0.81 patch at that cutoff; 0.81.40 and 0.85.2
were published on November 13 and are too young. The 0.85 platform migration
is intentionally outside this compatible-update scope.

## Carried security backports

The root resolutions carry the following focused Yarn patches. Run
`yarn workspace @fluentui-react-native/scripts test` to exercise the installed
CommonJS and ESM entry points, not just the patch text.

- `cross-spawn` 6.0.6 and 7.0.6: carry the upstream Windows command quoting and
  follow-up fixes from [6.0.10](https://github.com/moxystudio/node-cross-spawn/releases/tag/v6.0.10)
  and [7.1.2](https://github.com/moxystudio/node-cross-spawn/releases/tag/v7.1.2)
  for GHSA-ghv9-86vm-4v8m. These releases were too new on December 2, 2026.
  Once eligible, update the version pins in consuming manifests as well as
  repository resolutions, so published consumers also receive the fix. Validate
  Windows command shims before retiring both backports.
- `deepmerge` 4.3.1: retain the existing target-copy and source-merge hardening
  from [upstream issue 273](https://github.com/TehShrike/deepmerge/issues/273).
  GHSA-gcqx-w48m-w2h4 was withdrawn and is not an active finding. No published
  release supersedes the hardening.
- `glob` 14.0.6: the published release fixes GHSA-3g3m-2fjr-6pw4 and
  GHSA-qxr8-q827-836c, so the 13.0.6 traversal backport is retired. A small
  patch still routes CommonJS and ESM to `glob/raw`: the release's default
  bundles embed minimatch 11.0.5, which the Yarn resolution cannot replace.
  Remove the routing patch once an eligible compatible glob release ships a
  safe bundle or uses the unbundled entry points by default.

Published `minimatch` 11.0.9 supersedes both 9.0.9 and 10.2.6 backports.
The 3.x consumers retain the unaffected callable API. The `joi` 17.13.9
release carries the GHSA-4528-x5fx-h6hg fix, so the earlier 17.13.8 backport
is also retired. Keep checking both published releases with the regressions.

Version-based audits still report the locally patched `cross-spawn` versions.
Do not exclude the advisory or describe the audit as clean.

## Removed native build dependency

The only `tar` path was Yarn's implicit `node-gyp@latest` dependency on
`fsevents` 2.3.3. The published macOS package contains its prebuilt watcher,
no `binding.gyp`, and no install script. The scoped `ignore:` resolution drops
the unused rebuild toolchain and its vulnerable `tar` without changing the
watcher. The scripts security tests verify that it loads and has no `node-gyp`
command. Revisit this decision if a future `fsevents` release needs a rebuild.

Legacy depcheck and its manifest exclusions are retired. Repository dependency
checking uses the existing Knip step in `yarn lint-repo`; bundle budgets use
`yarn bundle-size`, not the retired scripts-workspace `bundlesize` command.
