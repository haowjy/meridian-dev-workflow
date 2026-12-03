# State Machines and Domain Modeling

Encode stateful logic in an explicit structure instead of scattering it
across conditionals. The right structure makes invalid states unrepresentable
and deletes branches.

- **Spot hidden machines:** Hunt boolean flags that must stay in sync,
  nullable fields that exist only in one phase, and `if`/`else` or `switch`
  cascades over status or mode repeated across files.
- **Model once:** Replace scattered conditionals with one state machine,
  discriminated union, lookup table, or reducer.
- **Shrink the machine:** Before adding a state or a new machine, check
  whether an existing pattern or machine in the repo already covers the job.
  Delete states and transitions the job doesn't need rather than layering a
  second machine beside the first.
- **Don't force it:** Keep boring local conditionals when the shape is clear
  and unlikely to grow; distrust an abstraction that adds indirection without
  removing branches or invalid states.

Sign you skipped this: a feature adds one more branch to a status `if`/`else`
chain, or adds a second boolean that must stay in sync with the first.
