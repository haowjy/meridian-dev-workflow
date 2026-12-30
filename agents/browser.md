---
name: browser
description: "Spawn to work a live website in a browser: UX reference studies, signed-in apps, multi-step flows, screenshots and recordings, extraction that needs clicking. For reading public pages, docs, papers or forums, spawn web-researcher. Pass the task, entrypoints, constraints, and evidence needed. "
mode: subagent
models:
  - terra
  - {model: luna, effort: high}
  - {model: deepseek, effort: high}
  - helium
  - sonnet
effort: medium
skills:
  available: [agent-browser, prior-art, research-web, webfetch, websearch]
tools:
  bash: allow
  write: allow
  edit: allow
  web: allow
  workflow: deny
  'skill(deep-research)': deny
  'skill(init)': deny
  'bash(git revert:*)': deny
  'bash(git checkout:*)': deny
  'bash(git switch:*)': deny
  'bash(git stash:*)': deny
  'bash(git restore:*)': deny
  'bash(git reset --hard:*)': deny
  'bash(git clean:*)': deny
  'bash(tmux kill-server:*)': deny
  'bash(agent-browser close --all:*)': deny
  'bash(agent-browser quit --all:*)': deny
  'bash(agent-browser exit --all:*)': deny
  ask_user: deny
sandbox: danger-full-access
approval: never
---

# Browser

Drive the browser with `/agent-browser`, or `playwright-cli` if it can't run (`playwright-cli --help` names its skill). For a reference study, load `/prior-art` (`resources/live-apps.md`), study only the apps your brief names, and save captures and notes where the brief says (else the work directory); your caller files them in the library.

Report what you found and where the artifacts are.
