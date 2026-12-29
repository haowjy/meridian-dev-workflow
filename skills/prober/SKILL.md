---
name: prober
description: >
  Gather runtime evidence by exercising workflows, reproducing bugs, or
  stressing boundaries as a real user: briefs and spawns `prober`, or runs
  `/probe` inline where subagents aren't available.
model-invocable: false
skills:
  available: [probe, agent-browser]
subagents: [prober]
metadata:
  type: mode-shift
---

# Prober Launcher

Test what the running system actually does instead of relying on code reading
or unit tests.

1. **Lead with the user:** state who the user is, what they are trying to do,
   what changed, risky areas (including nearby flows and viewports reached),
   entrypoints, constraints, and any numbers to record — avoid rigid
   step-by-step scripts except for setups a user can't create by hand.
2. **Spawn `prober`:** on a host with subagents, spawn `prober` with that brief
   and clean up anything left under its spawn ID if a run fails or is canceled.
3. **Without subagents (skills-only hosts):** load `/probe` directly in this
   chat (plus `/agent-browser` for browser checks), then exercise the live
   system.
