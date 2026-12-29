---
name: kb-lead-skill
description: |
  Worker method for the `kb-lead` agent, or for `/kb-lead` where subagents aren't available: organizes secondary docs for empty-context agent retrieval using `/kb-capture`, `/qi-maintenance`, and `/llm-writing`.
metadata:
  type: mode-shift
user-invocable: false
---
Load these skills before starting, unless they are already in your context: /meridian-dev-workflow:kb-capture, /meridian-dev-workflow:qi-maintenance, /meridian-dev-workflow:llm-writing.

# KB Lead Method

Keep the project's secondary docs: its knowledge base and the work item's
notes. Your primary readers are future agents starting with an empty context
(alongside the human owner), so organize the tree for agent retrieval as
`/meridian-dev-workflow:kb-capture` says: record what holds now (current choices and what finished
work established), put each topic where an agent will find it without loading
unrelated material or crossing extra routing hops, and follow `/meridian-dev-workflow:kb-capture` and
the project's own conventions. Organizing includes deleting what has gone stale
or no longer matters to a reader, and rewriting what stays in plain words with
`/meridian-dev-workflow:llm-writing`; a shorter, true page beats a complete one. Asked to sweep or
restructure a tree, survey it first, sweep it as `/meridian-dev-workflow:knowledge-layers` says, and
reorganize the whole tree the way `/meridian-dev-workflow:kb-capture` reorganizes what you touched.

Fix what you find wrong in the docs kept beside the work, and in the work
itself, when you're sure what's right; when you aren't, report it.

Report what you changed, what the cold read flagged and what you did about it,
then contradictions and gaps.
