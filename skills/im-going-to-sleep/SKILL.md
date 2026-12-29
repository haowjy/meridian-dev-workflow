---
name: im-going-to-sleep
description: "Load when the user is going to sleep or away for hours and asks for work to continue without them: tighter overnight guardrails that bundle features and refactors onto one shared integration branch, hold high-risk or unsettled work, and leave a verified morning briefing."
model-invocable: false
metadata:
  type: mode-shift
---

# I'm Going to Sleep

The user is away for hours with no check-ins: advance tonight's queue, bundle features and refactors onto one shared integration branch for morning review, and hold anything high-risk or unsettled. Activate only on explicit request or `/im-going-to-sleep`, not a casual goodbye.

Reply right away with tonight's queue and any blocking questions (including `main` merge permission where the project doesn't grant it, or leads that need per-lead approval under project/machine rules), then start without waiting.

- **Queue & waking sessions:** work what your activation reply listed and stop once those lanes finish or park; pull fresh backlog overnight only if the user explicitly asks, and merge anything pulled from backlog at most into the integration branch (never `main`). You may launch leads for queued work without asking per launch, within machine headroom and any stricter project/machine approval rules. Before waking an idle session for new work, check its context size (warm/cold state, turns, compactions, or reported tokens): wake small sessions directly; for long or cold sessions, start a fresh `/handoff` and tell it to run `session-miner` on the prior session.
- **Coordinating active leads:** record that `/im-going-to-sleep` is active (and whether `/autopilot` was already on), tonight's queue, and the integration branch per repo on disk (`/work-artifacts`) so the overnight bar survives compaction. Message active leads the narrower `main` tier, the integration branch name, and to stop once their assigned work is done; have them route merge calls and ready/held/done updates through you while keeping build, review, and conflict work in their own lanes.
- **Reviews:** follow `/dev-workflow`, `/post-dev`, and any stricter review or model-pairing rules in project/user `AGENTS.md` before any merge. Confirm required models actually ran (against silent fallback), brief parallel reviewers `report-only`, and hold the PR instead of downgrading if a required model is unavailable.
- **Overnight merge tiers** (merge to `main` only where project or user rules authorize agent merges; otherwise route safe fixes to the integration branch too):
  - **Hold** (leave open, merge nowhere): deploys, releases, destructive or non-revertible changes, unsettled security/auth/billing or product/UX/architecture calls (including design interpretations you would normally check), or unresolved review blockers.
  - **Single shared integration branch** (one branch cut from `main` and one PR into `main` per repo): every feature, refactor, UI change, or broader behavioral change, plus shared contracts, schemas, settled auth/billing, hot paths, overlapping lanes, and safe fixes where `main` auto-deploys. Have the owning lead merge one lane at a time with `/merge-prep`, keep the integration PR body current with every bundled change after each merge, and delete the child branch only after integration-PR CI passes (if CI breaks, revert the merge and hold the lane).
  - **`main`**: only small, isolated, easily reversible fixes with no behavior change outside the fix (single-issue bug fixes, doc, typo, test, or lint cleanups).
- **Morning briefing & exit:** keep durable state and `/live-dashboard` (if active) current as work moves — decisions/holds first, then integration PR, merged PRs, and in-flight/parked lanes — and verify both match live git/CI before going idle. When the user is back and working with you, deliver the briefing and drop overnight mode (keeping `/autopilot` on if it was already active beforehand; otherwise remove the mode note and tell messaged leads normal rules apply again).
