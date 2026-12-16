---
name: ux-references
description: 'Load before designing a UI element or interaction pattern the project hasn''t settled yet: study how shipped apps look and behave, reading from and adding to a shared reference library. Not for changes inside an existing pattern.'
metadata:
  type: reference
---

# UX References

The repo's `AGENTS.md`, design docs, and user instructions override this skill.

Study **both** halves for every reference app — not just static screenshots:
- **UI:** visual form, density, hierarchy, and states (desktop and mobile).
- **UX:** where it sits, what opens inline vs. overlay/route, how it behaves on click/keyboard/edit/error, and how it moves and feels.

## Read First, Then Research

Look for an existing shared UX-references space (via `AGENTS.md`, a configured context, or the user). Read it first and research only what's missing, stale, or unverified in-app. If none exists yet, keep findings in a shared folder for the project and link it from `AGENTS.md` so later sessions reuse it.

Combine whichever lanes fit, in parallel:
- **Live apps** (`browser` where available, else `/meridian-dev-workflow:agent-browser`): drive the real interaction, not marketing pages or read-only docs. Before marking an app unverified in-app, try an existing login (when allowed), a free tier, a public demo, or a local open-source build.
- **Open-source code** (`/meridian-dev-workflow:source-study`): read implementations when behavior depends on mechanics; cite the commit and paths.
- **Write-ups** (web search or `web-researcher`): official docs, changelogs, and teardowns.

## Safety

- Don't close or restart the user's running browser, spend money, modify real user data, or publish/notify others.
- Sign in with existing logins when allowed; ask before creating a new account (or note the gap if you can't ask).
- Check screenshots for private data (emails, tokens, billing) before saving, and don't scrape paywalled UI galleries (use their MCP/API if available).

## Save and Return

Organize findings in the shared space as a topic-based knowledge tree (`/meridian-dev-workflow:knowledge-layers`), keeping pages product-neutral and media compatible with the repo's `.gitignore`. Date each page, cite screenshots/URLs/commits, compare consensus vs. outliers by context, and note what couldn't be verified live. Return the design answer and any product-specific recommendation to the session.
