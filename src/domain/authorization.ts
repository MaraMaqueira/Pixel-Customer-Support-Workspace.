export type Role = "operator" | "editor" | "admin";
export type Action = "procedure:read" | "procedure:edit" | "procedure:publish" | "member:manage" | "audit:read";
export type Membership = Readonly<{
  userId: string;
  workspaceId: string;
  role: Role;
  active: boolean;
}>;

const permissions: Readonly<Record<Role, readonly Action[]>> = Object.freeze({
  operator: Object.freeze(["procedure:read"] as const),
  editor: Object.freeze(["procedure:read", "procedure:edit"] as const),
  admin: Object.freeze(["procedure:read", "procedure:edit", "procedure:publish", "member:manage", "audit:read"] as const),
});

export class AccessDenied extends Error {
  constructor() { super("Access denied"); this.name = "AccessDenied"; }
}

// Memberships must be loaded server-side from a trusted store, never from client input.
export function authorize(userId: string, workspaceId: string, memberships: readonly Membership[], action: Action): void {
  if (!userId || !workspaceId) throw new AccessDenied();
  const matches = memberships.filter(m => m.userId === userId && m.workspaceId === workspaceId);
  if (matches.length !== 1) throw new AccessDenied();
  const membership = matches[0];
  if (membership.active !== true || !Object.hasOwn(permissions, membership.role)) throw new AccessDenied();
  if (!permissions[membership.role].includes(action)) throw new AccessDenied();
}
