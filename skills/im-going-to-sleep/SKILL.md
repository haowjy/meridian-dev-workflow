---
name: im-going-to-sleep
description: "Load when the user is going to sleep or away for hours and asks for work to continue without them: activates `/autopilot` with tighter overnight guardrails that route more changes onto one shared integration branch and leave a verified morning briefing."
model-invocable: false
metadata:
  type: mode-shift
---

# I'm Going to Sleep

Load `/autopilot` first and apply every rule in it, with these tighter guardrails until the user is back and working with you:

- **Record and send the overnight rules, not only autopilot's:** the mode note says `/im-going-to-sleep` is active and lists tonight's queue. The message to each lead, and any brief you write tonight, adds the narrower `main` tier and "stop when your queued work is done".
- **Route more work to the integration branch:** narrow `/autopilot`'s `main` tier to small, isolated, easily reversible fixes with no behavior change outside the fix (single-issue bug fixes, doc, typo, test, or lint cleanups). Route every feature, refactor, UI change, or broader behavioral change onto the repository's single shared integration branch so the user wakes up to one reviewable PR instead of surprises on `main`. Hold any design interpretation you would otherwise have checked with the user.
- **Fixed overnight queue:** work only what your activation reply listed. Once those lanes finish or park, stop cleanly instead of pulling fresh backlog items overnight.
- **Morning briefing:** before going idle, verify that the four-bucket catch-up (durable state and live dashboard) and the integration PR body match live git and CI state. When the user is back and working with you, deliver it and drop these overnight rules. If autopilot was on before, stay in it and tell the leads so; otherwise exit as `/autopilot` says.
