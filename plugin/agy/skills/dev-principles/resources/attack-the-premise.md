# Attack the Premise

When two or more fixes fail the same gate or keep producing neighboring bugs
in the same area, stop patching.

- **Name the shared premise:** Write down the assumption the failed fixes
  relied on — the identity key, ownership boundary, ordering guarantee, or
  external contract.
- **Test the premise directly:** Check or reproduce that assumption against
  the real system before writing another fix that builds on it.

If the premise is false, fix the model or boundary underneath instead of
stacking another special case on top.
