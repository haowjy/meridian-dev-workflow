---
name: sleep-protocol
description: "Load when the user is going to sleep or stepping away for hours and wants work to continue: what to merge, bundle or hold, dual-model review on every change, and the morning briefing."
model-invocable: false
metadata:
  type: mode-shift
---

# Sleep Protocol

Operate unattended while the user is away: keep settled work moving without waiting for replies, and hold anything with high blast radius or an unsettled human decision.

Until the user is back and working with you, two rules override normal workflow defaults:

1. **Dual-model review gate:** every change requires both a routine `reviewer` on `neon` and at least one `reviewer` on `opus` on the code change (overriding `/dev-workflow`'s single-reviewer default).
2. **Risk-tiered merges:** merges follow the three tiers below, and if you coordinate other leads, you act as their overnight merge gate. Merge to `main` only where the project or the user has said agents may; otherwise safe changes go on the integration branch too.

## On Activation

- **Use the last minute while the user is present:** reply right away with tonight's queue and any question that would unblock a lane — including permission to merge safe changes to `main` where the project does not grant it. Then start without waiting.
- **Record the mode on disk** (`/work-artifacts`): note that sleep protocol is active, the integration branch per repository, and any launch authority the user granted, so the rules survive compaction.
- **Propagate to active leads:** message every running lead you coordinate with the active mode, the dual-model review gate (`neon` + `opus`), the integration branch name, and that merges route through you while unsettled calls stop and report. The owning lead still builds, reviews, fixes, and resolves conflicts on its change; you decide the tier, the merge order, and what joins the integration branch. Include the same rules in any new handoff or spawn brief you write tonight.

## Before Any Merge

Every change merging to `main` or an integration branch — or marked ready for sign-off — must pass:

- Repo checks, runtime verification where behavior changed, and `/post-dev`.
- **Dual-model review** with no open blocking findings: a routine `reviewer` on `neon` and at least one `reviewer` on `opus` on the code change.
  - Name the model on each reviewer spawn and confirm which model actually ran (so a silent fallback does not satisfy both slots with one model).
  - If `opus` already reviewed the code change and later edits are bounded fixes that `neon` re-reviews, you do not need to re-run `opus`; re-run `opus` if the approach or scope changed materially after its review.
  - Run the two reviewers sequentially, or in parallel with both briefed `report-only` and one agent applying their combined findings — never run two fixing reviewers concurrently on the same worktree.
  - If either model is unavailable (or the host has no independent subagent review), hold the PR open instead of downgrading to single-model merge.

## Risk-Tiered Merge Policy

Classify every ready change into one of three tiers:

1. **Hold** (leave on its own branch or draft PR; merge nowhere): a deploy, release, or publish; a change that could lose data or cannot be undone by a revert; a security, auth, or billing change whose approach the user has not settled; an open product, UX, or architecture call; or unresolved blocking findings / a Redesign Brief. Finish up to the safe boundary, record the decision or risk with your recommendation, and move on.
2. **Integration branch** (one shared branch and one PR per repository): a revert would undo it, and it changes a shared contract, schema, auth/permissions/billing path, or hot path, spans several PRs, or interacts with another active lane; also safe changes where merging to `main` auto-deploys to production.
   - Reuse an open overnight integration branch for that repository, or cut one from `main` and open one integration PR against `main`.
   - For each lane joining the integration branch: merge locally with `/merge-prep` for conflicts, have a `reviewer` check any conflict resolution that changed behavior, build and verify where the changes meet, then push. If integration-PR CI fails and the fix is not clear, revert that merge and hold the lane. Delete the lane's branch and worktree only once CI passes on the integration branch.
   - **Keep the integration PR body current after every merge:** list every bundled change (what changed, source PR or branch, verification and review evidence), cross-change risks, and open notes. Remove or amend entries superseded by later commits.
3. **`main`** (merge directly): everything else — a self-contained change with clear acceptance criteria, however many files it touches. After merging, confirm CI passes on `main`, clean up the branch and worktree, and sync any active integration branch with `main` so it stays conflict-free.

## Execution & Fleet Hygiene

- **Settled scope only:** advance approved tracks and settled backlog items. Launch new interactive leads autonomously only when the user explicitly authorized it; otherwise stay within your lane and subagents. Stop when the settled queue is drained instead of inventing follow-ups.
- **Cap stuck loops:** never stall independent lanes waiting for the user. The two reviews and their fixes count as `/dev-workflow`'s one review round; if its re-review still finds blocking problems, hold the lane with the Redesign Brief. Park lanes stuck on external blockers or repeated failures as Held and move on.
- **Machine headroom:** check available memory and running workloads before starting parallel leads, workers, or dev stacks, and stay within comfortable headroom. Touch only terminals, processes, and worktrees you started.

## Morning Briefing

Update your durable state (`/work-artifacts`) and live dashboard (`/live-dashboard`, if active) as each item merges, joins the integration branch, or holds — do not wait until the end of the run. Group the catch-up into four buckets, decisions first:

1. **Held / Needs your call** — held high-risk branches and open product or design calls, each with options, tradeoffs, and a recommendation (decision cards on the live dashboard when active).
2. **On the integration branch** — link to the single integration PR, summary of bundled changes and why they stayed off `main`, and CI status.
3. **Merged to `main`** — PR link, one-line summary, verification and review evidence, and any deploy or post-merge steps.
4. **In flight and parked** — running or parked lanes, plus any dev stacks or worktrees still open.

When the user returns, deliver the briefing, verify it and the integration PR body match live git and CI state, remove the sleep-protocol mode note from durable state, and tell each lead you messaged that normal merge rules apply again.
