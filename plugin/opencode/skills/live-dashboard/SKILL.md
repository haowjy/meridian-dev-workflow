---
name: live-dashboard
description: Create or update a live OpenUI dashboard of current state, pending decisions, and recommendations instead of dumping walls of text in the terminal.
metadata:
  version: 0.1.24
---

# live-dashboard

Create or update a live OpenUI Lang dashboard with your current state, pending decisions, and recommendations. Keep terminal replies short instead of repeating the dashboard in prose.

If `HC_TERMINAL_ID` is set, you run inside Herdr: read `references/herdr.md`. Otherwise read `references/standalone.md`. Either one gives you your `$PAGE_DIR` and where to find `PROMPT.md`, the OpenUI Lang guide to read before your first patch.

If you start, track or hand work to other agents that keep their own dashboards, also read `references/hub.md`: your page becomes their hub.

- **Patch:** write each update as a new file `$PAGE_DIR/patches/<unix-ms>-<word>.oui`. It is deleted once applied. `$PAGE_DIR/page.oui` holds the merged page; never write it.
- **Reread `page.oui` before every patch** (once it exists): a patch replaces only the statements it names, so anything you leave out stays as it was. Rewrite every statement the new state changed (header subtitle, number cards, status callouts), not only the part you worked on, and drop answered decisions.
- **Rejected:** if your patch is gone and `$PAGE_DIR/error.txt` exists, the patch was moved to `rejected/` and the page is unchanged. Fix it and send a new patch.
- **Answers:** what the user picks or types on the dashboard reaches your terminal prefixed `[openui-dashboard: $PAGE_DIR]`.
- **Ask once, on the page:** put open decisions on the dashboard instead of repeating them in chat; keep terminal replies to a short line naming what changed.
- **Way back in:** before your first patch in a session (a resumed one too), write `$PAGE_DIR/resume.txt`, one `Label: command` per line, so the user can copy a command that brings you back after your terminal closes. Commands must work from any folder. Overwrite the file: an old one points at another session. Skip it if you don't know your session's ID.
  - Under Meridian (`$MERIDIAN_CHAT_ID` is set):
    ```bash
    mkdir -p "$PAGE_DIR" && m="meridian -C '$MERIDIAN_PROJECT_DIR'" && printf '%s\n' "Continue: $m --continue $MERIDIAN_CHAT_ID" "Fork: $m --fork $MERIDIAN_CHAT_ID" "New chat with this as context: $m --from $MERIDIAN_CHAT_ID" > "$PAGE_DIR/resume.txt"
    ```
  - In plain Claude Code (`$CLAUDE_CODE_SESSION_ID` is set): `Continue: cd '<project dir>' && claude --resume <id>`. In another agent, its own resume command.
- **Invoked again mid-session** (e.g. before compacting): refresh the whole page to the current state and prune resolved items.

## What makes a good dashboard

Lead with what needs the user's eyes or decision:
- **Status at a glance:** open with a concise header and KPI cards (`OverviewCardBlock`) or status callouts so the user reads the current state in seconds.
- **Decisions up front:** one card per open decision with concrete options and a clear recommendation. Never bury a question in prose.

## Main page and sub-dashboards

- **The main page** answers "what is happening now, and what needs you": status, open decisions, what changed.
- **Then ask what else would help the user understand that state,** and what would let them look at one part more specifically: the findings behind a "3 issues" count, a walkthrough of how a change works, one page per PR or per step, a comparison they come back to while deciding. Each goes on a sub-dashboard, linked from the line on the main page it explains. Write it as a sibling page in `$PAGE_DIR--<name>` (the same patch flow) and link it with `@OpenUrl("dashboard://<pageId>--<name>")`, where `<pageId>` is the last folder of `$PAGE_DIR`.
- **Small optional detail** tied to one card on the main page (command output, extra context for a decision) stays there, behind `Tabs` or `Accordion`. A whole review or walkthrough doesn't.
- **Name what's behind the link:** a noun and a count ("Review: 14 findings", "Step 2 of 4: migrate sessions"), never "Details".
- **One step deep:** a sub-dashboard links back to the main page and doesn't split into sub-dashboards of its own.
- **Decisions and changes stay on the main page,** even when their explanation lives on a sub-dashboard: the question sits where the user answers it.

## Show the evidence

Every claim the user might act on ("done", "fixed", "faster", "broken") shows what it rests on, on the page:
- **What it looks like:** a screenshot with `ImageBlock`, before and after side by side in `ImageGallery`. Save shots under `$PAGE_DIR/shots/` and write the relative path (`shots/after.png`); never name a path the user has to go open.
- **Several views of one thing** (screenshots of each state, the same result per platform, raw and rendered): one `Tabs` with a tab per view, not a stack the user scrolls past.
- **What ran:** the command and the lines of output that carry the result, in a `CodeBlock`: the failing assertion, the passing summary, the timing. Not the whole log.
- **Numbers:** a chart for a trend or a comparison, a `Table` for exact values or a diff.
- **What you didn't check:** say so in a `Callout("warning", ...)`, and mark a guess as a guess.

## Draw it

When you explain how parts connect, what happens in what order, or what changes between two versions, draw it rather than describe it:
- **A sequence of steps:** `Steps`.
- **Options compared on the same points:** a `Table`, or `CompositeCardBlock` cards.
- **Boxes and arrows** (an architecture, a flow, a sequence of calls, a state machine, a data model): `MermaidDiagram(code, title?)`. It takes flowchart, sequence, state, class and ER diagrams; put the type header on its own line and keep it under ~40 nodes. The user clicks it to enlarge. A diagram that explains how something works, rather than what to decide, goes on the sub-dashboard for that explanation. For a large map the user will explore, build an HTML page and link it (below).

## Link everything you name

When the page names something the user can open, make it a button they click, not text they copy:
- **A web page, PR or issue:** `Button("PR #12", @OpenUrl("https://github.com/..."), "tertiary")`.
- **A local HTML page or report:** `@OpenUrl("/abs/path/to/index.html")`.
- **Another agent's dashboard:** `@OpenUrl("dashboard://<pageId>")`. Find its id with the page index (see your backend's reference).
- **One of your sub-dashboards:** `@OpenUrl("dashboard://<pageId>--<name>")` (see Main page and sub-dashboards).

Group a card's links in one `Buttons` row at its end.
