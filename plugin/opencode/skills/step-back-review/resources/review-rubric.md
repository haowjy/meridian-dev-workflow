# Simplification Review Rubric

Hold the code, plan, or design to `/meridian-dev-workflow:dev-principles` strictly, starting from
the modules in focus, their siblings, and the paths that call into them.

- **Plans and designs.** Look for an enabling refactor in the existing code
  that shrinks the design; a new path beside one it should replace is a
  finding. The code blockers below wait for code.
- **Architecture docs.** Where `AGENTS.md` or `.context/` describes the
  architecture, check that the code still matches; a claim that no longer
  holds is a finding.
- **User-facing or conceptual cuts.** Report these as recommendations for the
  user (what each deletes and what gets simpler), never as silent edits and
  never as blockers against a settled user choice.

## Blockers

Block on structural debt that violates the project's rules or
`/meridian-dev-workflow:dev-principles`, unless the author justifies it:

- the change keeps a group of edge cases or workarounds a simpler structure
  would delete;
- ad-hoc conditionals, one-off flags, or nullable modes bolted into an
  existing flow;
- logic in the wrong layer, or a bespoke helper where a canonical one exists;
- dead code, including what the change left without a caller;
- casts, needless optionality, or silent fallbacks hiding an unclear contract;
- test cases that multiply without covering new risk (`/meridian-dev-workflow:test-architecture`).

## Report

Lead with the shape: the simpler structure, the edge cases or workarounds it
deletes, and what survives unchanged. Then blockers, then lesser findings and
user-facing recommendations; a few high-conviction, evidence-backed findings
beat a long list. End with a verdict on the structure: `approve`, or
`request changes` naming the simplification. Follow your role's fix rules.
