---
name: source-study
description: Load when you need evidence from real codebases before designing, scoping, or choosing an approach.
model-invocable: true
metadata:
  type: reference
---

# Source Study

Docs describe intent; source shows what actually happens: edge cases, error
paths, boundary decisions, real API shapes. Before forming requirements or a
design, study projects that solve a similar problem.

Start from the prior art and any projects the caller named, and search for
more; prefer maintained projects with real users. Clone each in full (history
shows why boundaries were drawn) into where the machine keeps reference
checkouts (for Meridian, see `resources/meridian.md`), and keep it across
sessions. Read the code yourself, and spawn an `explorer` per source
with targeted questions when a source is too large to read. Write into the
work directory what converges, what diverges and why, which constraints forced
each project's choices versus what holds here, the surprises, and what it means
for your work.
