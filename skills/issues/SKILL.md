---
name: issues
description: "Load when you defer work or file a GitHub issue: where each item lands, and what an issue shows so someone without your session can act on it."
user-invocable: false
model-invocable: false
skills:
  available: [dev-workflow, explore-and-engage, knowledge-layers]
metadata:
  type: reference
---

# Issue Tracking

Deferred work follows the project's own conventions (see `/knowledge-layers`
`resources/deferred-work.md` if it has none). Fix what you find first, and
defer only what waits on the human's decision (`/explore-and-engage`) or is a
project of its own.

Search the open issues before filing; add what you found to a matching one
instead of opening a duplicate. Use the repository's own labels; do not
create labels in a repository whose owner hasn't set them up. For a
repository with no labels of its own, `resources/labels.md` offers a
starting set. If `gh` is unavailable, say that filing was skipped and keep
the draft in the work directory.

## Writing an Issue

Whoever picks the issue up comes to it weeks later in a fresh session, so
show the problem rather than describe it. Draft the body from the repo's
issue template (`.github/ISSUE_TEMPLATE/`). Without one, use the sections of
its PR template that can be written before the fix (the problem, how it
behaves now, before timings), so the fixing PR starts from them. Without
either, use `resources/issue-template.md`. Delete a section only when it
can't apply.

Attach screenshots and videos with `gh issue create --attach`, as a PR does
(`/dev-workflow` `resources/ship.md`); never commit them. Leave out spawn
and chat IDs, local paths, and relative repo links (they 404 on GitHub;
write repo paths as inline code or full `blob/<ref>/...` URLs).
