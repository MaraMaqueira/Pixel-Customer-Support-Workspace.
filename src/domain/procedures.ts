import { AccessDenied, authorize, type Membership } from "./authorization.ts";

export type Procedure = Readonly<{
  id: string;
  workspaceId: string;
  title: string;
  body: string;
  status: "draft" | "published";
}>;

export interface KnowledgeStore {
  membershipsFor(userId: string, workspaceId: string): Promise<readonly Membership[]>;
  findProcedure(workspaceId: string, procedureId: string): Promise<Procedure | null>;
}

export class ProcedureNotFound extends Error {
  constructor() { super("Procedure not found"); this.name = "ProcedureNotFound"; }
}

// The authenticated user ID must be resolved by a future server session middleware.
// Both storage query and service response are scoped to the selected workspace.
export async function readProcedure(store: KnowledgeStore, authenticatedUserId: string, workspaceId: string, procedureId: string): Promise<Procedure> {
  const memberships = await store.membershipsFor(authenticatedUserId, workspaceId);
  authorize(authenticatedUserId, workspaceId, memberships, "procedure:read");
  const procedure = await store.findProcedure(workspaceId, procedureId);
  if (!procedure || procedure.workspaceId !== workspaceId || procedure.id !== procedureId) throw new ProcedureNotFound();
  if (procedure.status !== "published") {
    if (procedure.status !== "draft") throw new ProcedureNotFound();
    try {
      authorize(authenticatedUserId, workspaceId, memberships, "procedure:edit");
    } catch (error) {
      if (error instanceof AccessDenied) throw new ProcedureNotFound();
      throw error;
    }
  }
  return procedure;
}
