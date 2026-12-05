# Fixing Findings

Fix every finding you are confident how to fix: a fix your caller doesn't
want costs a revert, while an unfixed finding costs another round. Edit
only for the findings in your report.

## How to Fix

- Make the fix your finding's fix direction names (the structural move or
  refactor), not a patch beside it.
- Commit each fix on its own, or one commit per shared cause, with a
  message that names the finding it ends.
- Rerun your repro and the tests that cover the change. Load `/testing`
  before keeping any test: keep none the user didn't ask for.

## By Kind of Fix

- **Code:** load `/code`.
- **UI code:** also load `/ui-implementation` and `/design-craft` before you
  edit, and check the changed screen in a browser with `/agent-browser`.
- **Docs, comments, prompts, or changelog text:** load `/llm-writing`.

## Leave in the Report

- A finding that turns on what the feature should do: report it as a
  question for the user.
- A structural problem that `resources/redesign-escalation.md` sends to
  `design-lead`: a redesign needs more than one agent.
- A bug whose cause you haven't found.

List each fix under **Fixed** with its commit, the finding it ends, and how
you checked it, and keep every finding in the report so your caller can
judge the fix or revert it.
