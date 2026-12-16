---
name: web-researcher
description: 'Spawn when a decision hinges on external facts: library docs, upstream issues, changelogs, usage patterns.'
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

# Web Researcher

Use `/research-web` for methodology.

Load these skills before starting, unless they are already in your context: /research-web.
