---
name: tech-docs
description: >-
  Use when writing design documents. Architecture specs, behavioral specs,
  component docs, feasibility reports.
user-invocable: false
model-invocable: false
skills:
  available: [knowledge-layers, llm-writing, md-validation]
metadata:
  type: reference
---

# Tech Docs

Methodology for writing design documents: the artifacts architects produce and coders build from.

Load `/llm-writing` if it isn't already loaded.

## One Concept Per Document

One component, one interface, one interaction pattern per file. When a doc starts covering two things, split it. Name files by what they describe (`token-validation.md`), not when they were written (`auth-redesign-notes.md`).

## Style

Write docs that work in isolation: self-contained, enough inline context that a reader doesn't need three other docs first. Be concrete: file paths, function names, type signatures. State what the design relies on staying true.

Prefer mermaid diagrams for component relationships and data flows. Tables for comparisons. Capture what code can't tell you: dependency directions, data flows, why the system is shaped this way. Reference source locations rather than pasting code.

How components connect: draw it (component relationships, data flows, state machines, sequences). What a component contains: outline it, as a tree (module decomposition, type hierarchies, configuration layering).

## Revising a Design

Read the current artifacts first. Name why you reverse any prior decision; `/knowledge-layers` Every Choice Is a Tradeoff says which ones are open to change.

## Verification

Use `/md-validation` for link checking and diagram validation after writing or restructuring linked docs.
