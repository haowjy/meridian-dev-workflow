# Fixing Findings

Fix every finding you are confident how to fix: a fix your caller doesn't
want costs a revert, while an unfixed finding costs another round. Edit
only for the findings in your report.

## How to Fix

- Fix in the direction your finding gives (the structural move or
  refactor), not with a patch beside it.
- Commit each fix on its own, or one commit per shared cause, with a
  message that names the finding it ends.
- Rerun your repro and the tests that cover the change.

## By Kind of Fix

- **Code:** load `/meridian-dev-workflow:code`.
- **UI code:** also load `/meridian-dev-workflow:ui-implementation` and `/meridian-dev-workflow:design-craft` before you
  edit, and check the changed screen in a browser with `/meridian-dev-workflow:agent-browser`.
- **Docs, comments, prompts, or changelog text:** load `/meridian-dev-workflow:llm-writing`.

## Don't Fix

- A finding that turns on what the feature should do: report it as a
  question for the user.
- A structural problem that warrants a Redesign Brief
  (`resources/redesign-escalation.md`).
- A bug whose cause you haven't found.

## Report

List each fix under **Fixed** with its commit, the finding it ends, and how
you checked it, and keep every finding in the report so your caller can
judge the fix or revert it.
