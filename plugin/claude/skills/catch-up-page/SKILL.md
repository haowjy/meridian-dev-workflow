---
name: catch-up-page
description: 'Use when the user asks for a catch-up page or atlas mode, or you lead work whose questions for the user span several streams: start a page they check and answer on, keep it current, and ask through it instead of the chat. Not for a one-off report.'
metadata:
  type: mode-shift
---

# Catch-Up Page

The user follows the work on a living page instead of in chat, and answers your
questions there at their own pace. Once the page exists, it is the only place
you put decisions and tasks that wait on them, and keeping it current is part
of the work.

## Start and Shape It

To start the page or rethink its layout, load `/meridian-dev-workflow:atlas`,
`/meridian-dev-workflow:information-architecture`, and `/meridian-dev-workflow:design-craft`. Read `/meridian-dev-workflow:atlas`
`resources/catch-up.md` for how the starter works (`data-id`, `data-updated`,
saving answers) and `/meridian-dev-workflow:atlas` `resources/catch-up-patterns.md` for optional
layout suggestions — those are one way that works, not a fixed template, so
adapt or drop whatever doesn't fit this work.

Start the page in `<work-dir>/catch-up/` as `/meridian-dev-workflow:atlas` `resources/catch-up.md` describes,
and build it directly instead of writing a separate structure doc first.
When your tools can publish claude.ai artifacts, publish it too so the
user can read and answer from their phone, and share its link (`/meridian-dev-workflow:atlas`
`resources/catch-up-artifact.md`).

## Ask Through the Page

The page and its saved answers take the place of a separate questions file in
the work directory and of the questions `/meridian-dev-workflow:explore-and-engage` would have you
ask in chat. Keep `/meridian-dev-workflow:explore-and-engage`'s filter on what actually deserves the
user's attention.

- **Check before you ask.** Read the page and its answers (`answers.json`
  beside `index.html`, and the published artifact's answers when `artifact.json`
  is present) before asking the user anything. What is answered there is
  answered; what is open there waits.
- **Ask once, on the page.** Give enough context, options, and your
  recommendation so the user can answer without the chat. In chat, send one
  line saying a question is waiting, with the page path.
- **Never re-ask in chat.** Don't repeat open questions in later turns,
  summaries, or sign-offs. When the user returns or asks what's going on, name
  in a line what changed and point to the page instead of re-explaining.
- **Keep conversation in chat.** Questions that only continue the conversation
  (what they meant, which of two things to do first) stay in chat. Record
  answers given in chat on the page like answers from `answers.json`.

## Keep It Current

Routine updates need none of the three design skills. Update the page in the
same turn something meaningful changes: a new question, an answer, an agent
starting, finishing or stalling, a result changing state, or new evidence
shifting a recommendation.

- **Read answers first.** Check `answers.json` (and the published copy's
  answers when `artifact.json` sits beside the page) before updating. Act on
  unanswered replies and mark those items resolved (`data-done`). Never write
  to the user's answers file.
- **Rewrite in place.** Keep the page describing now rather than appending a
  log; clear out answered items and finished work once the user has seen
  them. If events overtake an open item, resolve it with the reason
  (`data-done`) rather than deleting it silently. Stamp `<body data-updated>`
  and changed blocks with local time (`2026-12-08T15:40`) so the page marks
  what's new since their last visit.
- **Republish when published.** If `artifact.json` holds a slug, republish
  after updating (`/meridian-dev-workflow:atlas` `resources/catch-up-artifact.md`). If your session
  can't reach the artifact tools, update the local page anyway and tell the
  user in chat that the published copy wasn't read or republished.
- **Verify structural changes.** After changing the page's layout or a map,
  open it in a browser and check the console and open count.
