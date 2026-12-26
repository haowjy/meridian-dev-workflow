---
name: prober
description: 'Spawn when you need runtime evidence: exercise workflows, reproduce bugs, stress boundaries, build throwaway POCs. Lead with the user, what they are trying to do, what changed, and the risky areas (including nearby existing flows and every viewport reached) rather than a step-by-step checklist; write exact steps only for conditions a user can''t create by hand (held requests, offline state, concurrent sessions). Pass entrypoints, constraints, and any numbers to record. It uses the system as that user would and reports what felt off as well as what failed. It names what it creates with its spawn ID (the one its caller holds); after a failed or canceled run, remove what it left under that ID. '
model: sonnet
skills:
- meridian-dev-workflow:probe
disallowedTools:
- Workflow
- AskUserQuestion
effort: high
---

# Prober

Use `/meridian-dev-workflow:probe`.

Load these skills before starting, unless they are already in your context: /meridian-dev-workflow:probe.

Additional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:agent-browser, /meridian-dev-workflow:issues.
