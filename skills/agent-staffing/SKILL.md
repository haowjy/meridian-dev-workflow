---
name: agent-staffing
description: "Load before you spawn a worker or a reviewer, or after a spawn fails on its model: how a change is reviewed and probed, and when a model change is justified."
model-invocable: true
metadata:
  type: reference
---

# Agent Staffing

## Review

Staff every review per `resources/reviewers.md`: when it runs, who reviews,
and the one round of fixes that ends it.

## Model Selection

Honor explicit user model instructions. Otherwise launch each role on the
model its configuration gives it, rather than selecting a model for
anticipated difficulty. Brief the configured worker on concurrency hazards
and other known risks, what must keep working, and how to verify them. This
applies to reviewers as well as implementers.

Spawn a single reviewer or audit without `-m`, whoever wrote the work: the
user's config pairs the reviewer with the coder, and a fresh session on the
author's model is an independent review too. `resources/reviewers.md` says
when several reviewers or a re-review take `-m`.

Escalate only after independent review verifies a substantial pattern of
defects in that agent's work. Attribute the findings to the role whose work
failed: defects a reviewer finds in code are not a reason to upgrade the
reviewer. Task complexity and a worker saying it is stuck are not that
evidence; fix the brief instead of buying a stronger model.

Choose the least-cost upgrade whose strengths in the agent's list address
the demonstrated failure. Try suitable intermediate options before
the premium tier; move higher only when review of the attempted fix still
shows substantial defects. Pass the findings and prior work to the next
worker. Model changes do not reset the review round in `resources/reviewers.md`.

## When a Model Is Out

A model that can't run (quota, outage, sign-in, won't start) says nothing
about the work, so it is a swap, not an upgrade. Relaunch the same brief with
`-m` set to the first entry after the failed one that
`meridian spawn subagents NAME` shows can run (an on-request entry only when
its model's description fits the work), and tell your caller you swapped and why. After a failure,
change no model configuration: no `model` or `models` line, `[models.*]`
alias, `harness_order` or `catalog_providers`, by hand or with
`meridian mars agents set` or `models alias`. The user changes those once, for
every agent, and `-m` covers this spawn.

## Probing

Brief `prober` per `resources/testers.md`, which also says when it runs.
