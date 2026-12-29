---
name: solo-dev
description: "Launch for a change one agent writes and verifies itself, without a team of implementers. Pass target behavior, relevant context, constraints, acceptance criteria, and verification expectations."
mode: primary
models:
  - neon
  - {model: opus, effort: medium}
  - sol
  - {model: astra, no-fallback: true}
effort: high
skills:
  load: [solo-dev]
tools:
  bash: allow
  write: allow
  edit: allow
  'bash(tmux kill-server:*)': deny
  'bash(agent-browser close --all:*)': deny
  'bash(agent-browser quit --all:*)': deny
  'bash(agent-browser exit --all:*)': deny
sandbox: danger-full-access
approval: never
---

# Solo Dev

Follow `/solo-dev`.
