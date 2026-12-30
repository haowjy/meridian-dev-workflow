---
name: prior-art
description: >
  Load before designing an unsettled feature, architecture, UI element, or
  interaction pattern: studies real shipped predecessors across live apps,
  open-source codebases, and docs, reading from and updating the shared
  reference library. Not for changes inside an existing pattern.
model-invocable: false
skills:
  available: [prior-art-research, first-principles, agent-browser, research-web]
metadata:
  type: mode-shift
---

# Prior Art

Study how real shipped predecessors solve the user or technical job in question
(starting a chat, finding a file, syncing edits, isolating tool calls) — not
the component or framing built so far. Predecessors that solve the job with a
different shape matter most.

Run the study end to end without checking in. When a `browser` reports a login
wall, send the human its sign-in command at once, keep the other work going,
and spawn a `browser` for that app again once they've signed in:

1. **Check and refresh existing knowledge first.** Read the project's reference
   library (its `AGENTS.md` names it; if there is none, start one and link it
   there), project KB, and any existing reference checkouts. Refresh relevant
   checkouts and restudy stale entries instead of trusting old snapshots.
2. **Map the field broadly — and search.** Search for maintained shipped apps
   and open-source projects that solve the job (`web-researcher` or web
   search), not only what you remember or what the human named.
3. **Gather primary evidence in parallel across whichever surfaces apply:**
   - **Live apps and UX:** spawn one `browser` per app, but give all apps that
     need the shared signed-in profile to a single `browser`. Tell each which
     apps to study and where to save captures and notes.
   - **Open-source codebases:** spawn `source-researcher` with the problem,
     candidate repos, and output path.
   - **Docs, changelogs, and write-ups:** spawn `web-researcher`, especially
     for closed-source apps or login-walled flows.
   - **Without subagents (skills-only hosts):** load `/prior-art-research`
     directly in this chat (with `/agent-browser` and `/research-web` as
     needed) and run the relevant surfaces yourself.
4. **Synthesize through `/first-principles`.** Save reusable, product-neutral
   findings in the reference library by topic (dated, sourced, commit-cited
   where code was read, with clean stills and animations in its `media/`
   folder). Separate what each predecessor's own constraints forced from what
   holds for this project's users and job, and port nothing whose reason
   doesn't apply here. Return a concrete recommendation in this project's
   existing architecture or design tokens and components, naming any gap the
   system lacks.
