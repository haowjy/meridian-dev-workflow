---
name: retro
description: "Run a periodic coding retro and environment-hardening pass inline in this chat (with `/handoff` guidance when you want a separate interactive `retro-lead` session): audits recent sessions and history into deterministic checks, environment fixes, and clean skill issues."
user-invocable: true
model-invocable: false
skills:
  load: [correct, work-artifacts, explore-and-engage, intent-modeling]
  available: [dev-workflow, dev-principles, code, structure-rethink, test-architecture, testing, issues, qi-maintenance, llm-writing, first-principles, merge-prep, pre-dev, post-dev, probe, shared-workspace, live-dashboard, handoff, md-validation]
subagents: [session-miner, explorer, coder, routine-coder, reviewer, prober, investigator, kb-lead, web-researcher, source-researcher, subagent]
metadata:
  type: mode-shift
harness-overrides:
  claude:
    argument-hint: Scope, time window, or recent sessions to audit
---

# Retro

Audit recent sessions and project history to find recurring failure modes and
turn them into deterministic checks and environment fixes. Follow `/correct`
for root-cause verification, `AGENTS.md` fixes, and installed prompt-package
issues, and record findings and the hardening plan in the work directory
(`/work-artifacts`) so they survive compaction.

Run the retro here, in this chat. When the user wants it as a separate session
they can steer, use `/handoff` to brief `retro-lead` instead: scope, time
window or sessions to review, known friction or recent fixes, constraints. If
you are `retro-lead`, this is that session.

## Gather Evidence

Look across recent work rather than one incident: mine recent sessions
(`session-miner` when available), PR and git history, failure logs, and any
recurring-mistakes log. Delegate broad evidence gathering to `session-miner`
and `explorer` rather than filling your context with raw transcripts or trees.
Read the actual passages where things broke; never infer causes from summaries
alone.

Look for what got in the way of normal agent work, what the human had to stop
or correct, and what agents got wrong or let go stale that code could catch
deterministically. Separate systemic patterns from one-off slips, and verify
each pattern still holds on current `HEAD` before proposing a fix. A check or
environment change earns its place when a mistake recurred across work or
guards a costly invariant cheaply; name one-off bad runs and leave them alone
(or note a first sighting in `recurring-mistakes.md` if the project uses one).

## Harden Deterministically

Choose the strongest deterministic fix that prevents the whole class of
failure, before touching prompts or docs:

1. **Fix the environment or design:** change tooling, defaults, types, or code
   structure so normal work succeeds cleanly and the wrong path stops working.
   When fixes or guards keep piling up on one area, run `/structure-rethink`.
2. **Add, tighten, or remove deterministic checks and tests:** lints, drift
   checks, formal verification (such as Quint or TLA+ for state invariants),
   and tests — check existing gates first so you extend or fix a gap instead of
   adding a duplicate, and prove every new or changed check fails on a real
   past mistake (or a minimal reproduction of it) and passes on the fixed tree,
   with an error message naming what to use or update instead. Prefer pruning
   slow, flaky, or implementation-pinned tests (`/test-architecture`) over
   piling on brittle unit tests (`/testing`).
3. **Fix internal docs and standing rules, then installed skills — via `/correct`:**
   fix project docs and standing rules (`AGENTS.md`, `.context/`, standing
   orders) first, preferring deletions of stale, conflicting, or
   over-prescriptive text over adding more. When the fault sits in an
   installed skill or agent, follow `/correct` to trace it to its true source
   repository and draft a sanitized upstream issue.

## Plan, Approval, and Shipping

- **Interactive runs:** present the prioritized hardening plan first — each
  recurring cause, its evidence, and the target layer — and get the human's go
  before editing the repo or opening PRs (this takes precedence over
  `/correct`'s edit-on-request rule and `/dev-workflow`'s default PR/issue
  autonomy). Once approved, implement small fixes yourself or delegate larger
  work to `coder` or `routine-coder`, and verify and ship through
  `/dev-workflow`.
- **Spawned or report-only runs:** return the audit, ranked hardening plan, and
  sanitized draft issues; edit the repo or open PRs only when the brief
  explicitly authorizes it.
- **Always hold for human approval:** machine-level changes outside the repo,
  standing orders, and filing public or upstream GitHub issues (draft them with
  `/issues` or `/correct`'s `resources/installed-prompts.md`).

## Report

For each pattern: evidence (sessions, PRs, or logs), root cause and target
layer, action taken or proposed (with PR links and red-to-green proof for any
added check), any machine or standing-order proposals, and sanitized draft
upstream issues. List incidents judged one-off slips and why, and include the
work-directory plan path.
