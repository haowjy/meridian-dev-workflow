---
name: retro
description: "Use for a periodic coding retro across recent sessions, fixes, and failures: turns recurring agent friction, human corrections, and drift into deterministic environment fixes, lints, drift checks, and formal verification instead of unit-test or prompt bloat."
user-invocable: true
model-invocable: false
metadata:
  type: mode-shift
harness-overrides:
  claude:
    argument-hint: Scope, time window, or recent sessions to audit
---

# Retro

Audit recent sessions and project history to find recurring failure modes and
turn them into deterministic checks and environment fixes. Follow `/correct`
(load it if it isn't already loaded) for root-cause verification, `AGENTS.md`
fixes, and installed prompt-package issues.

## Gather Cross-Session Evidence

Look across recent work rather than one incident: mine recent sessions
(`session-miner` when available), bug-fix PRs, reverts, review comments,
check-failure logs, and the project's recurring-mistakes log if it keeps one.
Read the actual passages where things broke; never infer causes from summaries
alone.

Hunt three signals:

- **Environment and tool friction:** what got in the way of agents doing normal
  work — broken `PATH` or shell defaults, `.env` overrides, flaky or slow
  scripts, unclear CLI failures, or workspace traps.
- **Human pushback and unwanted behavior:** what the human had to stop, undo,
  or correct across sessions.
- **Preventable mistakes and drift:** what agents got wrong or let go stale —
  outdated docs, config, or references, broken state invariants, or repeated
  bug classes that an automated check could have caught.

Separate systemic patterns from one-off slips, and verify each pattern still
holds on current `HEAD` before proposing a fix. A check or environment change
earns its place when a mistake recurred across work or guards a costly
invariant cheaply; name one-off bad runs and leave them alone (or note a first
sighting in `recurring-mistakes.md` if the project uses one).

## Harden Down the Determinism Ladder

Choose the strongest deterministic fix that prevents the whole class of
failure, before touching prompts or tests:

1. **Remove the trap or wrong path:** fix the environment, scripts, defaults,
   or code architecture so normal work succeeds cleanly and the wrong way stops
   working — one owner per piece of state, one supported path per task, strict
   types or schemas. When fixes or guards keep piling up on one area, run
   `/structure-rethink`.
2. **Add or tighten deterministic checks:** custom lints, local or CI drift
   checks that flag stale or outdated files and references, or formal
   verification (such as Quint or TLA+ models where state-machine invariants
   keep breaking) — check existing gates first so you extend or fix a gap
   instead of adding a duplicate. Prove every new or changed check fails on a
   real past mistake (or a minimal reproduction of it) and passes on the fixed
   tree, with an error message naming what to use or update instead.
3. **Cut weak verification instead of adding unit tests:** don't answer
   recurring mistakes by piling on brittle unit tests (`/testing`). When slow,
   flaky, or implementation-pinned tests are part of the friction, prune them
   with `/test-architecture`.
4. **Fix prompts or docs last — via `/correct`:** prefer deleting stale,
   conflicting, or over-prescriptive rules over adding new ones, and handle
   installed prompt-package faults and upstream issues through `/correct`.

## Plan, Approval, and Shipping

- **Interactive runs:** present the prioritized hardening plan first — each
  recurring cause, its evidence, and the exact layer of the proposed fix — and
  get the human's go before editing the repo or opening PRs (this takes
  precedence over `/correct`'s edit-on-request rule and `/dev-workflow`'s
  default PR/issue autonomy). Ship approved repo changes through
  `/dev-workflow`.
- **Spawned or report-only runs:** return the audit, ranked hardening plan, and
  sanitized draft issues; edit the repo or open PRs only when the brief
  explicitly authorizes it.
- **Always hold for human approval:** machine-level changes outside the repo
  (`PATH`, package managers, harness config), standing orders, and filing
  public or upstream GitHub issues (draft them with `/issues` or `/correct`'s
  `resources/installed-prompts.md`).

## Report

For each pattern: evidence (sessions, PRs, or failure logs), root cause and
target layer, action taken or proposed (with PR links and red-to-green proof
for any added check), any machine or standing-order proposals, and sanitized
draft upstream issues. List incidents judged one-off slips and why.
