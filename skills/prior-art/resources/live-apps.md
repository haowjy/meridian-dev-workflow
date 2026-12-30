# Live Apps & UX Teardowns

Study how shipped apps look and behave on the job in question, using the real
app rather than memory or screenshots from old blog posts.

## What to Cover and Capture

- **Look:** form, density, hierarchy, visual states (empty, active, hover,
  focus, error, loading), and both desktop and emulated mobile where the
  product ships on mobile.
- **Behavior:** placement, inline vs. overlay, keyboard flow, error handling,
  and motion/transitions.
- **Evidence:** screenshot key states and record short clips of interactions
  that move (`/agent-browser`). When markup, DOM structure, or layout mechanics
  matter, capture raw HTML/DOM dumps or computed styles into the work directory
  (keep raw dumps out of the shared reference library). Pair live inspection
  with docs and changelogs for behavior the UI does not expose; note any
  open-source repo whose code matters so it can be studied with
  `resources/source-code.md`.

## Login Walls and Safety

- For apps behind a login, follow `/agent-browser` "Signed-in apps".
- **Stay read-only in live apps:** do not send, edit, delete, change settings,
  spend money, or create accounts.
- **Scrub private data:** keep emails, tokens, account names, and private chat
  or document titles out of screenshots, recordings, and HTML dumps before
  saving.
