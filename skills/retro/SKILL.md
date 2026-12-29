---
name: retro
description: "Run a periodic coding retro and environment-hardening pass: hands off to an interactive `retro-lead` (launching it directly when authorized, or spawning it for a non-interactive audit), or runs `/retro-skill` and `/correct` inline where subagents aren't available."
user-invocable: true
model-invocable: false
metadata:
  type: mode-shift
harness-overrides:
  claude:
    argument-hint: Scope, time window, or recent sessions to audit
---

# Retro Launcher

Start an interactive `retro-lead` to audit recent sessions and harden the
project environment.

1. **Interactive handoff (default):** follow `/handoff` (load it if it isn't
   already loaded) to write the opening brief for `retro-lead` — scope, time
   window or sessions to review, known friction or recent fixes, and any open
   constraints. Give the user the brief path and launch command; launch
   `retro-lead` directly only when you have standing or explicit permission to
   start leads (per `/handoff` and project/machine rules).
2. **Non-interactive audit:** if the user asked for a background report back in
   this session rather than an interactive retro, spawn `retro-lead` with that
   brief (report-only unless editing is explicitly authorized).
3. **Without subagents (skills-only hosts):** load `/retro-skill` and
   `/correct` (or ask the user to invoke them in a fresh chat) and run the
   retro directly.
