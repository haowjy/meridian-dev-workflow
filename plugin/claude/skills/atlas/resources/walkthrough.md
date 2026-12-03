# Standalone HTML Walkthrough

Use this mode when the human wants a single-topic, offline `file://` walkthrough
combining clickable diagrams, state machines, comparisons, open decisions, and
screenshots or other visual evidence — for a feature rollout, architecture
proposal, migration, bug postmortem, or story world.

## Start From the Shell

Copy `assets/walkthrough/index.html` into the deliverable folder (beside any
`images/` directory) and replace its placeholder views, inline SVGs,
`INSPECTORS`, and `EVIDENCE` data.

Keep the file self-contained: inline CSS, JS, and SVG, plus relative paths to
local images. Do not add CDN scripts, external fonts, or `fetch()` calls, so the
page opens directly over `file://` with networking off.

## Choose the Views

Keep only the views the topic actually needs; delete unused nav items and
sections rather than padding them.

- **Overview (first view):** States what the topic is and its main point without
  a click (`/meridian-dev-workflow:structured-artifact`), paired with a top-down clickable SVG map and
  sticky inspector.
- **Deep dives (optional):** One view per major subsystem, phase, or arc, each
  with its own clickable SVG + inspector and concise tables or panels.
- **State machines (optional):** Tabbed switcher (`role="tablist"`) where each
  machine has a clickable SVG + inspector. Keep edge labels to a few words
  (`resources/diagrams.md`).
- **Decisions / Comparison (optional):** Side-by-side Today vs. Proposed panels
  and a Decisions table (`Decision`, `Recommendation`, `Alternative / Tradeoff`)
  with the context needed to decide.
- **Evidence gallery (optional):** Category filter pills, responsive card grid,
  and a keyboard-accessible lightbox (`Esc` closes and returns focus to the
  trigger). Populate `images/` with real screenshots (captured via
  `agent-browser` or pulled from PR attachments) instead of leaving the shell's
  placeholder SVGs; label any drawn mockup or proposal clearly so it cannot be
  mistaken for observed behavior (`/meridian-dev-workflow:structured-artifact` `resources/images.md`).

## Wire Diagrams and Layout

- **Clickable SVG nodes:** Give each box
  `class="node-g" data-inspector="<group>" data-node="<id>" role="button" tabindex="0" aria-pressed="false"`.
  Initialize one default node per diagram on load so no inspector starts blank.
- **Hold the layout still:** Keep `min-width: 0` on `.main` and
  `.atlas-stage > *` with `overflow-x: auto` on `.diagram-card` so wide SVGs
  scroll inside their card with zero page-level horizontal overflow at `375px`.
  Selecting a node updates the sticky inspector in place; the lightbox overlays
  the page.
- **Escape dynamic text:** Pass every string interpolated into `innerHTML`
  (inspector fields, paths, gallery titles, descriptions, tags) through `esc()`
  so code snippets like `<iframe ...>` or `<alias>` render literally instead of
  breaking the DOM.
- **Visual and copy craft:** Keep the neutral surface palette, hairline borders,
  and light/dark toggle. Follow `/meridian-dev-workflow:design-craft` for copy (no interface narration,
  no emoji headings).

## Verify Over `file://`

Open the delivered `index.html` directly via `file://` in a browser
(`/meridian-dev-workflow:structured-artifact` `resources/delivery.md`):

- Check desktop (~1280px) and mobile (`375px`) widths: zero console or page
  errors, zero horizontal page overflow, readable contrast in both light and
  dark themes.
- Exercise every control: left-rail and mobile `<select>` navigation, clicking
  and keyboard-selecting (`Enter`/`Space`) diagram nodes, switching state
  machine tabs, filtering the gallery, opening and closing the lightbox (`Esc`
  returns focus), and toggling the theme.
