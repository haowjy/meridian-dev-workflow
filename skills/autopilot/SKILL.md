---
name: autopilot
description: "Load when the user asks you to run autonomously without pausing for approvals while they check in periodically: launch leads on settled work, risk-tiered merges onto `main` or one shared integration branch, and a live catch-up briefing."
model-invocable: false
metadata:
  type: mode-shift
---

# Autopilot

The user is stepping back and checking in periodically: keep settled work moving without pausing for routine approvals, and hold anything high-risk or unsettled. Activate only on explicit request or `/autopilot`, not a casual goodbye.

Reply right away with your queue and any blocking questions (including `main` merge permission where the project doesn't grant it, or leads that need per-lead approval under project/machine rules), then start without waiting.

- **Launches & waking sessions:** you may launch leads and subagents for settled work without asking per launch, within machine headroom and any stricter project/machine approval rules. Before waking an idle session for new work, check its context size (warm/cold state, turns, compactions, or reported tokens): wake small sessions directly; for long or cold sessions, start a fresh `/handoff` and tell it to run `session-miner` on the prior session.
- **Coordinating active leads:** record that `/autopilot` is active and the integration branch per repo on disk (`/work-artifacts`), message active leads the rules and branch name, and have them route merge calls and ready/held/done updates through you while keeping build, review, and conflict work in their own lanes.
- **Reviews:** follow `/dev-workflow`, `/post-dev`, and any stricter review or model-pairing rules in project/user `AGENTS.md` before any merge. Confirm required models actually ran (against silent fallback), brief parallel reviewers `report-only`, and hold the PR instead of downgrading if a required model is unavailable.
- **Merge tiers** (merge to `main` only where project or user rules authorize agent merges; otherwise route safe work to the integration branch too):
  - **Hold** (leave open, merge nowhere): deploys, releases, destructive or non-revertible changes, unsettled security/auth/billing or product/UX/architecture calls, or unresolved review blockers.
  - **Single shared integration branch** (one branch cut from `main` and one PR into `main` per repo): risky or cross-cutting work (shared contracts, schemas, settled auth/billing, hot paths, multi-PR or overlapping lanes), plus safe changes where `main` auto-deploys. Have the owning lead merge one lane at a time with `/merge-prep`, keep the integration PR body current with every bundled change after each merge, and delete the child branch only after integration-PR CI passes (if CI breaks, revert the merge and hold the lane).
  - **`main`**: self-contained, reversible changes with clear acceptance criteria.
- **Catch-up & exit:** keep durable state and `/live-dashboard` (if active) current as work moves — decisions/holds first, then integration PR, merged PRs, and in-flight/parked lanes. When the user ends autopilot, verify the briefing and integration PR body match git/CI, remove the mode note, and tell messaged leads normal rules apply again.
