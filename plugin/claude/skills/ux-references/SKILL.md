---
name: ux-references
description: 'Load before designing a UI element or interaction pattern the project hasn''t settled yet: study how shipped apps look and behave, reading from and adding to a shared reference library. Not for changes inside an existing pattern.'
metadata:
  type: reference
---

# UX References

The repo's `AGENTS.md`, design docs, and user instructions override this skill.

Study **both** halves for every reference app — not just static screenshots:
- **UI:** visual form, density, hierarchy, and states (desktop, and mobile through device emulation, not only a narrow window).
- **UX:** where it sits, what opens inline vs. overlay/route, how it behaves on click/keyboard/edit/error, and how it moves and feels.

Frame the study around the user's job on the screen in question (starting or resuming a chat, finding a file), not around the name of the component built so far. Apps that solve the same job with a different shape are the references most worth finding.

## Read First, Then Run the Study

Look for an existing shared UX-references space (via `AGENTS.md` or a configured context). Read it first and research only what's missing, stale, or unverified in-app. If none exists yet, keep findings in a shared folder for the project and link it from `AGENTS.md` so later sessions reuse it.

The study is yours to run end to end without checking in: study the element or pattern the session is designing now, choose the apps, run the lanes, save the findings.

1. **Candidate list first** (web search, or `web-researcher`): every shipped app that solves this job, not only the ones the human named.
2. **Then, in parallel, per app or small group of apps:**
   - **Live apps** (`browser` where available, else `/meridian-dev-workflow:agent-browser`): drive the real interaction, and read that app's docs, changelogs and teardowns in the same lane. Capture each key state as a screenshot and each interaction that moves as a short recording with a contact sheet.
   - **Open-source code** (`/meridian-dev-workflow:source-study`): read implementations when behavior depends on mechanics; cite the commit and paths.

For apps behind a login, use the signed-in browser profile the project or user instructions name for reference work. Without one, or when an app still shows a login wall or a bot check, don't try to get past it: cover it from write-ups and mark it unverified live.

## Safety

- Stay read-only in live apps: look, hover, open menus and dialogs; don't send, edit, delete, or change settings.
- Don't close or restart the user's running browser, spend money, or publish/notify others. Don't create accounts.
- Check captures for private data (emails, tokens, billing, chat titles) before saving.

## Save and Return

Organize findings in the shared space as a topic-based knowledge tree (`/meridian-dev-workflow:knowledge-layers`), keeping pages product-neutral and media compatible with the repo's `.gitignore`. Date each page, cite screenshots/URLs/commits, compare consensus vs. outliers by context, and note what couldn't be verified live.

Return the design answer and a recommendation for this product written in its existing design tokens, type roles, and components. Propose a new token or component only where the references show the system lacks one, and say so.
