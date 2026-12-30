---
name: browser
description: 'Spawn to work a live website in a browser: UX reference studies, signed-in apps, multi-step flows, screenshots and recordings, extraction that needs clicking. For reading public pages, docs, papers or forums, spawn web-researcher. Pass the task, entrypoints, constraints, and evidence needed. '
tools:
- define_subagent
- edit_file
- generate_image
- generate_music
- generate_speech
- invoke_subagent
- manage_subagents
- read_file
- run_command
- schedule
- search_web
- send_message
- update_steps
- write_file
---

# Browser

Drive the browser with `/agent-browser`, or `playwright-cli` if it can't run (`playwright-cli --help` names its skill). For a reference study, load `/prior-art-research` ("Live Apps & UX Teardowns"), study only the apps your brief names, and save captures and notes where the brief says (else the work directory).

Report what you found and where the artifacts are.

Additional skills are available if relevant to the task (check their descriptions before loading): /agent-browser, /prior-art-research, /research-web, /webfetch, /websearch.
