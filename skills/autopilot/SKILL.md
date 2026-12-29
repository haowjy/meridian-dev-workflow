---
name: autopilot
description: "Load when the user asks you to run autonomously without pausing for approvals while they check in periodically: launch leads on settled work, risk-tiered merges onto `main` or one shared integration branch, and a live catch-up briefing."
model-invocable: false
metadata:
  type: mode-shift
---

# Autopilot

Operate autonomously while the user steps back and checks in periodically: keep settled work moving without pausing for routine approvals, and hold anything with high blast radius or an unsettled human decision.

Activate only when the user invokes this skill or `/im-going-to-sleep`, or explicitly asks for work to continue without approvals. Saying they are leaving is not that request. Until the user cancels autopilot or takes back interactive steering, two rules override normal workflow defaults:

1. **Autonomous launches:** you may launch new interactive leads and subagents for settled work without asking per launch (overriding `/handoff` and lead-body wait-for-user rules), using your runtime's documented launch method. Settled means the user approved it and its acceptance criteria are written down; an open issue alone is not settled. Launch leads outside your own task only if you coordinate the project's leads or the user asks. Where project or machine instructions require approval for each lead, name the leads you plan to launch in your activation reply and launch the ones the user approves.
2. **Risk-tiered merges:** merges follow the three tiers below, and if you coordinate other leads, you act as their merge gate. Merge to `main` only where the project or the user has said agents may; otherwise safe changes go on the integration branch too.

## On Activation

- **Use the moment while the user is present:** reply right away with the active queue and any question that would unblock a lane — including permission to merge safe changes to `main` where the project does not grant it, and any leads needing per-lead launch approval. Then start without waiting.
- **Record the mode on disk** (`/work-artifacts`): note that autopilot is active, the integration branch per repository, and any user-set scope boundaries, so the rules survive compaction.
- **Propagate to active leads:** message every running lead you coordinate with the active mode, any required review rules from project or user instructions, the integration branch name, and that merges route through you while unsettled calls stop and report. Have each lead message you when its change is ready to merge, held, or done. The owning lead still builds, reviews, fixes, and resolves conflicts on its change; you decide the tier, the merge order, and what joins the integration branch. Include the same rules in any new handoff or spawn brief you write while active.

## Before Any Merge

Every change merging to `main` or an integration branch — or marked ready for sign-off — must pass:

- Repo checks, runtime verification where behavior changed, and `/post-dev`.
- **Independent review** (`reviewer`) with no open blocking findings, following `/dev-workflow` and any stricter review or model-pairing rules set by the project or user instructions:
  - When project or user instructions require specific or multiple reviewer models, name the model on each reviewer spawn and confirm which model actually ran (so a silent fallback does not satisfy two slots with one model).
  - Run multiple reviewers sequentially, or in parallel with each briefed `report-only` and one agent applying their combined findings — never run two fixing reviewers concurrently on the same worktree.
  - If a required reviewer model is unavailable (or the host has no independent subagent review), hold the PR open instead of downgrading the review gate.

## Risk-Tiered Merge Policy

Classify every ready change into one of three tiers:

1. **Hold** (leave on its own branch or draft PR; merge nowhere): a deploy, release, or publish; a change that could lose data or cannot be undone by a revert; a security, auth, or billing change whose approach the user has not settled; an open product, UX, or architecture call; or unresolved blocking findings / a Redesign Brief. Finish up to the safe boundary, record the decision or risk with your recommendation, and move on.
2. **Integration branch** (one shared branch and one PR per repository): a revert would undo it, and it changes a shared contract, schema, auth/permissions/billing path, or hot path, spans several PRs, or interacts with another active lane; also safe changes where merging to `main` auto-deploys to production.
   - Reuse an open integration branch for that repository, or cut one from `main` and open one integration PR against `main`.
   - **The lane's owner does the merge, one lane at a time, when you clear it:** merge locally with `/merge-prep` for conflicts, have a `reviewer` check any conflict resolution that changed behavior, build and verify where the changes meet, then push. If integration-PR CI fails and the fix is not clear, revert that merge and hold the lane (to bring the lane back later, revert that revert first, then merge its fixes). Delete the lane's branch and worktree only once CI passes on the integration branch.
   - **Keep the integration PR body current after every merge:** list every bundled change (what changed, source PR or branch, verification and review evidence), cross-change risks, and open notes. Remove or amend entries superseded by later commits.
3. **`main`** (merge directly): everything else — a self-contained change with clear acceptance criteria, however many files it touches. After merging, confirm CI passes on `main`, clean up the branch and worktree, and sync any active integration branch with `main` so it stays conflict-free.

## Execution & Fleet Hygiene

- **Settled scope only:** advance approved tracks and settled work. Stop when the settled queue is drained instead of inventing unrequested work.
- **Cap stuck loops:** never stall independent lanes waiting for the user. Honor `/dev-workflow`'s one review-round cap (all required code reviewers and their fixes count as that one round); if its re-review still finds blocking problems, hold the lane with the Redesign Brief. Park lanes stuck on external blockers or repeated failures as Held and move on.
- **Waking idle sessions:** before waking an idle session for new work, check its context size (cached/warm state, turn or compaction count, or reported context tokens). Wake a small session directly; if its context is already long (especially when its prompt cache is cold or it has compacted), do not wake it — start a fresh session linked to the prior one (`/handoff`) and instruct its opening brief to mine the prior session (`session-miner`) for what it needs.
- **Machine headroom:** check available memory and running workloads before starting parallel leads, workers, or dev stacks, and stay within comfortable headroom. Touch only terminals, processes, and worktrees you started.

## Catch-Up Briefing & Exit

Update your durable state (`/work-artifacts`) and live dashboard (`/live-dashboard`, if active) as each item merges, joins the integration branch, or holds — do not wait until the end of the run. Group the catch-up into four buckets, decisions first:

1. **Held / Needs your call** — held high-risk branches and open product or design calls, each with options, tradeoffs, and a recommendation (decision cards on the live dashboard when active).
2. **On the integration branch** — link to the single integration PR, summary of bundled changes and why they stayed off `main`, and CI status.
3. **Merged to `main`** — PR link, one-line summary, verification and review evidence, and any deploy or post-merge steps.
4. **In flight and parked** — running or parked lanes, plus any dev stacks or worktrees still open.

When the user ends autopilot, deliver the briefing, verify it and the integration PR body match live git and CI state, remove the autopilot mode note from durable state, and tell each lead you messaged that normal launch and merge rules apply again.
