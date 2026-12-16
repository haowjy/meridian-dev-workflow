# Separate Before Serializing Shared State

Before adding locks, queues, tokens, or coordination around shared mutable
state, ask whether the actors need to share that state at all.

- **Remove sharing first:** Give concurrent workers their own directory,
  worktree, request-scoped state, or immutable snapshot instead of
  synchronizing access to one mutable object.
- **Serialize only intrinsic sharing:** Reach for locks, leases, transactions,
  or version checks only when two actors truly must mutate the same durable
  resource.

Coordination is a fallback, not the first reach: every lock or snapshot adds
failure modes that separation deletes outright.
