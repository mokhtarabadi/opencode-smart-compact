# Task 66: Fix audit findings (medium): auto-trim latch, applySummaries rollback, omission id safety

**File:** `tasks/completed/66-fix-audit-findings-medium.md`
**Source:** manager
**Type:** bug
**Status:** closed
**Finished:** 2026-11-27T11:50:45Z
**Submitted:** 2026-11-27T11:39:54Z
**Started:** 2026-11-27T11:36:56Z

## Goal

Resolve the three medium-severity findings from the code-search audit issue: (1) `runAwareness` auto-trim latch can get stuck on a stale `autoTrimLastRatio`; (2) `applySummaries` mutates messages in place with no rollback on partial failure; (3) `omissions.ts` path-safety for the `id` argument (empty-after-sanitize collapses to `.txt`, non-deterministic cap eviction on mtime ties).

## Manager's Notes

Issue: https://github.com/mokhtarabadi/opencode-smart-compact/issues/1. Fix medium items first. Autopilot locked.

## Local TODOs

- [x] Fix auto-trim latch clear condition in src/index.ts
- [x] Wrap summaries pass in try/catch in context hook
- [x] Reject empty-sanitized omission id and deterministic cap sort in src/omissions.ts
- [x] Run typecheck and tests
- [x] Update CHANGELOG

## Acceptance Criteria

- [x] Auto-trim latch clears whenever ratio < trimResetLine regardless of field presence
- [x] Summaries pass failure emits console.warn and does not break the hook
- [x] Empty omission id throws or returns undefined; cap sort deterministic
- [x] npm test passes

## Verification Evidence

- **Test command:** rtk test npm test
- **Expected result:** all tests pass
- **Actual result:** typecheck exit 0; 178 tests pass, 0 fail
- **Exit code:** 0

## Definition of Done

- [x] Build/Test/Lint pass with exit code 0
- [ ] `lint_task_file` passes on the active task file
- [x] `CHANGELOG.md` updated via Parse-Then-Append
- [x] `testing-verification` applied and evidence recorded

## Risk & Rollback

- **Risk:** Changing latch condition may alter state persistence frequency.
- **Rollback plan:** Revert edits to src/index.ts and src/omissions.ts.

---

## Execution Log & Reasoning

- QA rejected first pass: F1 partial mutation, F2 unguarded applyOmissions throw, F3 unconditional dirty, F4 locale-dependent sort.
- Applied hotfix: snapshot/restore around applySummaries and applyOmissions; latch only dirties when previously set; cap sort code-unit compare.
- Added regression tests for empty omission id, locale-independent sort, latch dirty, hook snapshot restore.
- Verification: npm run typecheck exit 0; npm test 178 pass.

## Factual Git Diff

<!-- BEGIN_GIT_DIFF -->
**Factual Git Diff:** Stored in Commit Hash: `4f7445e5e60c6751392e8b650a48779241ce00a1`
<!-- END_GIT_DIFF -->
