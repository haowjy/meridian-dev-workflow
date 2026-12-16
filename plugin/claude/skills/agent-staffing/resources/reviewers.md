# Reviewers

## When Review Runs

A feature's code gets one review, once all of it is built. Its plan gets
one first when `/meridian-dev-workflow:dev-workflow` Plan calls for it: a better structure found
in the plan costs an edit, and found in code, a rewrite. A feature built in
phases, moves, or part PRs still gets one code review, of everything it
changed since its base. Each extra gate repeats the review,
its fixes, and the runtime check. A `/meridian-dev-workflow:step-back-review` before it is a
separate pass on structure and doesn't replace it.

## Who Reviews

- One `reviewer` is the default, on a model other than the one that
  implemented the change; later passes run on whatever model the task
  needs. It reviews everything about the change
  and loads the skills its findings call for. Brief it with what the
  feature is for, what the user decided or chose not to guard, where the
  change landed, the risks you see, and the earlier review reports on the
  same code, so it can tell a recurring concern from a new one.
- Add a second `reviewer` only when you can name a risk in this change the
  first is likely to miss. Brief each
  report-only, since a reviewer that fixes changes the code under the
  other, and send their combined findings to one agent to fix: the second
  reviewer costs that fix pass as well as its own review.
- `prober` once, on the final code, when the change alters what the
  running system does (`testers.md`). Confirm the stack it runs was built
  from the final code, and tell it to use its own test data and browser
  session and not to reset or restart shared services.

## After the Review

One round per feature: the review, its fixes (the reviewer's own
included), one re-review by a fresh `reviewer` of the fixes that restructure
code or change behavior (of those fixes, not the whole change), the prober's run, and one re-check of what the probe's fixes
change. Nothing in it repeats, and model changes don't reset it. Fix valid
blocking findings; notes are yours to take or leave.

Findings that share a cause, blocking structure findings, and a frame-rot
verdict escalate as a Redesign Brief (`/meridian-dev-workflow:review`
`resources/redesign-escalation.md`) instead of being patched one at a time:
patched symptoms bring the cause back in the re-review. A question about
what the feature should do goes to the user.

A re-review or probe re-check that still finds blocking problems ends the
round, even when the findings shrank since the last round or each has one
clear cause: no further fix round, re-review, or final check. Another
round on the same code is where fixes start adding a second path beside the
first. Escalate them as a Redesign Brief; a failed redesign usually signals
a scope problem.

## Reviewing Requirements or a Design

Requirements and designs are review targets like code: a `reviewer` can
challenge the requirements or the framing, not only an implementation. Once a
design has a draft, have one `reviewer` challenge its correctness, edge
cases, requirement coverage, and simplicity or enabling refactors, and a `prober` check what it assumes of the real system. Substantive findings mean another round; minor
refinements mean converged. Substantive findings after a second round go to
your caller as the open question.
