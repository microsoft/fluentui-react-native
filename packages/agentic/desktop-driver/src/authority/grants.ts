import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

/** Grants are `fdg1.<id>.<secret>`. The id names the grant in ownership records; only the secret authenticates. */
const tokenScheme = 'fdg1';
const labelPattern = /^[A-Za-z0-9._:-]{1,32}$/;
const maxAuthorizationLength = 512;
const maxTargetIdLength = 200;

/** The registered target ids a grant may open and drive, or `*` for every target the service registers. */
export type GrantTargets = '*' | readonly string[];
export type GrantScope = 'driver-control' | 'declared-workload' | 'operator-recovery';

export type GrantRequest = {
  /**
   * A short, non-secret name for whoever holds the grant. Other callers see it when they contend for the same target,
   * so it must say what the holder is (`agent`, `wdio`), never who or where.
   */
  label: string;
  targets: GrantTargets;
  scopes?: readonly GrantScope[];
  /** Opt-in content permission, independent of controller/preemption roles. A child can only narrow it. */
  readAnnouncements?: boolean;
};

/** What the service knows about an authenticated caller. It never contains the secret. */
export type DesktopGrant = {
  readonly id: string;
  readonly label: string;
  readonly targets: GrantTargets;
  readonly scopes: readonly GrantScope[];
  readonly readAnnouncements?: true;
  readonly parentId?: string;
  /** Runner descendants share one reserved controller and can only attach, never launch an application. */
  readonly runner?: Readonly<{ controllerId: string; attachOnly: true }>;
};

/** A new grant with its bearer token. The token is returned once and cannot be recovered from the authority. */
export type IssuedDesktopGrant = DesktopGrant & { readonly token: string };

type StoredGrant = { digest: Buffer; grant: DesktopGrant; depth: number };
type Drain = { pending: Promise<void>; failed: boolean; failureReported: boolean; succeeded: boolean };
const maxGrants = 4096;
const maxDrainedGrants = 4096;
const maxDepth = 8;

/**
 * The credential authority of one service incarnation. A service that has an authority requires a grant for every
 * request, so a protected target cannot be reached through an alternate route or a legacy client. Grants die with the
 * incarnation; a restarted service issues new ones and never honors old ones.
 *
 * The authority stores a digest of each secret, so a heap snapshot or an accidental serialization of the authority does
 * not leak a usable credential. The boundary it enforces is other operating-system accounts and accidental cross-client
 * access, not mutually hostile processes of the same account.
 */
export class DesktopAuthority {
  /** Identifies this service start. A reconnecting client must find the same value or the service restarted. */
  readonly incarnation = `inc_${randomBytes(12).toString('hex')}`;
  private readonly grants = new Map<string, StoredGrant>();
  private readonly revocationListeners = new Set<(grant: DesktopGrant) => unknown>();
  private readonly drains = new Map<string, Drain>();
  private readonly revoked = new Map<string, StoredGrant>();
  private readonly children = new Map<string, Set<string>>();
  private readonly drained = new Set<string>();
  // Verifying a token for an unknown grant compares against this so the two failures take the same work.
  private readonly unknownDigest = digestOf(randomBytes(32).toString('base64url'));

  issue(request: GrantRequest): IssuedDesktopGrant {
    return this.create(request, undefined);
  }

  isActive(grantId: string): boolean {
    return this.grants.has(grantId);
  }

  /** Shared descriptor roots and workload connections must relinquish instead of being permanently preempted. */
  canPreempt(grantId: string): boolean {
    const grant = (this.grants.get(grantId) ?? this.revoked.get(grantId))?.grant;
    return grant?.parentId !== undefined && grant.scopes.length === 1 && grant.scopes[0] === 'driver-control';
  }

  /** Trusted callers may attenuate targets and permissions, never expand them. */
  delegate(parentId: string, request: GrantRequest): IssuedDesktopGrant {
    const parent = this.grants.get(parentId);
    if (!parent || parent.depth >= maxDepth) throw new TypeError('Grant delegation is unavailable.');
    const targets = normalizeTargets(request.targets);
    const scopes = normalizeScopes(request.scopes ?? parent.grant.scopes);
    const readAnnouncements = request.readAnnouncements === undefined ? parent.grant.readAnnouncements : request.readAnnouncements;
    if (
      (targets === '*' ? parent.grant.targets !== '*' : targets.some((id) => !grantAllowsTarget(parent.grant, id))) ||
      scopes.some((scope) => !parent.grant.scopes.includes(scope)) ||
      (readAnnouncements === true && parent.grant.readAnnouncements !== true)
    ) {
      throw new TypeError('A child grant cannot exceed its parent authority.');
    }
    return this.create({ ...request, scopes, targets, readAnnouncements }, parent);
  }

  /** A trusted workload caller obtains only one target's attach-only driver authority, not workload or recovery rights. */
  delegateRunner(parentId: string, targetId: string): IssuedDesktopGrant {
    const parent = this.grants.get(parentId);
    if (
      !parent ||
      parent.depth >= maxDepth ||
      !parent.grant.scopes.includes('driver-control') ||
      !parent.grant.scopes.includes('declared-workload') ||
      !grantAllowsTarget(parent.grant, targetId)
    ) {
      throw new TypeError('Runner delegation is unavailable.');
    }
    return this.create(
      { label: 'wdio', scopes: ['driver-control'], targets: [targetId], readAnnouncements: parent.grant.readAnnouncements },
      parent,
      true,
    );
  }

  /** Includes the grant itself; preemption must not revoke the acquiring controller's own authority tree. */
  isDescendantOf(grantId: string, ancestorId: string): boolean {
    let current = this.grants.get(grantId) ?? this.revoked.get(grantId);
    while (current) {
      if (current.grant.id === ancestorId) return true;
      const parentId = current.grant.parentId ?? '';
      current = this.grants.get(parentId) ?? this.revoked.get(parentId);
    }
    return false;
  }

  private create(request: GrantRequest, parent: StoredGrant | undefined, runner = false): IssuedDesktopGrant {
    if (this.grants.size + this.revoked.size - this.drained.size >= maxGrants) {
      throw new RangeError('The service live or draining grant limit has been reached.');
    }
    const label = request.label;
    if (typeof label !== 'string' || !labelPattern.test(label)) {
      throw new TypeError('A grant label must be 1-32 characters of letters, digits, ".", "_", ":" or "-".');
    }
    if (request.readAnnouncements !== undefined && typeof request.readAnnouncements !== 'boolean') {
      throw new TypeError('Grant readAnnouncements must be boolean.');
    }
    const targets = normalizeTargets(request.targets);
    const scopes = normalizeScopes(request.scopes);
    const id = randomBytes(16).toString('hex');
    const secret = randomBytes(32).toString('base64url');
    const restriction = parent?.grant.runner ?? (runner ? Object.freeze({ controllerId: id, attachOnly: true as const }) : undefined);
    const grant: DesktopGrant = Object.freeze({
      id,
      label,
      targets,
      scopes,
      ...(request.readAnnouncements === true ? { readAnnouncements: true as const } : {}),
      ...(parent ? { parentId: parent.grant.id } : {}),
      ...(restriction ? { runner: restriction } : {}),
    });
    this.grants.set(id, { digest: digestOf(secret), grant, depth: parent ? parent.depth + 1 : 0 });
    if (parent) {
      const children = this.children.get(parent.grant.id) ?? new Set<string>();
      children.add(id);
      this.children.set(parent.grant.id, children);
    }
    return Object.freeze({ ...grant, token: `${tokenScheme}.${id}.${secret}` });
  }

  /** Returns the grant behind an `Authorization: Bearer` value, or undefined for anything else. Never throws. */
  authenticate(authorization: string | undefined): DesktopGrant | undefined {
    return this.authenticateFrom(authorization, this.grants);
  }

  /** Terminal proof is accepted only by the child's own cleanup route, never ordinary authentication. */
  authenticateRevocation(authorization: string | undefined): DesktopGrant | undefined {
    const grant = this.authenticateFrom(authorization, this.revoked);
    return grant?.parentId ? grant : undefined;
  }

  private authenticateFrom(authorization: string | undefined, records: ReadonlyMap<string, StoredGrant>): DesktopGrant | undefined {
    if (typeof authorization !== 'string' || authorization.length > maxAuthorizationLength) {
      return undefined;
    }
    if (authorization.slice(0, 7).toLowerCase() !== 'bearer ') {
      return undefined;
    }
    const parts = authorization.slice(7).split('.');
    if (parts.length !== 3 || parts[0] !== tokenScheme) {
      return undefined;
    }
    const stored = records.get(parts[1]);
    const matches = timingSafeEqual(digestOf(parts[2]), stored?.digest ?? this.unknownDigest);
    return stored && matches ? stored.grant : undefined;
  }

  /** Invalidates a grant immediately. Use revokeAndDrain to await session cleanup and observe failures. */
  revoke(grantId: string): boolean {
    const stored = this.grants.get(grantId);
    if (!stored) {
      return false;
    }
    const subtree = this.subtree(stored);
    for (const item of subtree) {
      this.grants.delete(item.grant.id);
      this.revoked.set(item.grant.id, item);
    }
    for (const item of subtree) {
      if (!this.drains.has(item.grant.id)) this.startDrain(item);
    }
    return true;
  }

  private subtree(root: StoredGrant): StoredGrant[] {
    const records = [root];
    for (const { grant } of records) {
      for (const id of this.children.get(grant.id) ?? []) {
        const child = this.grants.get(id) ?? this.revoked.get(id);
        if (child) records.push(child);
      }
    }
    return records;
  }

  private startDrain(stored: StoredGrant): Drain {
    const { grant } = stored;
    let resolve!: () => void;
    let reject!: (reason: unknown) => void;
    const drain: Drain = {
      pending: new Promise<void>((complete, fail) => {
        resolve = complete;
        reject = fail;
      }),
      failed: false,
      failureReported: false,
      succeeded: false,
    };
    this.drains.set(grant.id, drain);
    // Install the barrier before calling listeners, which may themselves revoke another branch.
    void drain.pending.catch(() => undefined);
    const pending = [...this.revocationListeners].map((listener) => {
      try {
        return Promise.resolve(listener(grant));
      } catch (error) {
        return Promise.reject(error);
      }
    });
    void Promise.allSettled(pending).then((results) => {
      const failures = results.filter((result): result is PromiseRejectedResult => result.status === 'rejected');
      if (failures.length) {
        drain.failed = true;
        reject(
          new AggregateError(
            failures.map(({ reason }) => reason),
            'Desktop Driver grant drain failed.',
          ),
        );
      } else {
        drain.succeeded = true;
        this.recordDrain(stored);
        resolve();
      }
    });
    return drain;
  }

  private recordDrain(stored: StoredGrant): void {
    let current: StoredGrant | undefined = stored;
    while (current && this.revoked.has(current.grant.id)) {
      const branch = this.subtree(current);
      if (!branch.every(({ grant }) => this.drains.get(grant.id)?.succeeded)) break;
      for (const { grant } of branch) this.drained.add(grant.id);
      current = this.revoked.get(current.grant.parentId ?? '');
    }
    while (this.drained.size > maxDrainedGrants) {
      const id = this.drained.values().next().value!;
      const parentId = this.revoked.get(id)?.grant.parentId;
      this.drained.delete(id);
      this.revoked.delete(id);
      this.drains.delete(id);
      this.children.delete(id);
      if (parentId) {
        const siblings = this.children.get(parentId);
        siblings?.delete(id);
        if (siblings?.size === 0) this.children.delete(parentId);
      }
    }
  }

  /** Joins the original drain even when synchronous revocation already invalidated the grant. */
  async revokeAndDrain(grantId: string): Promise<void> {
    this.revoke(grantId);
    const root = this.revoked.get(grantId);
    if (!root) throw new TypeError('Unknown grant revocation.');
    const drains = this.subtree(root).map((stored) => {
      const drain = this.drains.get(stored.grant.id);
      return !drain || (drain.failed && drain.failureReported) ? this.startDrain(stored) : drain;
    });
    const results = await Promise.allSettled(drains.map((drain) => drain.pending));
    for (const [index, result] of results.entries()) {
      if (result.status === 'rejected') drains[index].failureReported = true;
    }
    const failures = results.filter((result): result is PromiseRejectedResult => result.status === 'rejected');
    if (failures.length) {
      throw new AggregateError(
        failures.flatMap(({ reason }) => (reason instanceof AggregateError ? reason.errors : [reason])),
        'Desktop Driver grant drain failed.',
      );
    }
  }

  onRevoke(listener: (grant: DesktopGrant) => unknown): () => void {
    this.revocationListeners.add(listener);
    return () => this.revocationListeners.delete(listener);
  }

  /** Fails fast when a grant names a target the service does not register, so a typo cannot silently grant nothing. */
  assertTargetsRegistered(registeredIds: ReadonlySet<string>): void {
    for (const { grant } of this.grants.values()) {
      if (grant.targets === '*') {
        continue;
      }
      for (const targetId of grant.targets) {
        if (!registeredIds.has(targetId)) {
          throw new Error(`Grant "${grant.label}" names target "${targetId}", which this service does not register.`);
        }
      }
    }
  }
}

export function grantAllowsTarget(grant: DesktopGrant, targetId: string): boolean {
  return grant.targets === '*' || grant.targets.includes(targetId);
}

function normalizeScopes(scopes: readonly GrantScope[] = ['driver-control']): readonly GrantScope[] {
  if (
    !Array.isArray(scopes) ||
    scopes.length === 0 ||
    scopes.some((scope) => !['driver-control', 'declared-workload', 'operator-recovery'].includes(scope))
  ) {
    throw new TypeError('A grant requires recognized permission scopes.');
  }
  return Object.freeze([...new Set(scopes)]);
}

function normalizeTargets(targets: GrantTargets): GrantTargets {
  if (targets === '*') {
    return '*';
  }
  if (!Array.isArray(targets) || targets.length === 0) {
    throw new TypeError('A grant needs "*" or a non-empty list of target ids.');
  }
  for (const targetId of targets) {
    if (typeof targetId !== 'string' || targetId.length === 0 || targetId.length > maxTargetIdLength) {
      throw new TypeError('Grant target ids must be non-empty strings of at most 200 characters.');
    }
  }
  return Object.freeze([...new Set(targets)]);
}

function digestOf(secret: string): Buffer {
  return createHash('sha256').update(secret).digest();
}
