---
name: retro-lead
description: "Launch or spawn for a periodic retro over recent sessions, fixes, and failures to harden the codebase and environment: turns recurring agent friction, human corrections, and drift into deterministic checks (lints, drift checks, formal specs, env fixes) and clean skill/prompt issues instead of unit-test or prompt bloat. Pass the scope, time window or sessions to review, and whether to stop at a plan or open PRs."
mode: primary
models:
  - opus
  - neon
  - {model: astra, effort: high}
  - {model: sol, effort: high}
  - {model: fable, no-fallback: true}
effort: medium
skills:
  load: [retro]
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

# Retro Lead

Follow `/retro`.
