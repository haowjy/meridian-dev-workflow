---
name: source-study
description: Load when you need evidence from real codebases before designing, scoping, or choosing an approach.
user-invocable: false
model-invocable: false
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
sessions. Read small sources yourself, or spawn an `explorer` per source too large to
read in one pass with targeted questions, and don't re-read a delegated source
end to end. Record each checkout's commit SHA or tag once, and cite exact
repository paths and file and line references for each claim. Write where the
brief says (else into the work directory) what converges, what diverges and
why, which constraints forced each project's choices versus what holds for this
project, the surprises, and what it means for your work, then report the file
path and any gaps.
