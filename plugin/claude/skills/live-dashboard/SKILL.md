---
name: live-dashboard
description: Create or update a live OpenUI dashboard of current state, pending decisions, and recommendations instead of dumping walls of text in the terminal.
metadata:
  version: 0.1.4
---

# live-dashboard

Create or update a live OpenUI Lang dashboard with your current state, pending decisions, and recommendations. Keep terminal replies short instead of repeating the dashboard in prose.

If `HC_TERMINAL_ID` is set, you run inside Herdr: read `references/herdr.md`. Otherwise read `references/standalone.md`. Either one gives you your `$PAGE_DIR` and where to find `PROMPT.md`, the OpenUI Lang guide to read before your first patch.

- **Patch:** write each update as a new file `$PAGE_DIR/patches/<unix-ms>-<word>.oui`. It is deleted once applied.
- **Rejected:** if your patch is gone and `$PAGE_DIR/error.txt` exists, the patch was moved to `rejected/` and the page is unchanged. Fix it and send a new patch.
- **Current page:** `$PAGE_DIR/page.oui` holds the merged page. Read it after a compaction or restart; never write it.
- **Answers:** what the user picks or types on the dashboard reaches your terminal prefixed `[openui-dashboard: $PAGE_DIR]`.
- **Ask once, on the page:** put open decisions on the dashboard instead of repeating them in chat; keep terminal replies to a short line naming what changed.
- **Keep it about now:** drop answered decisions and stale items in your next patch. When invoked again mid-session (e.g. before compacting), refresh current state, prune resolved items, and clean up leftover temp or state files.

## What makes a good dashboard

Lead with what needs the user's eyes or decision, and show rather than tell:
- **Status at a glance:** open with a concise header and KPI cards (`OverviewCardBlock`) or status callouts so the user reads the current state in seconds.
- **Decisions up front:** one card per open decision with concrete options and a clear recommendation — never bury questions in prose.
- **Show the evidence visually:** embed screenshots or mockups (`ImageBlock`/`ImageGallery`) instead of naming image paths, use charts for metrics/trends, and tables (`Table`) for diffs or comparisons (see `PROMPT.md`'s reference table for extra components).
- **Tuck detail behind tabs or links:** use `Tabs` / `Accordion` for secondary detail, `@OpenUrl("dashboard://<pageId>")` to jump to another agent's dashboard or a sibling sub-dashboard (`$PAGE_DIR--<name>`), and `@OpenUrl("/abs/path/to/index.html")` to open standalone HTML / Atlas pages.
