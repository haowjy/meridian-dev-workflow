---
name: dev-workflow
description: 'Load for the lifecycle of a code change, from the plan to the merged PR: keep going and when to stop, verify, failing tests, review rounds, merges and rebases, early knowledge capture, commits, the PR, and branch cleanup.'
metadata:
  type: reference
user-invocable: false
---
Load these skills before starting, unless they are already in your context: /meridian-dev-workflow:intent-modeling, /meridian-dev-workflow:explore-and-engage.

# Dev Workflow

Where a named agent isn't available, do its job yourself in a separate pass:
`/meridian-dev-workflow:review` for `reviewer`, `/meridian-dev-workflow:probe` for `prober`, `/meridian-dev-workflow:diagnose` for
`investigator`.

## Plan

Account for the earlier work on the subject first (`/meridian-dev-workflow:explore-and-engage`),
then write the plan into the work directory.

Several problems in one area usually point to one design flaw: find what
in the underlying design produces all of them — and what else shares the
same cause — before fixing symptoms one by one.

Settle the structure in the plan before any code: where the change lands,
what it adds or moves, and the refactors in the existing code that would
shrink it. Put those refactors first: found now, a simpler structure is a
refactor; after the code exists, it's a rewrite. When the plan adds a
module, contract or data format that other code will depend on, have a
`reviewer` review it against the code it lands in.

Then run `/meridian-dev-workflow:pre-dev` before the first source edit.

## Keep Going

Keep moving until the requested outcome is implemented, verified, and shipped
(or ready for the human to merge). A spawn returning is not a stopping point:
fold its findings in, decide the next step, and continue. Where the brief
leaves something unclear, write the call you made and its reason in the work
directory, keep going, and at the end tell the user those calls and ask only
what stays open (`/meridian-dev-workflow:explore-and-engage`).

Worktrees, installs, commits, pushes, PRs, merges the project allows, issues,
knowledge capture, doc and comment fixes, and work already approved need no
permission: do them. Only these go to the human, now: a product decision the
project's principles and their earlier decisions leave open, a departure from
an instruction they gave for this work (`/meridian-dev-workflow:intent-modeling`), and a merge the
project reserves for a human or doesn't authorize agents to do
(`resources/ship.md`); meanwhile work on what doesn't depend on it. A project
can narrow or widen this in its instructions.

Stop early only for: (a) a problem patching won't fix, escalated as a Redesign
Brief (`/meridian-dev-workflow:review` `resources/redesign-escalation.md`), (b) a blocker you
cannot clear yourself.

## Verify

Whoever writes the code exercises each way it could fail on the real system
(`/meridian-dev-workflow:testing`); read its report for what it left unverified. Run the full
suite on the commit you send to review and on the commit you ship; passing
unit tests never show the change works.

When tests fail, decide whether the behavior broke, the test went stale, or
the test sits at the wrong tier (`/meridian-dev-workflow:testing`) before changing either the
code or the test.

## Review

Once the whole feature is built, go back over the branch before its
review: reread what the human said and observed while it was built and
group the fixes that share a cause. When fixes piled up on one area or the
same kind of mistake came back, run `/meridian-dev-workflow:structure-rethink` on that area. Quick
fixes made while iterating are material for this pass, not the final shape.
Then run its review per `resources/reviewers.md`, and prepare `/meridian-dev-workflow:post-dev` while it runs.

## Merges and Rebases

When you hand off a merge or rebase, attach `/meridian-dev-workflow:merge-prep`, skim the PRs
being merged in, and tell the agent what matters from each side and where they could overlap:

## Knowledge Capture

`/meridian-dev-workflow:post-dev` captures knowledge once the review fixes land. Spawn `sweeper`
earlier when a choice is made and the work will pause across sessions.

## Commit Discipline

Commit each self-contained change after the focused checks that cover its risks.

## Ship

Run `/meridian-dev-workflow:post-dev`, then ship per `resources/ship.md`.

## Do Not

- Land feature work on `main` directly, by merge or by push — use a PR unless the project's instructions say otherwise. Merges between other working branches need no gate.
- Use `--no-verify` on push without explicit user permission
- Delete untracked files without asking (may be someone else's work)
