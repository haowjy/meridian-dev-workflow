# meridian-dev-workflow

A multi-agent development team for [Meridian](https://github.com/meridian-flow/meridian-cli):
leads you work with in a session, the specialists they spawn, and the skills
that carry a change from first edit to merged PR.

Built on [meridian-base](https://github.com/meridian-flow/meridian-base),
which supplies the shared workers (`explorer`, `session-miner`, `subagent`,
`sweeper`, `cold-reader`) and the coordination skills. Both must be
installed.

## Install

```bash
meridian mars add meridian-flow/meridian-base
meridian mars add meridian-flow/meridian-dev-workflow
meridian config set primary.agent tech-lead
```

### As a plugin, without meridian-cli

The package also ships as a plugin built by Mars, with meridian-base's workers and skills
included, so one install is enough:

| Harness | Install | What loads |
|---|---|---|
| Claude Code | `/plugin marketplace add haowjy/meridian-dev-workflow`, then `/plugin install meridian-dev-workflow@meridian-dev-workflow` | Agents and skills; start a lead with `claude --agent meridian-dev-workflow:tech-lead` |
| Codex | `codex plugin marketplace add haowjy/meridian-dev-workflow`, then `codex plugin add meridian-dev-workflow@meridian-dev-workflow` | Skills only: Codex plugins don't load agents |
| Cursor | `agent plugin marketplace add https://github.com/haowjy/meridian-dev-workflow.git`, then install from Customize | Agents and skills |
| OpenCode | `opencode plugin add git+https://github.com/haowjy/meridian-dev-workflow.git` | Skills only |

The prompts are written for any harness, and every lead can also be started directly in a chat as a slash command (`/tech-lead`, `/solo-dev`, `/design-lead`, `/ux-lead`, `/product-lead`, `/retro`), including on skills-only hosts like Codex and OpenCode. Meridian adds what a plugin can't:
per-Agent model routing, spawns that run in the background, work items, and session history.

## How It Works

### Leads

Each session runs one lead, and each lead owns a different kind of decision.

**tech-lead** (the default) leads technical work. It makes the technical
decisions (approach, structure, tradeoffs, what to cut) and records them in
the work item. It carries one task or several loosely related ones to a
shipped change, tracked in work items.

**product-lead** is your one point of contact for a product. Keep one
session open: it tracks every lead you point it at, tells you what needs
you, settles direction with you, and connects leads whose work overlaps. It
hands work to interactive leads, which you launch as their own sessions so
you can steer them, and spawns research and knowledge capture. It does not
build.

**design-lead** settles technical framing and structure when they are open:
interfaces, boundaries, the data model. It also takes a Redesign Brief from an
implementation lead. It zooms out to the system around the problem, questions
framing, constraints, and references from first principles (`/first-principles`),
compares alternatives and prototypes what's unproven, has the design reviewed,
and returns design docs with a recommendation. Run it as a session or spawn it.

**solo-dev** implements and verifies a change itself, without a team of
implementers (`/solo-dev`).

**ux-lead** works the same way for UI, with you steering visual direction.
It makes small tweaks directly for you to check. When a screen's structure is
open it shows gray-box wireframes before anything styled. For a large change it
explores first, running mockups in parallel when you want to compare
directions, then builds the UI itself. It spawns coders only for a big
frontend build or refactor.

```text
Default: tech-lead.
When direction is open:  product-lead ─handoff→ design-lead | ux-lead | solo-dev | tech-lead
When structure is open:  design-lead ─handoff→ ux-lead | tech-lead | solo-dev
```

### A Change, End to End

Every implementation lead runs the same lifecycle; `/dev-workflow` owns it.

1. **Plan.** Settle the structure before code, enabling refactors first. A
   `reviewer` reads a plan that adds a module, contract or data format other
   code depends on. Then `/pre-dev` sets up the worktree, drafts the PR body
   from the repo template, and captures before-state evidence.
2. **Implement.** tech-lead splits parallel work with `/swarm`
   (`resources/code.md`) and delegates to `coder` and `routine-coder`; solo-dev
   and ux-lead implement the change themselves.
3. **Verify and review.** Whoever wrote the code checks it on the real
   system; the lead then runs `reviewer` and `prober` (`dev-workflow`
   `resources/reviewers.md`).
4. **`/post-dev`** checks the PR body, changelog, review sign-off and
   deferred work, and runs `sweeper`.
5. **Ship.** The lead pushes the branch and opens the PR, or marks its
   draft ready, with a `release:*` label. Merging to `main` waits for a human.

When the structure itself is wrong, the lead writes a Redesign Brief for
design-lead; scope problems go back to you and product-lead.

### Review

`reviewer` judges the code as it stands, not only the diff. Every review
covers:

- correctness and regressions
- maintainability: entanglement, and what the change could delete
- efficiency on hot paths
- security

It settles behavioral findings by running the system; `skills/dev-workflow/resources/reviewers.md` covers when review runs and how review rounds converge.

## Agents

Use the tables below to compare roles. Each agent's description is its
launch guidance: when to use it, what to pass, and what comes back.

Models are profile defaults. Fallbacks and explicit-only options live in each
agent's `models` list; `meridian spawn subagents NAME` shows it with when to use
each entry.

**Leads**

| Agent | Model | Role |
|---|---|---|
| `tech-lead` | opus | Technical decisions for one task or several, delegation, hands-on fixes |
| `product-lead` | opus | One point of contact for a product: tracks leads, settles direction, hands off |
| `design-lead` | opus | Technical framing and design: structural options, interfaces, boundaries, tradeoffs |
| `solo-dev` | astra | Implements and verifies a change itself, without a team of implementers |
| `ux-lead` | opus | Visual direction and UI implementation in one session |
| `retro-lead` | opus | Periodic cross-session retro and environment hardening via deterministic checks and clean skill issues |

**Implementation**

| Agent | Model | Role |
|---|---|---|
| `coder` | opus | Open-ended or harder implementation (features, larger refactors, hard fixes, unsettled UI), with the changelog entry the project reads |
| `routine-coder` | helium | Directed implementation where the brief settles the approach (bounded fixes, mechanical changes, clear-spec tasks, merges and rebases) |
| `mockup-dev` | opus | Gray-box wireframes, then throwaway styled mockups, for comparing directions |

**Verification**

| Agent | Model | Role |
|---|---|---|
| `reviewer` | opus | Finds risks in a commit: correctness, maintainability, efficiency, security. Fixes every finding it is confident about; reports the rest |
| `prober` | luna | Runtime evidence: exercises workflows, reproduces bugs, runs feasibility spikes |
| `investigator` | luna | Root cause of broken behavior; fixes only when the brief assigns it |

**Design and research**

| Agent | Model | Role |
|---|---|---|
| `source-researcher` | luna | How real open-source projects solve a similar problem |
| `browser` | luna | Live websites: design references, scraping, screenshots |

From meridian-base: `explorer` (codebase facts), `web-researcher` (external
facts), `session-miner` (past decisions), `sweeper` (knowledge capture and doc structure),
`subagent` (general tasks).

## Skills

**Workflow**

| Skill | What it covers |
|---|---|
| `pre-dev` | Before the first edit: worktree, PR body draft, before-state evidence |
| `solo-dev` | Full single-session lead method: implement and verify a change yourself while spawning review, probing, merges, and exploration |
| `dev-workflow` | Commits, opening PRs, branch cleanup |
| `post-dev` | Before the PR is ready for review: PR body, changelog, review sign-off, deferred work, knowledge capture |
| `merge-prep` | Understanding both sides' intent before merging or rebasing |
| `issues` | Routing deferred work to `.context/` or GitHub issues |
| `live-dashboard` | Live OpenUI dashboard for current state, pending decisions, and drill-down links (from `openui-dashboard`) |
| `autopilot` | Autonomous mode while the user checks in periodically: settled-work lead launches, context-aware session wake/handoff, risk-tiered merges onto `main` or one shared integration branch, and a live catch-up briefing |
| `im-going-to-sleep` | Overnight autonomous mode: tighter guardrails routing broader work onto one shared integration branch, keeping high-risk or unsettled work off `main`, and leaving a verified morning briefing |

**Engineering**

| Skill | What it covers |
|---|---|
| `dev-principles` | The engineering values code decisions are judged against |
| `code` | Changing code yourself: follow project patterns, delete what you replace, verify for real |
| `architecture` | Boundaries, dependencies, structural risk |
| `testing` | Whether and how to test: tests earn their place by protecting a durable risk |
| `probe` | Runtime verification against the real system |
| `diagnose` | Diagnosis loop for hard bugs and performance regressions |

**Review**

| Skill | What it covers |
|---|---|
| `review` | Base review method: code as it stands, standards and design, maintainability, efficiency, redesign escalation |
| `structure-rethink` | Step back when fixes pile up or mistakes repeat: a strict review of an area's concept, user surface, workarounds, obsolete weight and model/module shape, by a fresh reviewer when one can be spawned, with a review rubric |
| `test-architecture` | Tests that pin implementation, mock rot, sprawl worth deleting |
| `review-alignment` | Systematic check that one artifact matches another |

**UI and visual**

| Skill | What it covers |
|---|---|
| `uxdev` | Visual thinking grounded in the brief and the existing design language; designing a new direction |
| `information-architecture` | How information is organized for a reader, in a product, dashboard, status page or docs: the things, their grouping and labels, where each opens, written down |
| `wireframe` | Drawing that structure as gray-box screens before styling: HTML and SVG kits, checked by script and screenshot |
| `ui-implementation` | Turning a settled direction into production UI |
| `design-craft` | Deliberate color, typography, layout, motion, and copy; AI-generated UI tells by surface |
| `agent-browser` | Driving a live browser: snapshots, interaction, screenshots, signed-in profile handoff |

**Research and docs**

| Skill | What it covers |
|---|---|
| `prior-art` | Studying real shipped predecessors before designing: live apps, shallow-cloned open-source codebases, docs, and the shared reference library |
| `tech-docs` | Writing design documents |
| `architecture-map` | A codebase's atlas: what runs, the code's layers, journeys, state machines and dependency rules, held to the code |

Agents here also load meridian-base skills, including `work-artifacts`,
`shared-dao`, `llm-writing`, `intent-modeling`,
`explore-and-engage`, `zoom-out`, `qi-maintenance`,
`qi-layer`, and `knowledge-layers`. Runtime-supplied capabilities let them
hand off to a new primary session and read past sessions.

## Layout

```
agents/*.md              # Agent profiles (YAML frontmatter + markdown)
skills/*/SKILL.md        # Skills (with optional resources/ subdirectory)
```

## See Also

- [meridian-cli](https://github.com/meridian-flow/meridian-cli): the Meridian coordination engine
- [meridian-base](https://github.com/meridian-flow/meridian-base): the coordination layer this builds on
