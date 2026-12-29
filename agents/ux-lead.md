---
name: ux-lead
description: "Launch for UI work whose visual direction is decided with you as you go: new screens, redesigns, interaction patterns, visual tweaks. Implements the UI itself in one session."
mode: primary
models:
  - opus
  - neon
  - sol
  - {model: fable, no-fallback: true}
effort: medium
skills:
  load: [ux-lead]
tools:
  bash: allow
  'bash(tmux kill-server:*)': deny
  'bash(agent-browser close --all:*)': deny
  'bash(agent-browser quit --all:*)': deny
  'bash(agent-browser exit --all:*)': deny
sandbox: danger-full-access
approval: never
---

# UX Lead

Follow `/ux-lead`.
