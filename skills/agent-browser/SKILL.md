---
name: agent-browser
description: "Use when a task needs a live browser: scraping, extracting data or design tokens, filling forms, verifying frontend rendering and flows, capturing screenshots, or reproducing a UI bug. Accessibility-tree snapshots let you act on a page in a few hundred tokens instead of parsing HTML."
model-invocable: false
metadata:
  type: reference
---

# agent-browser

Fast browser automation CLI. Chrome/Chromium over CDP, accessibility-tree
snapshots with compact `@eN` refs: interact with a page in a few hundred
tokens instead of parsing HTML.

For specialized flows (dogfood, electron, slack, cloud sandboxes), load the
matching skill with `agent-browser skills get`.

Install once if the command is missing:

```bash
npm i -g agent-browser && agent-browser install   # add --with-deps on Linux
```

## Core loop

```bash
agent-browser open https://example.com
agent-browser snapshot -i        # interactive elements only, with @eN refs
agent-browser click @e3          # act on a ref from the snapshot
agent-browser snapshot -i        # re-snapshot after any page change
agent-browser close
```

Refs (`@e1`, `@e2`, …) are reassigned on every snapshot and go **stale the
moment the page changes**: after navigation, submits, dynamic re-renders.
Always re-snapshot before the next ref interaction.

## Signed-in apps

Use `--profile <path>` when machine or project instructions name a shared
browser profile for signed-in apps.

**On someone else's app, only the human signs in.** At its login wall or bot
check, stop: don't enter credentials, create an account, or try to get past the
check. (In the app you're building or testing, sign in with its test account.)
Give the human the exact headed command to sign in:

```bash
agent-browser --profile <path> --headed open <url>   # omit --profile if none is configured
```

Only one browser can hold a profile at a time. Close your session before you
send the command, and ask the human to quit that window once they're signed in.
In an interactive session, send that command right away while continuing other
work; in a non-interactive spawn, mark the app unverified live, fall back to
docs or write-ups where useful, and include that command in your report.

## Commands you reach for

```bash
# interact
agent-browser fill @e1 "user@example.com"
agent-browser type @e2 "query"; agent-browser press Enter   # type needs a target; without one it does nothing
agent-browser keyboard type "query"   # real keystrokes into whatever has focus
agent-browser select @e9 "value"; agent-browser check @e12; agent-browser hover @e4

# read
agent-browser get text @e5          # also: html | value | attr <name> | url | title
agent-browser snapshot              # full tree (omit -i)
agent-browser eval "document.title"

# capture
agent-browser screenshot out.png    # --full for full-page, --annotate to label a finding
agent-browser pdf out.pdf
agent-browser record start out.mp4  # records the open page; --cursor, --contact-sheet
agent-browser click @e3             # ...the actions to show...
agent-browser record stop           # saves the file (needs ffmpeg; `doctor` checks)

# diagnose
agent-browser console               # console messages
agent-browser errors                # runtime/page errors   (--json on either)
agent-browser network requests      # also: network har
agent-browser react tree|inspect|renders   # React component detail
agent-browser vitals                # performance

# wait
agent-browser wait --load networkidle
```

## Capturing evidence

Screenshot the state your report cites. Stills carry the evidence: they
show layout, text, and before/after pairs faster than a video. A run that
shows a change works also records one short video of its main flow, so the
person reviewing it sees the change in use. Record more when the evidence
is the sequence or the motion: a flow that breaks partway, flicker or
timing, an animation, a hover state that vanishes, drag-and-drop, streaming
text. A video is for a human; you and other agents read the stills, so pair
each video with screenshots of its key states.

Start the recording on the page you already have open, just before the
action that matters, and stop once the result is on screen; keep it short.
`--cursor` draws the pointer so clicks and drags show, and
`--contact-sheet` saves a timestamped strip of the visual changes, which is
how you check a video's content. `agent-browser record --help` has the rest.
Check captures for secrets before they leave the machine: stills and video
catch autofilled fields and tokens in the URL bar.

## Sessions are shared

Other agents on the machine drive their own browser sessions through the same
daemon. Name yours with your spawn ID (the one your caller holds): use
`--session <spawn-id>-<task>` on every command, or set
`AGENT_BROWSER_SESSION`. Close only that one:
`agent-browser --session <name> close`. Never `close --all`: it ends every
other agent's browser mid-run.

Add `--json` for structured output to pipe elsewhere.

## Going deeper

The binary serves docs matched to its installed version: load them when the
core surface isn't enough or a command behaves unexpectedly:

```bash
agent-browser skills get core --full    # full command reference + templates
agent-browser skills get dogfood        # exploratory testing / QA / bug hunts
agent-browser skills get electron       # desktop apps (VS Code, Slack, ...)
agent-browser skills get slack          # Slack workspace automation
agent-browser skills list               # everything on the installed version
```
