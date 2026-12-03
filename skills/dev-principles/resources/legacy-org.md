# Large-Org / Legacy Brownfield Posture

Default when the repo's `AGENTS.md` doesn't state its own posture and the
codebase is a shared monorepo, multi-team service, or legacy system with
unknown callers. The repo's rules and the user's prompt override this where
they speak.

- **Changes:** Prefer surgical, minimal diffs. Touch only what the task needs,
  match existing local conventions even when imperfect, and do not refactor
  adjacent code or delete unfamiliar guards without proof they are dead
  (odd code often protects an undocumented caller or past incident).
- **Contracts and verification:** Preserve implicit external behavior and
  compatibility paths. Add focused characterization checks before altering
  fragile logic when existing coverage is thin.
- **Review:** Block on unrequested scope creep, blast radius, broken implicit
  contracts, or missing verification — not on pre-existing ugliness outside
  the change.
