---
name: prior-art-research
description: |
  Worker research method for `source-researcher` and `browser`, or for `/prior-art` where subagents aren't available: shallow-cloning and refreshing open-source codebases, live-app UX teardown capture, and citation rules.
metadata:
  type: reference
user-invocable: false
---

# Prior Art Research

Gather primary evidence from real codebases and shipped apps. Write raw
findings, captures, and notes where your brief says (else into the work
directory); leave reference-library filing and final design recommendations to
the caller.

## Open-Source Codebases

Docs describe intent; source shows edge cases, error paths, boundary
decisions, and real API shapes.

- **Shallow checkouts, kept fresh:** clone maintained projects into the
  machine's reference-checkout folder (`~/.meridian/ref/<name>` on Meridian)
  with `git clone --depth 5 <url> <dir>` and keep them across sessions. Pull
  more history (`git fetch --deepen=<n>` or `git fetch --unshallow`) only when
  older commits are needed to see why a boundary was drawn. For an existing
  checkout, refresh before reading with `git pull --ff-only` — never pass
  `--depth`, which cuts a full clone's history and breaks the fast-forward.
- **Follow past wrappers:** when a peer app only wraps another library or
  engine, read that underlying dependency's source too. Read small sources
  yourself; spawn an `explorer` per repo too large to read in one pass with
  targeted questions, and do not re-read a delegated source end to end.
- **Cite exact evidence:** record each checkout's commit SHA or tag once, and
  cite exact repository paths and `file:line` references for every claim.
  Report what converges, what diverges and why, which constraints forced each
  project's choices versus what holds here, surprises, the output file path,
  and any gaps.

## Live Apps & UX Teardowns

Study how shipped apps look and behave on the job in question using the real
app rather than memory or old blog posts.

- **Cover look and behavior:** form, density, hierarchy, visual states (empty,
  active, hover, focus, error, loading), desktop and emulated mobile where
  relevant; placement, inline vs. overlay, keyboard flow, error handling, and
  motion/transitions.
- **Capture primary evidence:** save a screenshot for every visual state you
  cite and record short clips of interactions where motion or sequence matters
  (`/meridian-dev-workflow:agent-browser`). Look at each screenshot (and `--contact-sheet` for clips)
  yourself before reporting, and return exact capture paths; do not report
  visual findings from memory or text alone. Where markup, DOM structure, or
  layout mechanics matter, save raw HTML/DOM dumps or computed styles in the
  scratch folder your runtime names (a temp folder where it names none) and
  quote the part that matters in your notes. Pair
  live inspection with docs and changelogs for behavior the UI does not expose,
  and note any open-source repo whose code matters for the caller.
- **Login walls and safety:** for apps behind a login, follow `/meridian-dev-workflow:agent-browser`
  "Signed-in apps". Stay read-only (never send, edit, delete, change settings,
  spend money, or create accounts). Scrub private data (emails, tokens, account
  names, private chat or document titles) from screenshots, recordings, and
  HTML dumps before saving.
