---
name: atlas
description: 'Load when the human wants a browsable HTML page, visual walkthrough, explanation, or relationship map of anything (a product flow, report, process or recipe, migration, postmortem, story world, place, or codebase): annotated images with numbered callouts, short inline videos, step sequences, drill-down diagrams, or a durable Markdown atlas. Not for a single static Mermaid block in prose. Its `resources/diagrams.md` holds diagram craft for any page.'
metadata:
  type: reference
---

# Atlas

Build visual, browsable guides for a human reader across three jobs:

- **Walkthroughs** — how something works or happens, step by step: ordered
  frames or short clips, each with one line of text saying what happens and why.
- **Explanations** — start from what the reader already knows, show the real
  thing, then explain why it works that way.
- **Relationship maps** — who or what connects to what and how: a system's
  parts, a story's characters, an organization, a family, or ideas.

Show the thing before explaining it (annotated pictures, short clips, or
diagrams with minimal words beside them), and stamp point-in-time guides with
the version, date, or edition they describe.

## Pick the Output Form

- **Standalone HTML Walkthrough / Explainer** (`resources/walkthrough.md`):
  Copy an `editorial`, `tabbed`, `canvas`, `scrolly`, `doc`, or `multidoc`
  starter with `scripts/init-explainer.mjs`, then edit it directly. Opens
  offline over `file://`; React Flow maps use `<script type="text/atlas-map">`
  blocks.
- **Durable Markdown Atlas** (`resources/markdown-atlas.md` + `assets/atlas/`):
  Markdown pages with one Mermaid diagram each, living beside what they
  describe when people or agents will keep editing them over time. A page
  much past a dozen or so boxes usually reads better split: a box that opens
  its own page, rather than one huge diagram.
- **Making media** (`resources/media.md` + `scripts/`): `screens.json` region
  manifests, web capture (`capture-regions.mjs`), image callout baking
  (`annotate-image.mjs`), and video prep (`prep-video.mjs`).
- **Software or codebase subjects** (`resources/codebase.md`): Load only for
  software — commit stamps, code links, import-checked arrows, state machines
  from source, and repo atlas checks.
- **One diagram on another page:** `resources/diagrams.md`.
- **Custom React node graph:** `resources/react-flow.md`.
