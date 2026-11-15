import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
/**
 * Regression guard for META 65 source 64.
 * runPrune executes on the session.hook context pipeline.
 * Re-entering ctx.session.synthetic there blocks the session worker.
 * Emergency path must log via console.warn only.
 * Safe notify uses remain only in command handlers.
 */
test("runPrune never calls session.synthetic or notify", () => {
  const file = path.join(process.cwd(), "src", "index.ts");
  const src = fs.readFileSync(file, "utf8");
  const start = src.indexOf("async function runPrune");
  assert.notEqual(start, -1, "runPrune function must exist in src/index.ts");
  const after = src.slice(start);
  // Next top-level function after runPrune is measureVisibleCost.
  const endMarker = after.indexOf("\nfunction measureVisibleCost");
  assert.notEqual(endMarker, -1, "measureVisibleCost boundary must exist");
  const body = after.slice(0, endMarker);
  assert.ok(body.includes("console.warn"), "emergency path must log via console.warn");
  assert.ok(body.includes("Never call notify"), "emergency path must carry no-reentry comment");
  // Match invocation shapes with paren so the no-reentry comment itself never trips the guard.
  assert.equal(body.includes("session.synthetic("), false, "runPrune body must not invoke session.synthetic");
  assert.equal(body.includes("notify("), false, "runPrune body must not call notify");
});
test("safe notify uses remain in command handlers only", () => {
  const file = path.join(process.cwd(), "src", "index.ts");
  const src = fs.readFileSync(file, "utf8");
  // notify definition plus two command handler uses are the only allowed occurrences.
  const notifyUses = src.match(/await notify\(/g) ?? [];
  assert.equal(notifyUses.length, 2, "exactly two safe await notify uses expected in command handlers");
});
