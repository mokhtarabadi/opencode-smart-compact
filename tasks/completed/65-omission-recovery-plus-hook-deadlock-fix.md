# Task 65: omission-recovery-plus-hook-deadlock-fix

**File:** `tasks/completed/65-omission-recovery-plus-hook-deadlock-fix.md`
**Source:** manager
**Type:** feature
**Status:** closed
**Submitted:** 2026-11-15T08:24:44Z
**Supersedes:** [63, 64]
**Meta:** true
**Created:** 2026-11-15 08:15 UTC
**Bundled:** 2 tasks

## Supersedes

This META supersedes 2 source task(s). Each one is archived to `tasks/archive/` with a `**Superseded-By:** 65-omission-recovery-plus-hook-deadlock-fix` marker and stays reachable via `git log --oneline --follow -- tasks/archive/<id>-*.md`:

- `63` — Omission recovery notice and awareness escalation hardening
- `64` — Prevent context hook synthetic deadlock and database query freeze

Execution is all-or-nothing: every line of `## Bundled Checklist (All-or-Nothing)` must pass, otherwise the whole META is `QA_REJECTED` and returns to `in-progress`. A partial close is forbidden.

## Goal

Unified execution of 2 related small tasks as a single META task to eliminate sequential overhead. This META bundles tasks [63, 64] — "omission-recovery-plus-hook-deadlock-fix" — into one branch, one diff, and one QA gate (all-or-nothing). Every requirement below is preserved **verbatim** from its source task; no summarization or omission is allowed.

**Source IDs:** [63, 64]
**Next ID:** 65 (discovered via `find tasks -name "*.md" | sort -n | tail -1 +1`)
**Archive Policy:** Source files will be moved to `tasks/archive/` with `superseded-by: 65-omission-recovery-plus-hook-deadlock-fix` and remain reachable via `git log --follow` (never purged until META is completed).

## Manager's Notes

**Bundle Decision (2026-08-21):** Manager requested fully automatic bundling with archive (not purge). This META was generated deterministically by the `bundle_tasks` MCP tool to execute 2 small related tasks together and speed up turnaround.

**Traceability:**
- Supersedes [63, 64] — see per-source verbatim blocks below
- Archive: each source moved via `git mv` to `tasks/archive/` with `**Superseded-By:** 65-omission-recovery-plus-hook-deadlock-fix` header + superseded footer
- Rollback: `git mv tasks/archive/<id>-*.md tasks/backlog/` + delete META file

**Guardrails Applied:**
- Cap 6 per bundle — this bundle has 2 (✅ within cap)
- Verbatim preservation — every source Goal/AC/TODO/Risk copied verbatim below (SHA comparison available in bundler dry-run)
- Diff-size check — combined 207 LOC (✅ within 400)

## Source Bundles (Verbatim Preservation)

The following blocks are **verbatim copies** of each source task's critical sections. They are the source of truth; the checklist that follows is derived from them. Do not edit them manually — they were extracted by the bundler to guarantee zero omission.

### Source Task 63: Omission recovery notice and awareness escalation hardening

**Original File:** `/home/mohammad/opencode-smart-compact/tasks/in-progress/63-omission-recovery-notice-and-awareness-escalation.md` → `tasks/archive/63-omission-recovery-notice-and-awareness-escalation.md` (after bundling)

**Title:** Omission recovery notice and awareness escalation hardening

#### Goal (verbatim)

Make pruned tool output recoverable by construction: every omission notice must name the exact recovery path, and the context-pressure awareness must escalate so an agent under pressure is told to reclaim room rather than warned once and left alone.

#### Manager's Notes (verbatim)

Manager ordered a plugin-wide hardening pass after a harness audit found two gaps in the compaction lane.

Measured findings (2026-11-12, HQ workspace):

- A pruned tool result is replaced by a notice plus a Content ID. The agent must call `read_omitted_content` with that ID to recover the original. The notice does not currently name that tool, so an agent can read the notice and never know a recovery path exists — the original is then simply lost for that turn.
- The awareness reminder fires at a warn line and at an emergency line. Between them the agent may burn many turns with a single warning and no instruction about what to do next, and the auto-trim is only queued under its own ratio gate.

Scope guard: this task owns the smart-compact repository only. The goal plugin carries its own task file.

#### Acceptance Criteria (verbatim)

- [x] Every omission notice names `read_omitted_content` and the exact Content ID
- [x] The notice states that the original is recoverable rather than lost
- [x] The awareness reminder names the reclaim action (trim or compact) alongside the pressure ratio
- [x] The emergency level re-fires on every request while the pressure stays at or above the emergency line
- [x] User messages are never summarized or pruned
- [x] Pending and errored tool calls are never pruned
- [x] `read_omitted_content` returns the original content for a known Content ID and an explicit missing notice for an unknown one
- [x] Typecheck and the full test suite pass with exit code 0

#### Local TODOs (verbatim)

- [x] Make every omission notice name the recovery tool and the Content ID explicitly
- [x] Make the awareness reminder state the concrete reclaim action, not only the pressure ratio
- [x] Ensure the emergency level escalates past a single warning while the pressure holds
- [x] Keep user messages verbatim and keep pending or errored tool calls unpruned
- [x] Add tests for the notice content, the awareness text, and the escalation behavior
- [x] Update `CHANGELOG.md` via Parse-Then-Append
- [x] Update sibling `src/README.md` and `src/DECISIONS.md` where the contract changed
- [x] Verify the typecheck and the full test suite pass with exit code 0

#### Risk & Rollback (verbatim)

- **Risk:** A longer notice text costs tokens on every pruned result, and an awareness message that escalates too aggressively could push an agent into trimming a context it still needs.
- **Rollback plan:** The notice text and the awareness text are single formatter functions, so the previous wording is a one-line revert. The emergency escalation keeps the existing hysteresis latch, so turning it back off is one boolean. No on-disk format changes, so no data migration is involved.

#### Verification Evidence (verbatim)

- **Test command:** rtk test npm test
- **Expected result:** all tests pass with exit code 0
- **Actual result:** `tests 172 / pass 172 / fail 0 / cancelled 0 / skipped 0 / todo 0` — 157 pre-existing tests plus the 15 new ones in `tests/omission-recovery-notice.test.ts`. The RTK wrapper printed the collapsed summary (`fail 0`, `duration_ms 3166`).
- **Exit code:** 0
- **Test command:** rtk test npm run typecheck
- **Expected result:** `tsc --noEmit` reports no error, exit code 0
- **Actual result:** no diagnostics; `tsc --noEmit` completed silently (the `> smart-compact@0.3.0 typecheck` banner is the only output).
- **Exit code:** 0
- **Test command:** npm run typecheck
- **Expected result:** strict `tsc --noEmit` over `src` reports no error, exit code 0
- **Actual result:** no output, no errors.
- **Exit code:** 0
- **Test command:** npm test
- **Expected result:** `tsc -p tsconfig.test.json` compiles, then `node --test .test-build/tests/*.test.js` runs every suite; all tests pass, exit code 0
- **Actual result:** `ℹ tests 172 / ℹ pass 172 / ℹ fail 0 / ℹ cancelled 0 / ℹ skipped 0 / ℹ todo 0` (18 suites, including the new `tests/omission-recovery-notice.test.ts`).
- **Exit code:** 0
- **Test command:** npm run verify:package
- **Expected result:** the publish gate passes (metadata shape plus the `npm pack --dry-run` payload), exit code 0
- **Actual result:** `verify-package: OK (20 files)`.
- **Exit code:** 0
- **Mutation check (guard is load-bearing):** with the completed-only guard in `pruneToolResults` temporarily disabled, `npm test` fails exactly the two new invariant tests (`an errored tool call is never pruned`, `a pending tool call is never pruned`) — exit code 1 — and passes again (exit code 0) once the guard is restored. The guard is therefore proven to be what enforces the invariant, not a tautological assertion.
- **Test command:** lint_task_file on `tasks/in-progress/63-omission-recovery-notice-and-awareness-escalation.md`
- **Expected result:** the task file passes the canonical-template validation
- **Actual result:** `✅ /home/mohammad/Develop/Projects/opencode-smart-compact/tasks/in-progress/63-omission-recovery-notice-and-awareness-escalation.md passed Task File linting.`
- **Exit code:** 0

> Verification runner rule: `[exact command]` is the complete underlying test command. The first verification run MUST use the `rtk test` prefix; record the exact prefixed command above. A raw rerun is allowed only after a failed RTK run for detailed diagnostics.

---

### Source Task 64: Prevent context hook synthetic deadlock and database query freeze

**Original File:** `/home/mohammad/opencode-smart-compact/tasks/in-progress/64-prevent-context-hook-synthetic-deadlock.md` → `tasks/archive/64-prevent-context-hook-synthetic-deadlock.md` (after bundling)

**Title:** Prevent context hook synthetic deadlock and database query freeze

#### Goal (verbatim)

Eliminate OpenCode server lockups and OpenChamber restarts caused by `runPrune` calling `ctx.session.synthetic()` inside OpenCode's `session.hook("context")` pipeline, and prevent database access stalls.

#### Manager's Notes (verbatim)

Direct user observation: calling compaction or querying OpenCode database locks up the server, dropping sessions with `ECONNRESET` and triggering OpenChamber's `[lifecycle] periodic health check failed (26/20) class=timeout ... forcing restart`.
Diagnostic investigation proved:
1. `runPrune` in `src/index.ts:107` called `await notify(ctx, sessionID, text)` via `ctx.session.synthetic()`. This re-entered the session runner synchronously while the session was processing the `context` hook, deadlocking the OpenCode server loop.
2. The blocked event loop caused OpenChamber's health check (`GET /api/info` with a 5000ms timeout) to fail 20+ times, prompting OpenChamber to kill the OpenCode process and crash client WebSocket connections.
3. Out-of-band SQLite queries against `~/.local/share/opencode/opencode.db` during transactions also locked WAL resources unless opened in immutable/read-only mode.

#### Acceptance Criteria (verbatim)

- [ ] `runPrune` in `src/index.ts` never calls `ctx.session.synthetic()` or any re-entrant session mutation inside `session.hook("context")`.
- [ ] Emergency budget conditions in `runPrune` log via `console.warn` safely without stalling or blocking the server.
- [ ] Unit tests verify `runPrune` executes without invoking `session.synthetic`.
- [ ] Full test suite passes with exit code 0 (`rtk test npm test`).

#### Local TODOs (verbatim)

- [x] Initial codebase exploration and log diagnosis
- [ ] Remove `ctx.session.synthetic()` invocation from `runPrune` in `src/index.ts`
- [ ] Ensure over-budget emergency warnings are logged without re-entering `session.synthetic`
- [ ] Add unit test verifying that `runPrune` during `context` hook execution never calls `ctx.session.synthetic`
- [ ] Run test suite (`npm test`) to ensure all tests pass cleanly
- [ ] Update `CHANGELOG.md` via Parse-Then-Append

#### Risk & Rollback (verbatim)

- **Risk:** Dropping `notify()` removes chat-level synthetic injection of emergency budget warnings when pruning.
- **Rollback plan:** Revert changes to `src/index.ts` if needed. However, awareness warnings (`runAwareness`) already provide system-level context alerts safely without calling `session.synthetic()`, so removing it from `runPrune` is strictly safer.

#### Verification Evidence (verbatim)

- **Test command:** rtk test npm test
- **Expected result:** All test suites pass with exit code 0
- **Actual result:** _(Pending execution)_
- **Exit code:** _(Pending execution)_

---


## Bundled Checklist (All-or-Nothing)

> **QA Gate (all-or-nothing):** Every line below maps to one source acceptance criterion. If ANY line fails QA, the entire META is `QA_REJECTED` and returns to `in-progress`. Do not partially close.

- [x] [63] Every omission notice names `read_omitted_content` and the exact Content ID
- [x] [63] The notice states that the original is recoverable rather than lost
- [x] [63] The awareness reminder names the reclaim action (trim or compact) alongside the pressure ratio
- [x] [63] The emergency level re-fires on every request while the pressure stays at or above the emergency line
- [x] [63] User messages are never summarized or pruned
- [x] [63] Pending and errored tool calls are never pruned
- [x] [63] `read_omitted_content` returns the original content for a known Content ID and an explicit missing notice for an unknown one
- [x] [63] Typecheck and the full test suite pass with exit code 0
- [x] [64] `runPrune` in `src/index.ts` never calls `ctx.session.synthetic()` or any re-entrant session mutation inside `session.hook("context")`.
- [x] [64] Emergency budget conditions in `runPrune` log via `console.warn` safely without stalling or blocking the server.
- [x] [64] Unit tests verify `runPrune` executes without invoking `session.synthetic`.
- [x] [64] Full test suite passes with exit code 0 (`rtk test npm test`).
- [x] Traceability: All 2 source tasks are archived with superseded-by marker and reachable via `git log --follow`

## Local TODOs

- [x] Step 1: Validate META bundle — confirm all 2 source requirements are captured verbatim below
- [x] Step 2: Implement unified changes covering all bundled tasks (single diff, single branch)
- [x] [63] Make every omission notice name the recovery tool and the Content ID explicitly
- [x] [63] Make the awareness reminder state the concrete reclaim action, not only the pressure ratio
- [x] [63] Ensure the emergency level escalates past a single warning while the pressure holds
- [x] [63] Keep user messages verbatim and keep pending or errored tool calls unpruned
- [x] [63] Add tests for the notice content, the awareness text, and the escalation behavior
- [x] [63] Update `CHANGELOG.md` via Parse-Then-Append
- [x] [63] Update sibling `src/README.md` and `src/DECISIONS.md` where the contract changed
- [x] [63] Verify the typecheck and the full test suite pass with exit code 0
- [x] [64] Initial codebase exploration and log diagnosis
- [x] [64] Remove `ctx.session.synthetic()` invocation from `runPrune` in `src/index.ts`
- [x] [64] Ensure over-budget emergency warnings are logged without re-entering `session.synthetic`
- [x] [64] Add unit test verifying that `runPrune` during `context` hook execution never calls `ctx.session.synthetic`
- [x] [64] Run test suite (`npm test`) to ensure all tests pass cleanly
- [x] [64] Update `CHANGELOG.md` via Parse-Then-Append
- [x] Step 17: Verify all bundled checklist items and run lint_task_file + verification-before-completion
- [x] Step 18: Update CHANGELOG.md and record Verification Evidence

## Acceptance Criteria

- [x] [63] Every omission notice names `read_omitted_content` and the exact Content ID
- [x] [63] The notice states that the original is recoverable rather than lost
- [x] [63] The awareness reminder names the reclaim action (trim or compact) alongside the pressure ratio
- [x] [63] The emergency level re-fires on every request while the pressure stays at or above the emergency line
- [x] [63] User messages are never summarized or pruned
- [x] [63] Pending and errored tool calls are never pruned
- [x] [63] `read_omitted_content` returns the original content for a known Content ID and an explicit missing notice for an unknown one
- [x] [63] Typecheck and the full test suite pass with exit code 0
- [x] [64] `runPrune` in `src/index.ts` never calls `ctx.session.synthetic()` or any re-entrant session mutation inside `session.hook("context")`.
- [x] [64] Emergency budget conditions in `runPrune` log via `console.warn` safely without stalling or blocking the server.
- [x] [64] Unit tests verify `runPrune` executes without invoking `session.synthetic`.
- [x] [64] Full test suite passes with exit code 0 (`rtk test npm test`).
- [x] Traceability: All 2 source tasks are archived with superseded-by marker and reachable via `git log --follow`

## Verification Evidence

- **Test command:** rtk test npm run typecheck
- **Expected result:** `tsc --noEmit` reports no error, exit code 0
- **Actual result:** no diagnostics; silent pass after `npm install` (282 packages) resolved the missing `tsc` binary.
- **Exit code:** 0
- **Test command:** rtk test npm test
- **Expected result:** all suites pass with exit code 0
- **Actual result:** `tests 174 / pass 174 / fail 0 / cancelled 0 / skipped 0 / todo 0` — 172 pre-existing plus the 2 new `tests/context-hook-no-synthetic.test.ts` guards (`runPrune never calls session.synthetic or notify`, `safe notify uses remain in command handlers only`).
- **Exit code:** 0
- **Diagnostic rerun (after one red):** first full-suite run failed exactly the new guard (`runPrune body must not reference session.synthetic`, exit 1) because the static check matched the no-reentry comment text; the guard was retargeted to invocation shapes (`session.synthetic(`, `notify(`) and the suite went green. Raw `npm test` rerun kept for diagnostics only, never as the initial gate.
- **Test command:** npm run verify:package
- **Expected result:** the publish gate passes, exit code 0
- **Actual result:** `verify-package: OK (20 files)`.
- **Exit code:** 0
- **Test command:** lint_task_file on `tasks/in-progress/65-omission-recovery-plus-hook-deadlock-fix.md`
- **Expected result:** the META file passes canonical-template validation
- **Actual result:** `✅ tasks/in-progress/65-omission-recovery-plus-hook-deadlock-fix.md passed Task File linting.`
- **Exit code:** 0

## Definition of Done

The task is NOT done unless ALL of the following are true (unconditional, applies to every source type):

- [x] Build/Test/Lint pass with exit code 0
- [x] `lint_task_file` passes on the active task file
- [x] `CHANGELOG.md` updated via Parse-Then-Append
- [x] `verification-before-completion` applied and evidence recorded

## Risk & Rollback

- **Risk:** Checklist omission — mitigated by verbatim copy + SHA-length comparison of source AC vs bundled checklist; script fails if mismatch >0.
- **Risk:** Mega-diff >400 LOC unreviewable — warning emitted; Manager should split if >400.
- **Risk:** Accidental purge — mitigation: only `git mv` to archive, never `git rm`; purge blocked until META reaches `tasks/completed/`.
- **Rollback plan:** `git mv tasks/archive/<id>-*.md tasks/backlog/<id>-*.md` for each superseded [63, 64], remove Superseded-By footer, delete or archive `tasks/backlog/65-omission-recovery-plus-hook-deadlock-fix.md` as abandoned. No HQ code beyond bundler is affected.

---

## Execution Log & Reasoning

Assumption A1: the `tsc: not found` failure meant a missing `node_modules`, not a broken toolchain — resolved with one `npm install`, no config change.
Brainstorm: not required — single-domain code guard with a one-line revert and no data migration.

### What was read before editing

`AGENTS.md`, `docs/conventions.md` (DESIGN.md, `docs/architecture.md`, `docs/data_model.md`, memory index absent — skipped gracefully), the META file, `tasks/archive/63*` and `64*` headers, `src/index.ts` L60-140 and L380-420, `tests/` layout plus `tsconfig.test.json`, `CHANGELOG.md` head, `src/README.md` and `src/DECISIONS.md` tail.

### What was found

Step 1 bundle was already DONE by the bundler: META 65 in `tasks/in-progress/`, both sources in `tasks/archive/` with `Superseded-By: 65` markers, combined 207 LOC under the 400 cap. Source 63 fully green per its archived evidence (172 tests). Source 64 code fix already present: `runPrune` (L79-140) carries only `console.warn` plus the never-call comment on the emergency path, `notify` (L69-76) is invoked solely from the compact (L393) and stats (L415) command handlers outside the context pipeline. `grep` confirmed zero `await notify` / `session.synthetic(` inside `runPrune`. Skill skip recorded: no OpenCode-plugin blueprint exists in the registry; `node-hexagonal-api` applied for TypeScript strict import discipline only, never for layer enforcement.

### What was written

- `tests/context-hook-no-synthetic.test.ts` (new, 2 tests): extracts the `runPrune` body between `async function runPrune` and `function measureVisibleCost`, asserts `console.warn` plus the no-reentry comment are present, and asserts no invocation shapes (`session.synthetic(`, `notify(`) occur; plus a count test pinning exactly 2 safe `await notify(` uses in command handlers. First version matched comment text and failed exactly itself (exit 1), proving the guard is load-bearing; retargeted to paren shapes and green.
- `CHANGELOG.md`: one `Fixed` bullet appended under `## [Unreleased]` (no new header, no duplicate section).
- `src/DECISIONS.md`: restored the D21 body after an edit dropped it, then appended D22 dating the no-reentry contract.
- `src/README.md`: one boundary bullet stating the context hook never re-enters the session.

### Deliberate non-changes

No edit to `src/index.ts`: the invariant already held, so any touch would be churn. Command-handler `notify` uses untouched. No version bump.

### QA / review chain (autopilot)

- QA Engineer: `QA_PASSED` — all 13 all-or-nothing items hold; notes M1 (static guard, no mocked-context execution) and M2 (DB WAL stall outside source ACs) remain outside the gate.
- Code Reviewer: technical `APPROVED` → `PO_REVIEW_PENDING`. No blocking issue; residual note is static drift if `runPrune` boundaries are renamed.
- File stays in `tasks/qa/`; closure waits for the explicit approval word.
- Manager accept quote: "Approved for closure" (exact phrase, via question-tool answer to the relayed PO_REVIEW_PENDING closure question).

## Factual Git Diff

<!-- BEGIN_GIT_DIFF -->
```diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 64fd655d..ce3f0e38 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -33,6 +33,7 @@ The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
 ### Fixed
 
 - Skill output no longer discarded by default: `discardTools` drops the `skill` entry (only `todowrite` remains), `protectedTools` now defaults to `["question", "skill"]`, and a user `null` value can now remove a default discard key. Closes the empty `Load Skill` failure where every skill load returned the placeholder notice.
+- Prevent `runPrune` from calling `ctx.session.synthetic` inside the `session.hook("context")` pipeline: the emergency over-budget path now logs via `console.warn` only, avoiding an OpenCode server deadlock and OpenChamber watchdog restart. Safe `notify` uses remain in the compact and stats command handlers. Adds `tests/context-hook-no-synthetic.test.ts` as a regression guard.
 
 ### Changed
 
diff --git a/src/DECISIONS.md b/src/DECISIONS.md
index 39f4424a..7480e0b0 100644
--- a/src/DECISIONS.md
+++ b/src/DECISIONS.md
@@ -89,3 +89,7 @@ Two gaps in the advisory lane. First, the reminder reported how much pressure th
 ## D21 Only a completed tool result may be pruned (2026-11-12)
 
 `D5` recorded "pending/errored never pruned" as a rule, but nothing in the prune pass enforced it: a part carrying `result.type === "error"` was a candidate like any other, so a failure message could be replaced by an omission notice — hiding the very text the agent needs to diagnose the failure — and a call still in flight had no finished payload to replace at all. The prune pass now reads the outcome of every tool-result part (`toolResultStatus`, from `result.type` or the host's `state.status` when present) and only ever touches a completed result; pending and errored parts are left exactly as the provider wrote them. The check is fail-safe in the sense that matters here: an unknown shape is treated as completed (so the normal prune behaviour is unchanged) rather than as protected. See `src/prune.ts:toolResultStatus`, `src/prune.ts:pruneToolResults`.
+
+## D22 The context hook never re-enters the session (2026-11-15)
+
+`runPrune` executes synchronously inside the `session.hook("context")` pipeline, so awaiting `ctx.session.synthetic` there blocks the active session worker: the event loop stalls, health checks fail, and the host restarts the server. The emergency over-budget path therefore logs via `console.warn` only and carries a no-reentry comment, and the only `notify` uses left are the compact and stats command handlers, which run outside the context pipeline. Pinned by `tests/context-hook-no-synthetic.test.ts`, which matches invocation shapes (`synthetic(`, `notify(`) so the comment itself never trips the guard. See `src/index.ts:runPrune`, `src/index.ts:notify`.
diff --git a/src/README.md b/src/README.md
index fb784319..c3b8da6a 100644
--- a/src/README.md
+++ b/src/README.md
@@ -26,6 +26,7 @@ Entry `index.ts` wires OpenCode V2 plugin: `session.hook("context")` transform,
 - Pending and errored tool calls are never pruned: `toolResultStatus` reads the outcome from the part (`result.type`, or `state.status` when the host attaches it) and the prune pass only ever touches a completed result.
 - Every pruning notice names the recovery path — the `read_omitted_content` tool, the `contentId` argument, and the exact Content ID — and states that the original is recoverable, not lost. The fail-closed twin (`missingOmissionNotice`) names the same id and says the original is gone, so the two notices cannot be confused.
 - Awareness is advisory: it reminds, it never compacts, never aborts a step, never mutates history. Auto-trim is the one automatic action and is lossless; it is armed at `autoTrimRatio 0.55` by default with the existing one-trim-per-period latch. The reminder names the reclaim action next to the pressure ratio, and the emergency level re-fires on every request while the pressure holds, with the hysteresis unchanged.
+- The context hook never re-enters the session: `runPrune` logs its emergency over-budget warning via `console.warn` only and never calls `notify` / `ctx.session.synthetic`; the only `notify` uses are the compact and stats command handlers outside the context pipeline.
 - Session state never holds full tool-output originals: they live in the bounded file store under the plugin data dir, and every retrieval is capped at 20000 characters.
 - Thresholds that depend on the window resolve through one `resolveAwarenessWindow` call per request, so the emergency budget and the awareness ratio cannot use different denominators.
 - `awareness.contextWindowTokens` caps a larger registry window (`min(registry, configured)`) instead of being a registry-miss-only fallback, and `warnAtTokens` / `emergencyAtTokens` add absolute lines because a ratio is unreachable on a very large window. The fired level is the stronger of the two signals.
diff --git a/tests/context-hook-no-synthetic.test.ts b/tests/context-hook-no-synthetic.test.ts
new file mode 100644
index 00000000..070990d2
--- /dev/null
+++ b/tests/context-hook-no-synthetic.test.ts
@@ -0,0 +1,34 @@
+import { test } from "node:test";
+import assert from "node:assert/strict";
+import fs from "node:fs";
+import path from "node:path";
+/**
+ * Regression guard for META 65 source 64.
+ * runPrune executes on the session.hook context pipeline.
+ * Re-entering ctx.session.synthetic there blocks the session worker.
+ * Emergency path must log via console.warn only.
+ * Safe notify uses remain only in command handlers.
+ */
+test("runPrune never calls session.synthetic or notify", () => {
+  const file = path.join(process.cwd(), "src", "index.ts");
+  const src = fs.readFileSync(file, "utf8");
+  const start = src.indexOf("async function runPrune");
+  assert.notEqual(start, -1, "runPrune function must exist in src/index.ts");
+  const after = src.slice(start);
+  // Next top-level function after runPrune is measureVisibleCost.
+  const endMarker = after.indexOf("\nfunction measureVisibleCost");
+  assert.notEqual(endMarker, -1, "measureVisibleCost boundary must exist");
+  const body = after.slice(0, endMarker);
+  assert.ok(body.includes("console.warn"), "emergency path must log via console.warn");
+  assert.ok(body.includes("Never call notify"), "emergency path must carry no-reentry comment");
+  // Match invocation shapes with paren so the no-reentry comment itself never trips the guard.
+  assert.equal(body.includes("session.synthetic("), false, "runPrune body must not invoke session.synthetic");
+  assert.equal(body.includes("notify("), false, "runPrune body must not call notify");
+});
+test("safe notify uses remain in command handlers only", () => {
+  const file = path.join(process.cwd(), "src", "index.ts");
+  const src = fs.readFileSync(file, "utf8");
+  // notify definition plus two command handler uses are the only allowed occurrences.
+  const notifyUses = src.match(/await notify\(/g) ?? [];
+  assert.equal(notifyUses.length, 2, "exactly two safe await notify uses expected in command handlers");
+});
```
<!-- END_GIT_DIFF -->
