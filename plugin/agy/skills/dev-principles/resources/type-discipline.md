# Type Discipline

Use the type system to delete runtime checks and impossible states.

- **Make illegal states unrepresentable:** Prefer discriminated unions over
  bags of optional fields that are only valid together. Brand or wrap
  primitives when two IDs or units of the same base type can be swapped.
- **Parse, don't re-validate:** Narrow and parse raw data into domain types
  once at the boundary (HTTP, CLI, config, storage, external APIs). Inside,
  trust the domain types instead of repeating null checks, casts, or
  defensive fallbacks.
- **Keep transport types at the edge:** Don't leak wire DTOs or framework
  request objects deep into domain logic.
