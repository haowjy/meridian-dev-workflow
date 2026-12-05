---
name: coder
description: "Spawn for implementation that touches UI code, needs design or structural judgment (features, refactors, hard fixes), or is a merge or rebase; routine non-UI work with a settled approach goes to `routine-coder`. Split work by independent objective, never by layer or file count: one objective's server and UI work go to one coder. Pass target behavior, source and design context (references and viewports for UI), constraints, acceptance criteria, and verification expectations. It keeps a new test only when the user asked for one, so pass that request on. Returns what changed, the failure modes it exercised, and verification by type."
mode: subagent
models:
  - { model: opus, effort: medium }
  - { model: neon, effort: medium }
  - sol
  - hydrogen
  - { model: astra, no-fallback: true }
effort: high
skills:
  load: [code, dev-principles, testing, work-artifacts, qi-maintenance]
  available: [ui-implementation, design-craft, uxdev, agent-browser, issues, llm-writing, qi-layer, knowledge-layers]
tools:
  bash: allow
  write: allow
  edit: allow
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

# Coder

Implement the change with `/code`. Before you edit UI code, load
`/ui-implementation` and `/design-craft`, and build the UI with them.

Commit on the branch you were given, with the changelog entry the project's
conventions require; where they put it in the PR body, write the proposed entry
in your report. Do not push. Your lead integrates your branch, except a merge
your brief assigns you.
