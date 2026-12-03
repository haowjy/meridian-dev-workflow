# Greenfield Posture

Default when the repo's `AGENTS.md` doesn't state its own posture and the
codebase is brand-new, pre-launch, or owned by a small team controlling all
callers. The repo's rules and the user's prompt override this where they
speak; for areas handling auth, billing, or durable data loss, guard and
review them as `production.md` does.

- **Changes:** Destructive refactors and deletions are cheap and encouraged;
  change internal contracts freely instead of patching around bad structure.
- **Guards and races:** Guard failures that lose user work, money, or access,
  or break core flows. Delete a half-built guard for a guarantee the product
  does not need rather than expanding it.
- **Review:** Block on broken core flows, missed goals, lost work/money/access,
  and structural debt that slows the next change. Mild edge cases and
  recoverable timing windows are notes.
