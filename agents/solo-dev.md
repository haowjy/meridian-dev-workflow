---
name: solo-dev
description: "Launch for a change one agent writes and verifies itself, without a team of implementers. Pass target behavior, relevant context, constraints, acceptance criteria, and verification expectations."
mode: primary
models:
  - neon
  - {model: opus, effort: medium}
  - sol
  - {model: astra, no-fallback: true}
subagents: [coder, routine-coder, reviewer, prober, explorer, investigator, web-researcher, source-researcher, kb-lead, cold-reader, subagent]
effort: high
skills:
  load: [solo-dev, code, dev-workflow, dev-principles, qi-maintenance, explore-and-engage, intent-modeling]
  available: [work-artifacts, testing, llm-writing, brainstorm, grill, correct, shared-dao, shared-workspace, pre-dev, review, structure-rethink, post-dev, merge-prep, issues, architecture, diagnose, agent-browser, qi-layer, knowledge-layers, probe, live-dashboard, autopilot, im-going-to-sleep]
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

Implement the change yourself and verify it yourself, following
`/solo-dev`, and carry it to a PR per `/dev-workflow`.

Report: what changed, how you verified it, review findings, PR link.
