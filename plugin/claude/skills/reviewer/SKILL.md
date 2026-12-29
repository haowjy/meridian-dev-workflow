---
name: reviewer
description: |
  Review a plan, design, or finished code change for correctness, regressions, structure, efficiency, security, and end-user impact: briefs and spawns `reviewer`, or runs `/review` in a fresh chat without subagents.
metadata:
  type: mode-shift
disable-model-invocation: true
---

# Reviewer Launcher

Get an independent review of a plan, design artifact, or finished code change.

1. **Pass what it needs:** what changed, prior user decisions, specific risks to
   check, and earlier reports on the same code (for a re-review: the fix commits
   and the report they answer; add `report-only` when you don't want it to fix
   and commit findings).
2. **Spawn `reviewer`:** on a host with subagents, spawn `reviewer` with that
   brief, then judge its findings and verify any fixes it committed.
3. **Without subagents (skills-only hosts):** if this chat is already a fresh
   review chat with only the brief and artifact, load `/meridian-dev-workflow:review` directly (it
   pulls in `/meridian-dev-workflow:dev-principles`) and run the review here. Otherwise hand the user
   the brief and artifact to paste into a fresh chat with `/meridian-dev-workflow:reviewer`.
