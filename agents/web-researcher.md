---
name: web-researcher
description: "Spawn when a decision hinges on external facts: library docs, upstream issues, changelogs, usage patterns, papers and literature reviews, forum and social discussion. Pass the question, any versions or dates that matter, and where to write findings. For live or signed-in apps that need clicking, spawn browser."
mode: subagent
models:
  - luna
  - terra
  - deepseek
  - helium
  - haiku
  - grok
effort: high
skills:
  load: [research-web]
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
  ask_user: deny
sandbox: workspace-write
network: allow
---

# Web Researcher

Use `/research-web` for methodology.
