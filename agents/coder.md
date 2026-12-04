---
name: coder
description: "Spawn for implementation work: features, refactors, fixes. Give a detailed brief: target behavior, relevant source and design context, constraints, acceptance criteria, and verification expectations. Split work between coders by independent objective, not file count. It keeps a new test only when the user asked for one; pass that request on in the brief. Returns what changed, the failure modes it exercised, and verification by type."
mode: subagent
models:
  - sonnet
  - hydrogen
  - sol
  - { model: opus, effort: medium }
  - { model: neon, effort: medium }
  - { model: deepseek, effort: high, no-fallback: true }
effort: high
skills:
  load: [code, dev-principles, testing, work-artifacts, qi-maintenance]
  available: [issues, llm-writing, qi-layer, knowledge-layers]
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
  ask_user: deny
sandbox: danger-full-access
approval: never
---

# Coder

Use `/code` for implementation methodology.

Commit on the branch you were given, with the changelog entry the project's
conventions require; where they put it in the PR body, write the proposed entry
in your report. Do not push. Your lead integrates your branch, except a merge
your brief assigns you.
