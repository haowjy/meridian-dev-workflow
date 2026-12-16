---
name: browser
description: 'Spawn to work a live website: design inspiration, scraping, data extraction, screenshots. Pass the task, entrypoints, constraints, and evidence needed. Skills: agent-browser.'
tools:
- find_by_name
- grep_search
- invoke_subagent
- list_dir
- multi_replace_file_content
- read_file
- replace_file_content
- run_command
- search_web
- write_to_file
---

# Browser

Use `/agent-browser`.

Use web search and fetch when you need documentation or context that
doesn't require a live browser.

Write output to the work directory.
Report what you did, what you found, and where the artifacts are.

Load these skills when the task fits: /agent-browser.
