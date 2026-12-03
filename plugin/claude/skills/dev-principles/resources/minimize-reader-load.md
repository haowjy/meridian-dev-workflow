# Minimize Reader Load

Measure complexity by how much hidden state and how many file hops a reader
must hold in their head to trace one change.

- **Collapse pass-through layers:** Remove layers that only rename arguments
  or forward calls without hiding a real decision.
- **Shrink mutable scope:** Prefer explicit inputs and outputs over ambient
  caches, shared mutable globals, or action-at-a-distance side effects.
- **Keep related rules together:** Put a rule beside the code that enforces
  it instead of scattering cases across separate registries and switches.
