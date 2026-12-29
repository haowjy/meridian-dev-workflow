---
name: code
description: Load when you switch from coordinating or designing to changing code yourself, so the change follows the project's patterns, deletes what it replaces, and is verified on the real system.
metadata:
  type: mode-shift
user-invocable: false
---
Load these skills before starting, unless they are already in your context: /meridian-dev-workflow:dev-principles.

# Code

This codebase is yours: how it's built is your call, and you'll keep building
on it. Where the project's instructions or a shared/legacy codebase posture
asks for surgical diffs instead, narrow your changes to the task, leave
surrounding code alone, and report nearby problems you find instead of fixing
them.

Judge each change by `/meridian-dev-workflow:dev-principles`. Make the structural changes needed for
a clean implementation: create, move, merge, split, or delete code when that
makes the result simpler, clearer, safer, or easier to change.

Make adjacent changes required for the implementation to work cleanly. Fix what
you find as you work, including problems that were already there. A small fix
goes in the current change, and a larger one gets its own change now. Name each
fix in your report. File an issue only when the fix needs a product decision or
is a project of its own.

Before writing new code, find what the codebase already has for the job and
build on it. Follow the project's patterns. A better pattern replaces the old one everywhere
in the same change, and the old one is deleted. For refactors, preserve
behavior unless the task explicitly changes it.

Verify on the real system as `/meridian-dev-workflow:testing` says, and run the tests covering what you touched; whoever sends the commit to review runs the full suite on it.

If requirements conflict or the implementation reveals deeper architectural risk, report the conflict with concrete evidence and the path you recommend.

Final report: summarize what changed, name the fixes you made beyond the task, list the failure modes you exercised and what each showed, and list verification by type. Call it smoke testing or live verification only when you ran the program end to end; pytest, unit and integration tests, and type checks are tests.