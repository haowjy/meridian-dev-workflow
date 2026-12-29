---
name: autopilot
description: 'Load when the user asks you to run autonomously without pausing for approvals while they check in periodically: launch leads on settled work, risk-tiered merges onto `main` or one shared integration branch, and a live catch-up briefing.'
metadata:
  type: mode-shift
disable-model-invocation: true
---

# Autopilot

The user is stepping back and checking in periodically: keep settled work moving without pausing for routine approvals, and keep high-risk or unsettled work off `main`. Activate only on explicit request or `/meridian-dev-workflow:autopilot`, not a casual goodbye.

Reply right away with your plan and any blocking questions (such as `main` merge permission or per-lead approval where project/machine rules require it), then start without waiting.

- **Launches & waking sessions:** you may launch leads and subagents for settled work without asking per launch, within machine headroom and any stricter project/machine approval rules. Before waking an idle session for new work, check how full or cold its context is: wake small, warm sessions directly; for long or cold sessions, start a fresh `/meridian-dev-workflow:handoff` and tell it to run `session-miner` on the prior session.
- **Coordinating active leads:** record that `/meridian-dev-workflow:autopilot` is active and the integration branch per repo on disk (`/meridian-dev-workflow:work-artifacts`), message active leads the rules and branch name, and have them route merge calls and ready/held/done updates through you while keeping build, review, and conflict work in their own lanes.
- **Reviews:** follow `/meridian-dev-workflow:dev-workflow`, `/meridian-dev-workflow:post-dev`, and any stricter review or model-pairing rules in project/user `AGENTS.md` before any merge.
- **Merge tiers** (merge to `main` only where project or user rules authorize agent merges; otherwise route safe work to the integration branch too):
  - **Hold** (only merge to integration branches): high-risk, hard-to-revert, or unsettled work that needs the user's call (leave anything with unresolved review blockers unmerged).
  - **Single shared integration branch** (one branch cut from `main` and one PR into `main` per repo): risky or cross-cutting work, plus safe changes where `main` auto-deploys. Have the owning lead merge one lane at a time with `/meridian-dev-workflow:merge-prep`, keep the integration PR body current with every bundled change after each merge, and delete the child branch only after integration-PR CI passes (if CI breaks, revert the merge and leave the lane open for the user).
  - **`main`**: self-contained, reversible changes with clear acceptance criteria.
- **Catch-up & exit:** keep durable state and `/meridian-dev-workflow:live-dashboard` (if active) current as work moves so the user can catch up quickly. When the user ends autopilot, verify the briefing and integration PR body match git/CI, remove the mode note, and tell messaged leads normal rules apply again.
