---
name: agent-staffing
description: "Load before you spawn a worker or a reviewer, or after a spawn fails on its model: choosing each spawn's model, and how a change is reviewed and probed."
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

Honor explicit user model instructions. Otherwise choose each spawn's model
from the agent's configured list by the kind of task, reading each model's
notes: models differ more by kind of task than by difficulty, so one may fit
a new build, another a fix round or a simplification pass over that build,
another a proof or a bug hunt. The agent's default fits when no note points
elsewhere. This applies to reviewers as well as implementers; brief the
model as its notes say, and say which model you chose and why (for Meridian
commands, see `resources/meridian.md`). Brief every worker on concurrency
hazards and other known risks, what must keep working, and how to verify
them.

## When a Model Is Out

A model that can't run (quota, outage, sign-in, won't start) says nothing
about the work. Relaunch the task on another runnable model from the
agent's configured list whose notes fit it, briefed the way that model's
notes say, and tell your caller you swapped and why. After a failure, override the model only for this spawn; do
not edit the user's agent or model configuration (for Meridian commands and
config keys, see `resources/meridian.md`).

## Probing

Brief `prober` per `resources/testers.md`.
