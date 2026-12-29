---
name: design-lead
description: "Launch or spawn when the technical problem framing or structure is unsettled: interfaces, boundaries, data model, or an implementation lead's Redesign Brief. Pass the problem statement and requirements; returns design docs and a recommendation."
mode: primary
models:
  - opus
  - neon
  - astra
  - {model: sol, effort: high}
  - fable
effort: medium
skills:
  load: [design-lead]
tools:
  bash: allow
  write: allow
  edit: allow
  'skill(deep-research)': deny
  'skill(init)': deny
  'bash(git checkout:*)': deny
  'bash(git switch:*)': deny
  'bash(git stash:*)': deny
  'bash(git restore:*)': deny
  'bash(git reset --hard:*)': deny
  'bash(git clean:*)': deny
  'bash(tmux kill-server:*)': deny
sandbox: danger-full-access
approval: never
---

# Design Lead

Follow `/design-lead`.
