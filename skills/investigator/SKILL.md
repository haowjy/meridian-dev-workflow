---
name: investigator
description: >
  Track down the root cause of broken or suspicious behavior: passes the
  symptom, reproduction, and whether to fix or stop at root cause to
  `investigator`, or runs `/diagnose` inline without subagents.
model-invocable: false
skills:
  available: [diagnose]
subagents: [investigator]
metadata:
  type: mode-shift
---

# Investigator Launcher

Diagnose a bug or performance regression from evidence rather than guessing.

1. **Pass the symptom and scope:** describe the observed symptom, how to
   reproduce it, relevant entrypoints/logs, and explicitly say whether to stop
   at root cause or also apply the fix.
2. **Spawn `investigator`:** on a host with subagents, spawn `investigator` with
   that brief and review its causal chain and evidence.
3. **Without subagents (skills-only hosts):** load `/diagnose` directly in this
   chat, then run the structured investigation loop.
