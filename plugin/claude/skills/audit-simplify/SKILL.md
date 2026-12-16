---
name: audit-simplify
description: 'Use when patches, rules, or user-facing states keep piling up, when a change adds a module, abstraction, or seam, or when the user asks to step back and simplify: strict structural review and simplification audit.'
metadata:
  type: mode-shift
---

# Audit Simplify

Step out of building or patching and inspect the whole area — the code, its
callers, its data, and what the user sees — not only the latest diff. The
project's instructions and the user's prompt decide which guarantees matter here
and what scope may change.

Look for the code-judo move: a restructuring that deletes a layer, field,
branch, state, or group of edge cases rather than rearranging them. List the
special cases, modes, and flags the area handles, then find the structure
under which groups of them become one rule or disappear: a different ownership
boundary, a state model, one write path, one owner for copy-pasted siblings.
Every finding must name a concrete cost backed by traced evidence (what is
duplicated, wasted, or harder to change), never hypothetical future cases or
taste. Never "simplify" by cramming logic into clever one-liners, generic
mega-helpers, or a new indirection layer that leaves the reader holding the
same mental load.

## Audit Lenses

- **Core problem and user surface.** State from first principles what problem
  this area solves and what each part earns for the user or the system. Cut
  user-facing states, modes, toggles, and recovery paths that push system
  complexity onto the user: fewer user-facing states mean fewer decisions and
  a cleaner happy path. Question the concept itself — what the thing is, its
  user-facing words, and whether an earlier framing is forcing workarounds.
- **Monkeypatches, one-off fixes, and rule sprawl.** Look for workarounds
  sitting on top of a wrong boundary: monkeypatches, vendor patches, error-text
  matching, ad-hoc `if` guards, and bug fixes aimed at symptoms instead of root
  causes. For each mechanism (mode, flag, retry, lock, guard, fallback, second
  writer), ask what concrete variation exists today and what the system loses
  without it under the project's rules: an unneeded mechanism or half-built
  guard for an unrequired guarantee is the largest deletion available. A growing
  pile of rules or caveats points at the boundary, not the case.
- **Obsolete weight.** Sweep for old code, dead patches, compatibility layers,
  exceptions and guardrails that no longer apply, stale comments, and unneeded
  or implementation-pinned tests (`/meridian-dev-workflow:test-architecture`).
- **Model, data, and module shape.** Ask whether a simpler data model, schema,
  or index structure would make the code fall out directly; churn concentrated
  in one file usually means a missing abstraction. Move variation that belongs
  in data out of branching code where that deletes logic. Deepen shallow
  modules and simplify interfaces, check module boundaries (`/meridian-dev-workflow:architecture`),
  and collapse parallel codepaths or duplicated pipelines doing one job onto
  one shared path for consistent behavior.

**Spawned as a `reviewer` (or asked only for a review verdict):** stop here
and open `resources/review-rubric.md` (blockers, design enabling refactors,
docs drift, verdict shape). The sections below are for whoever owns the area.

## Challenge Your Assumptions

You anchor on the trade-offs of an area you built or steered. When your
role can spawn a `reviewer`, bring in a fresh one on its configured model
(`/meridian-dev-workflow:agent-staffing` Model Selection), briefed report-only with the area, the
assumptions you want challenged, and `/meridian-dev-workflow:audit-simplify` attached; you act on
the combined findings below. Skip spawning a reviewer when the feature's
review round in `/meridian-dev-workflow:agent-staffing` `resources/reviewers.md` has already ended.
When you cannot spawn a reviewer, state the area's existing premises
explicitly and attack each one before keeping it.

## Act on What You Find

Sort findings by who owns the call:

- **Code-only simplifications** (root-cause refactors inside existing
  boundaries, deleting dead code, patches, obsolete guards, and unused tests,
  collapsing duplicate paths): when the code is yours to change and neither
  the project's instructions nor the repo's posture calls for surgical diffs, make or
  delegate them now — preserving observable behavior (ordering, error
  semantics, side effects, cancellation, serialization) — instead of only
  listing them; otherwise report them as findings. A refactor that goes too
  far costs a revert; stopping at a list costs another round.
- **User-facing or conceptual simplifications** (dropping modes, switches, or
  states, changing user-facing words, rethinking a concept or an earlier human
  decision): bring these to the user as concrete recommendations — what each
  deletes, what gets simpler for the user, and your recommended call — instead
  of changing visible behavior silently.
- **A new boundary or data model, or a frame that cannot be simplified in
  place:** escalate as a Redesign Brief (`/meridian-dev-workflow:review`
  `resources/redesign-escalation.md`), or compare the simpler alternative
  directly if you own the design (`/meridian-dev-workflow:architecture`).

End with a short structural picture: how the area is organized now, what was
simplified or deleted, what waits on the user, and any workaround that stayed
with the reason it earned its place.
