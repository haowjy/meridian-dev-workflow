---
name: ux-references
description: "Load before designing a UI element or interaction pattern the project hasn't settled yet: study how shipped apps look and behave, reading from and adding to a shared reference library. Not for changes inside an existing pattern."
model-invocable: false
skills:
  available: [agent-browser, first-principles, source-study]
metadata:
  type: reference
---

# UX References

Study how shipped apps solve the user's job on the screen in question (starting a chat, finding a file), not the component built so far; apps that solve it with a different shape matter most. Cover how each looks (form, density, hierarchy, states, desktop and emulated mobile) and how it behaves (placement, inline vs. overlay, keyboard, errors, motion).

Run the study end to end without checking in:

1. Read the project's reference library first (its `AGENTS.md` names it; if there is none, start one and link it there), and research only what's missing or stale.
2. List every shipped app that solves the job, not only the ones the human named.
3. Per app, in parallel (`browser`, else `/agent-browser`): use the real app and read its docs and changelogs. Screenshot key states and record interactions that move. Read source (`/source-study`) where behavior depends on mechanics.

Use the browser profile the instructions name for apps behind a login. Only the user signs in: at a login wall, cover the app from write-ups, mark it unverified live, and ask the user to sign in with the command the instructions give. Don't get past bot checks.

Stay read-only in live apps: don't send, edit, delete, change settings, spend money or create accounts. Keep private data (emails, tokens, chat titles) out of captures.

Save findings in the library by topic, product-neutral, dated and sourced. Separate what each app's own constraints forced from what holds for our users and job, and port nothing whose reason doesn't apply here (`/first-principles`). Return the design answer as a recommendation in this product's existing design tokens and components, naming any the system lacks.
