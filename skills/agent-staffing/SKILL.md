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

## How Many

Scale the number of agents to the size and risk of the work: a small,
contained change needs one; a wide or risky one earns parallel lanes and
more reviewers. Each extra agent costs tokens and a handoff that drops
detail, so spawn one when it buys something: work that runs in parallel, a
fresh context (an independent reviewer, or a read too large for yours), or
instructions that would conflict in one agent.

## Model Selection

Honor explicit user model instructions. Otherwise match the model to how
hard the work is, choosing among the models the role's configuration lists:
its default for ordinary work, a stronger one its notes recommend for hard
or high-stakes work, a cheaper one for routine work. Brief the worker on concurrency hazards
and other known risks, what must keep working, and how to verify them. This
applies to reviewers as well as implementers.

Spawn a single reviewer or audit on its configured model, whoever wrote the
work: the user's config pairs the reviewer with the coder, and a fresh
session on the author's model is an independent review too.
`resources/reviewers.md` says when several reviewers or a re-review override
the model (for Meridian commands, see `resources/meridian.md`).

Mid-task, upgrade only after independent review verifies a substantial pattern of
defects in that agent's work. Attribute the findings to the role whose work
failed: defects a reviewer finds in code are not a reason to upgrade the
reviewer. A worker saying it is stuck is not that evidence; fix the brief
first.

Choose the least-cost upgrade whose strengths in the agent's list address
the demonstrated failure. Try suitable intermediate options before
the premium tier; move higher only when review of the attempted fix still
shows substantial defects. Pass the findings and prior work to the next
worker. Model changes do not reset the review round in `resources/reviewers.md`.

## When a Model Is Out

A model that can't run (quota, outage, sign-in, won't start) says nothing
about the work, so it is a swap, not an upgrade. Relaunch the same brief on
the next runnable backup in the agent's configured model list (an on-request
entry only when its description fits the work), and tell your caller you
swapped and why. After a failure, override the model only for this spawn; do
not edit the user's agent or model configuration (for Meridian commands and
config keys, see `resources/meridian.md`).

## Probing

Brief `prober` per `resources/testers.md`, which also says when it runs.
