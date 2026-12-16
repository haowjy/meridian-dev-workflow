# Active Production Posture

Default when the repo's `AGENTS.md` doesn't state its own posture and the
codebase serves live users and data, while your team owns the modules you
touch. The repo's rules and the user's prompt override this where they speak.

- **Changes:** Clean up the area you touch, but keep feature and bugfix diffs
  focused: split large structural rewrites into their own commits or PRs so
  reviews and rollbacks stay clear. Keep schema and wire migrations safe
  across rollouts.
- **Guards and contracts:** Protect live data, auth, billing, and external
  contracts. Keep compatibility paths only where rollout or versioning policy
  requires them, and avoid speculative abstractions.
- **Review:** Approve once the change meets its goal and improves code health;
  block on regressions, unsafe migrations, broken contracts, or new
  structural debt.
