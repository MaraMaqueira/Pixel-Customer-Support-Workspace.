import test from "node:test";
import assert from "node:assert/strict";
import { AccessDenied, type Membership } from "../src/domain/authorization.ts";
import { readProcedure, ProcedureNotFound, type Procedure, type KnowledgeStore } from "../src/domain/procedures.ts";

const published: Procedure = {id:"p1",workspaceId:"w1",title:"Demo connectivity",body:"Synthetic procedure.",status:"published"};
const operator: Membership = {userId:"u1",workspaceId:"w1",role:"operator",active:true};
function fixture(memberships: readonly Membership[], result: Procedure | null) {
  const calls: string[][] = [];
  const store: KnowledgeStore = {
    async membershipsFor(userId, workspaceId) {calls.push(["membership",userId,workspaceId]); return memberships;},
    async findProcedure(workspaceId, procedureId) {calls.push(["procedure",workspaceId,procedureId]); return result;},
  };
  return {store,calls};
}

test("published procedure is readable and query is scoped", async () => {
  const {store,calls} = fixture([operator],published);
  assert.deepEqual(await readProcedure(store,"u1","w1","p1"),published);
  assert.deepEqual(calls,[["membership","u1","w1"],["procedure","w1","p1"]]);
});
test("nonmember cannot trigger procedure lookup", async () => {
  const {store,calls} = fixture([operator],published);
  await assert.rejects(readProcedure(store,"u1","w2","p1"),AccessDenied);
  assert.equal(calls.length,1);
});
test("cross-tenant result is rejected even if adapter is broken", async () => {
  const {store} = fixture([operator],{...published,workspaceId:"w2"});
  await assert.rejects(readProcedure(store,"u1","w1","p1"),ProcedureNotFound);
});
test("wrong procedure ID is rejected", async () => {
  const {store} = fixture([operator],{...published,id:"p2"});
  await assert.rejects(readProcedure(store,"u1","w1","p1"),ProcedureNotFound);
});
test("draft is hidden from operator", async () => {
  const {store} = fixture([operator],{...published,status:"draft"});
  await assert.rejects(readProcedure(store,"u1","w1","p1"),ProcedureNotFound);
});
test("editor may read draft in own workspace", async () => {
  const draft = {...published,status:"draft"} as const;
  const {store} = fixture([{...operator,role:"editor"}],draft);
  assert.deepEqual(await readProcedure(store,"u1","w1","p1"),draft);
});
test("missing procedure is not found", async () => {
  const {store} = fixture([operator],null);
  await assert.rejects(readProcedure(store,"u1","w1","p1"),ProcedureNotFound);
});
