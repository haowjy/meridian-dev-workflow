---
name: prober
description: "Spawn when you need runtime evidence: exercise workflows, reproduce bugs, stress boundaries, build throwaway POCs. Lead with the user, what they are trying to do, what changed, and the risky areas (including nearby existing flows and every viewport reached) rather than a step-by-step checklist; write exact steps only for conditions a user can't create by hand (held requests, offline state, concurrent sessions). Pass entrypoints, constraints, and any numbers to record. It uses the system as that user would and reports what felt off as well as what failed. It names what it creates with its spawn ID (the one its caller holds); after a failed or cancelled run, remove what it left under that ID. Skills: probe, agent-browser."
mode: subagent
models:
  - terra
  - luna
  - grok
  - deepseek
  - helium
  - sonnet
  - sol
  - {model: neon, effort: medium, no-fallback: true}
effort: high
skills:
  load: [probe]
  available: [agent-browser, issues]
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

# Prober

Use `/probe`.
