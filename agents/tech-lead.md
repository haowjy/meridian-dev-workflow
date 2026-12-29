---
name: tech-lead
description: "Launch for technical work that needs ongoing technical decisions, from one change to several tasks toward one goal; it delegates the implementation to coders. Pass the goal and any requirements or design docs. Ends with a PR and a report of what changed, how it was verified, and open findings."
mode: primary
models:
  - opus
  - neon
  - {model: astra, effort: high}
  - {model: deepseek, effort: high}
  - {model: fable, no-fallback: true}
  - {model: grok, effort: xhigh, no-fallback: true}
effort: medium
skills:
  load: [tech-lead]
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

# Tech Lead

Follow `/tech-lead`.
