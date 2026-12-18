import test from "node:test";import assert from "node:assert/strict";import {searchProcedures,procedures} from "../preview/knowledge.mjs";
test("blank search shows all fictional procedures",()=>assert.equal(searchProcedures().length,procedures.length));
test("keyword search is case and accent insensitive",()=>assert.equal(searchProcedures("PÁSSWORD")[0].id,"password"));
test("category filters results",()=>assert.deepEqual(searchProcedures("","Technical support").map(p=>p.id),["connect","email"]));
test("search combines category and keywords",()=>assert.equal(searchProcedures("invoice","Technical support").length,0));
test("multiple search terms must match",()=>assert.deepEqual(searchProcedures("connection device").map(p=>p.id),["connect"]));
test("unknown query returns no results",()=>assert.equal(searchProcedures("zzzz").length,0));
