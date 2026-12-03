# Pure Reads

An API callers treat as a read has no durable side effects: no lazy row
creation, no counter writes, and no hidden repair that mutates state on
lookup. Callers cannot reason about ordering, retries, or failure of a write
buried inside a read.

- **Split incidental writes:** Return absence from a lookup (`find*`, `get*`)
  and put creation or reconciliation in an explicitly named command
  (`ensure*`, `create*`).
- **Guard unavoidable writes:** If a read path genuinely must reconcile state,
  make repeated calls strict no-ops and advertise the effect in the name.
