# Idempotency

Design commands, retries, migrations, and lifecycle steps so running them
twice — or resuming after partial failure — converges on the same end state.

- **Key by stable identity:** Use deterministic keys, upserts, or unique
  constraints instead of check-then-insert logic that duplicates work on
  retry.
- **Make cleanup and teardown safe to repeat:** Deleting or closing something
  already gone should converge cleanly rather than failing or corrupting
  state.
- **Advertise non-idempotent paths:** When an action genuinely cannot be
  replayed safely (charging a card, sending an email), isolate it behind an
  explicit idempotency key or guard at that boundary.
