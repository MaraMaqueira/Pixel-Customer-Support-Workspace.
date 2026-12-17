import test from "node:test";
import assert from "node:assert/strict";
import { AccessDenied, authorize, type Membership, type Action, type Role } from "../src/domain/authorization.ts";

const member = (role: Role, overrides: Partial<Membership> = {}): Membership => ({userId:"u1",workspaceId:"w1",role,active:true,...overrides});
const actions: Action[] = ["procedure:read","procedure:edit","procedure:publish","member:manage","audit:read"];

for (const [role, allowed] of [
  ["operator", ["procedure:read"]],
  ["editor", ["procedure:read","procedure:edit"]],
  ["admin", actions],
] as const) {
  for (const action of actions) {
    test(role + " / " + action, () => {
      const check = () => authorize("u1","w1",[member(role)],action);
      if ((allowed as readonly string[]).includes(action)) assert.doesNotThrow(check);
      else assert.throws(check, AccessDenied);
    });
  }
}

test("admin in another workspace cannot read", () => assert.throws(() => authorize("u1","w2",[member("admin")],"procedure:read"),AccessDenied));
test("another user's membership cannot be reused", () => assert.throws(() => authorize("u2","w1",[member("admin")],"procedure:read"),AccessDenied));
test("inactive membership is denied", () => assert.throws(() => authorize("u1","w1",[member("admin",{active:false})],"procedure:read"),AccessDenied));
test("duplicate memberships fail closed", () => assert.throws(() => authorize("u1","w1",[member("operator"),member("admin")],"procedure:read"),AccessDenied));
test("unknown role fails closed", () => assert.throws(() => authorize("u1","w1",[member("constructor" as Role)],"procedure:read"),AccessDenied));
test("unknown action fails closed", () => assert.throws(() => authorize("u1","w1",[member("admin")],"unknown" as Action),AccessDenied));
