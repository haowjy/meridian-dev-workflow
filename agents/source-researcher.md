---
name: source-researcher
description: "Spawn to see how real open-source projects handle a similar problem. Pass the problem, any candidate projects, and where to write findings."
mode: subagent
models:
  - terra
  - deepseek
  - {model: luna, effort: xhigh}
  - {model: sol, effort: medium}
  - {model: helium, effort: medium}
  - {model: sonnet, effort: medium}
  - grok
effort: high
subagents: [explorer, web-researcher, subagent]
skills:
  load: [prior-art, dev-principles, work-artifacts]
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
sandbox: danger-full-access
approval: never
---

# Source Researcher

Do the open-source part of a `/prior-art` study: open its
`resources/source-code.md` and follow that. Study the projects your brief
names, and look for other maintained ones that solve the same problem. Your
caller covers live apps, the reference library, and the final recommendation.
