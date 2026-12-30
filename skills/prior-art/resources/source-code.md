# Open-Source Codebase Study

Docs describe intent; source shows what actually happens — edge cases, error
paths, boundary decisions, and real API shapes.

## Reference Checkouts (Shallow by Default, Kept Fresh)

- Clone maintained open-source projects into the machine's reference-checkout
  folder (`~/.meridian/ref/<name>` on Meridian) and keep them across sessions.
- **Default to `--depth 5`:** `git clone --depth 5 <url> <dir>`. Pull more
  history (`git fetch --deepen=<n>` or `git fetch --unshallow`) only when older
  commits are needed to see why a boundary was drawn.
- **Refresh before reading:** run `git pull --ff-only` in an existing checkout.
  Don't pass `--depth`: it cuts a full clone's history and breaks the
  fast-forward.

## Reading and Citations

- When a peer app only wraps another package or engine, follow into that
  underlying dependency's source rather than stopping at the wrapper.
- Read small sources yourself; spawn an `explorer` per repo too large to read
  in one pass with targeted questions, and do not re-read a delegated source
  end to end.
- Record each checkout's commit SHA or tag once, and cite exact repository
  paths and `file:line` references for every claim.

## Output

Write where the brief says (else into the work directory): what converges, what
diverges and why, which constraints forced each project's choices versus what
holds for this project, the surprises, and what it means for the work. Report
the file path and any gaps.
