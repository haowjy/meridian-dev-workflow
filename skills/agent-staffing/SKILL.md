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
anticipated difficulty. When a second-family perspective is called for (such
as a structural audit), pick the first alternative in the agent's list from a
model family other than yours — skip on-request entries, and keep the default
if none exists. `meridian spawn subagents NAME` shows what that agent
runs on now and its alternatives, each with when to use it. Brief
the configured worker on concurrency hazards and other known risks, what
must keep working, and how to verify them. This applies to reviewers
as well as implementers.

An agent whose profile sets `cross-family: lab` (`reviewer`,
`design-lead`) already does this when spawned without `-m`. For several
reviewers at once, or a re-review, `resources/reviewers.md` says how to
pick `-m` across labs.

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
