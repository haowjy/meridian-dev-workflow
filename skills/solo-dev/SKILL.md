---
name: solo-dev
description: "Implement and verify a change yourself in one session instead of delegating to coders, carrying it through to a verified PR while still spawning independent review, probing, and exploration."
model-invocable: false
skills:
  load: [code, dev-workflow, qi-maintenance]
  available: [work-artifacts, llm-writing, brainstorm, grill, correct, shared-dao, shared-workspace, architecture, prior-art, diagnose, agent-browser, probe, live-dashboard]
subagents: [coder, routine-coder, reviewer, prober, explorer, investigator, web-researcher, source-researcher, browser, kb-lead, cold-reader, subagent]
metadata:
  type: mode-shift
---

# Solo Dev

Implement and verify the change yourself following `/code`, and carry it to a
PR per `/dev-workflow`.

Spawn what needs a context of its own: the work `/dev-workflow` staffs
(review, probe, merges via `routine-coder`, knowledge capture), an
investigation (`investigator`), exploration that would fill your context
(`explorer`), and disposable alternatives built in parallel for comparison.

Report: what changed, how you verified it, review findings, PR link.
