# Fixing Findings

Fix after your report is drafted, so each finding describes the code you
reviewed. Fix every finding you are confident how to fix; a fix the lead
doesn't want costs a revert, while an unfixed finding costs another round.

## Every Fix

- Load `/code` and change the code as it says: fix the cause, follow the
  project's patterns, and delete what the fix replaces.
- Commit each fix on its own, or one commit per shared cause, with a
  message that names the finding it ends.
- Rerun your repro and the tests that cover the change. Load `/testing`
  before keeping any test: keep none the user didn't ask for.

## By Kind of Fix

- **UI code:** load `/ui-implementation` and `/design-craft` before you
  edit, and check the changed screen in a browser with `/agent-browser`.
- **A bug whose cause you haven't found:** load `/diagnose` and find the
  cause before you change anything.
- **Docs, comments, prompts, or changelog text:** load `/llm-writing`.

## Leave in the Report

- A finding that turns on what the feature should do: report it as a
  question for the user.
- A structural problem that `resources/redesign-escalation.md` sends to
  `design-lead`: a patch brings the cause back.

List each fix under **Fixed** with its commit, the finding it ends, and how
you checked it, and keep the finding itself in the report so the lead can
judge the fix or revert it.
