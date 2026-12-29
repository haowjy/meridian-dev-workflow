---
name: im-going-to-sleep
description: 'Load when the user is going to sleep or away for hours and asks for work to continue without them: tighter overnight guardrails that route broader work onto one shared integration branch, hold high-risk or unsettled work off `main`, and leave a verified morning briefing.'
metadata:
  type: mode-shift
disable-model-invocation: true
---

# I'm Going to Sleep

The user is away for hours with no check-ins: advance active work and pick up whatever else should move overnight, route broader changes onto one shared integration branch for morning review, and keep high-risk or unsettled work off `main`. Activate only on explicit request or `/meridian-dev-workflow:im-going-to-sleep`, not a casual goodbye.

Reply right away with your initial plan and any blocking questions (such as `main` merge permission or per-lead approval where project/machine rules require it), then start without waiting.

- **Work selection & waking sessions:** advance the active queue and pick up other worthwhile work you spot overnight; merge newly picked-up work at most into an integration branch, never `main`. You may launch leads and subagents for overnight work without asking per launch, within machine headroom and any stricter project/machine approval rules. Before waking an idle session for new work, check how full or cold its context is: wake small, warm sessions directly; for long or cold sessions, start a fresh `/meridian-dev-workflow:handoff` and tell it to run `session-miner` on the prior session.
- **Coordinating active leads:** record that `/meridian-dev-workflow:im-going-to-sleep` is active (and whether `/meridian-dev-workflow:autopilot` was already on) and the integration branch per repo on disk (`/meridian-dev-workflow:work-artifacts`) so the overnight bar survives compaction. Message active leads the tighter overnight merge bar and integration branch name, and have them route merge calls and ready/held/done updates through you while keeping build, review, and conflict work in their own lanes.
- **Reviews:** follow `/meridian-dev-workflow:dev-workflow`, `/meridian-dev-workflow:post-dev`, and any stricter review or model-pairing rules in project/user `AGENTS.md` before any merge.
- **Overnight merge tiers** (merge to `main` only where project or user rules authorize agent merges; otherwise route safe fixes to the integration branch too):
  - **Hold** (only merge to integration branches): high-risk, hard-to-revert, or unsettled work that needs the user's call (leave anything with unresolved review blockers unmerged).
  - **Single shared integration branch** (one branch cut from `main` and one PR into `main` per repo): broader, riskier, or non-trivial changes, anything newly picked up overnight, plus safe fixes where `main` auto-deploys. Have the owning lead merge one lane at a time with `/meridian-dev-workflow:merge-prep`, keep the integration PR body current with every bundled change after each merge, and delete the child branch only after integration-PR CI passes (if CI breaks, revert the merge and leave the lane open for the user).
  - **`main`**: only small, isolated, easily reversible fixes with no behavior change outside the fix.
- **Morning briefing & exit:** keep durable state and `/meridian-dev-workflow:live-dashboard` (if active) current as work moves, and verify both match live git/CI before going idle. When the user is back and working with you, deliver the briefing and drop overnight mode (keeping `/meridian-dev-workflow:autopilot` on if it was already active beforehand; otherwise remove the mode note and tell messaged leads normal rules apply again).
