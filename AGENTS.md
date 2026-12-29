# meridian-dev-workflow

A development team for Meridian projects: leads the user works with in a session, the
specialists they delegate to (coders, reviewers, probers, researchers), and the skills
that carry a change from first edit to merged PR. It ships through `mars add` and as a
plugin for Claude Code, Codex, Cursor and OpenCode.

## Rules

- **meridian-base is always installed beside this package.** Name its agents
  (`explorer`, `kb-lead`, `cold-reader`, `session-miner`,
  `web-researcher`) and
  skills (`/llm-writing`, `/knowledge-layers`, `/md-validation`, ...) freely: Mars
  installs it alongside, and the plugin bundles it.
- **Model names (`opus`, `neon`) and their descriptions come from [meridian-base-models](https://github.com/haowjy/meridian-base-models)**,
  through meridian-base. Add a model or change its description there (`../meridian-base-models/AGENTS.md`), never
  in a `[models]` table here.
- **Codex plugins carry skills only,** so no agent a skill names
  resolves for those users.
- **`plugin/` and its catalogs are Mars output.** `plugin/`, `.claude-plugin/`,
  `.cursor-plugin/` and `package.json` are rebuilt at each release; never edit them by
  hand. `meridian mars build plugin` brings them current before one.
- **The plugin bundles the meridian-base version recorded in
  `plugin/.mars-plugin.json`.** After a meridian-base release that changes its agents
  or skills, release this package too, or plugin users keep the old ones. Because
  `mars.toml` declares `meridian-prompter` under `[local-dependencies]`, release
  `meridian-prompter` before this package when `meridian-base` bumps a minor version,
  and run `meridian -C "$PWD" mars upgrade` before `mars version` so `mars.lock`
  advances off the old locked versions.

## Watching

- **Primary lead parity, Mars 0.56.14 cascades, and `user-invocable: false` (`skills/tech-lead`, `design-lead`, `ux-lead`, `product-lead`, `solo-dev`, `retro`, 29 Dec 2026).** On the next runs: `/tech-lead`, `/design-lead`, `/ux-lead`, `/product-lead`, `/solo-dev`, and `/retro` work directly in any chat while their thinned `agents/*.md` profiles resolve the expected `load`/`available`/`subagents` bundles; `/reviewer`, `/prober`, and `/investigator` load their hidden worker skills directly on skills-only hosts; and internal/worker skills stay off `/` menus in Claude Code, Antigravity, and Meridian Flow. Watch for a lead loading `/review`, `/probe`, or `/diagnose` inline instead of spawning its agent, or a host failing to open a hidden worker skill.
- **`retro-lead` and `/retro` (`agents/retro-lead.md`, `skills/retro/SKILL.md`, `skills/product-lead/SKILL.md`):** On the next periodic retro runs: `/retro` runs inline by default and hands off to an interactive `retro-lead` via `/handoff` when requested; `retro-lead` mines multiple sessions/PRs/failure logs before diagnosing (via `session-miner`/`explorer`), verifies each pattern still holds on `HEAD`, skips one-off slips, extends/adds/removes deterministic env fixes, checks, and tests (proven red→green on a real past failure) instead of unit-test or prompt-rule sprawl, fixes internal docs and standing rules before tracing installed skills through `/correct`, gets approval on the hardening plan before editing the repo or opening PRs, and holds machine setup, standing orders, and public GitHub issues for human approval. Watch for proposing already-fixed bugs, duplicating existing checks, launching leads without permission, or skipping `/dev-workflow` on shipped checks.
- **`autopilot` and `im-going-to-sleep` skills (`skills/autopilot/SKILL.md`, `skills/im-going-to-sleep/SKILL.md`, `agents/tech-lead.md`, `agents/solo-dev.md`):** On the next autonomous and overnight runs: user-only invocation without self-triggering; overnight rules survive compaction and reach active leads; owning leads perform integration merges one at a time via `/merge-prep`; broader or newly picked-up overnight work stays off `main` (on the shared integration branch); long or cold idle sessions hand off fresh with `session-miner` instead of being woken; and overnight/autopilot mode clears cleanly on return (preserving prior autopilot if it was already active).
- **`design-lead` review convergence, `kb-lead` capture & `ship.md` pre-close research check (`skills/design-lead/SKILL.md`, `skills/dev-workflow/resources/ship.md`, 28 Dec 2026):** On the next design-lead and post-merge runs: `design-lead` re-reviews after substantive findings (returning unresolved Round-2 blockers to its caller instead of declaring implementation-ready), skips comparisons a `prober` ruled out, checks every affected consumer before calling a removal or merge safe, and has `kb-lead` capture settled choices and completed research before handoff; `ship.md` catches post-merge work-dir research before closing the work item.
- **`mockup-dev` defaulting to `neon` at `effort: medium` (`agents/mockup-dev.md`):** On the next wireframe and mockup runs: `neon` (`effort: medium`) keeps density and structure sharp without excessive thinking time or blank-slate visual clichés, actually inspects rendered screenshots, and callers pick `opus` (`effort: high`) when a brief asks for a blank-slate styled visual identity.
- **`product-lead` direct routing (`skills/product-lead/SKILL.md`):** On the next `product-lead` runs when the user gives a decision, bug report, or direction change for an active lead's area (or two leads overlap): messages the owning lead directly and lets it sequence the work instead of asking permission to send, while still skipping FYIs and repeats.
- **`reviewer` model choice by strengths (`agents/reviewer.md`):** After dropping the mixed-family hint from `description`, watch runs that spawn `reviewer` (first pass, second reviewer, or re-review): callers pick from `models:` `when` notes (`opus` for design taste/fit, `astra` for concurrency/security edge-case hunts, `neon` for bugs/regressions/literal spec/structure-rethink) via Meridian's standing guidance — neither switching just to mix families nor blindly keeping the default when another model's note fits.
- **Narrowed git tool denies on `coder`, `routine-coder`, `reviewer`, `investigator`:** On the next runs where an implementer, reviewer, or investigator discards its own edits, generated files, or debug instrumentation: self-cleanup runs cleanly without triggering permission-laundering escalations, while `git stash`, `git switch`, and `git reset --hard` remain blocked (and `git clean` stays blocked on `reviewer` and `investigator`). Watch for any agent using `git checkout <branch>` to switch branches in a shared checkout.
- **Flow-scoped `model-invocable: false` across `meridian-dev-workflow` skills and interactive-lead `available` (`correct`, `brainstorm`, `grill`, `diagnose`, `dev-workflow`, `agent-browser`):** On the next Meridian Flow and CLI runs: specialists stop seeing unrelated dev skills in Flow, `design-lead` reaches `/dev-workflow` and `coder`/`solo-dev`/`tech-lead` reach `/diagnose`, and leads load `/correct` when asked to diagnose a mistake without over-triggering on normal mid-task edits.
- **`product-lead` across user-steered leads (`skills/product-lead/SKILL.md`).** On the next long `product-lead` runs: keeps durable cross-lead state on disk, checks live state before reporting status as current, reconciles open leads on compaction/takeover without sweeping on routine replies, messages leads only when new news changes their next step, and leaves area calls with interactive leads. Watch for over-guarding interactive leads or dropping older open calls across a takeover.
- **`product-lead` discovering installed specialized leads (`skills/product-lead/SKILL.md`):** On projects with extra workflow packages or project-local leads installed alongside `meridian-dev-workflow`: `product-lead` checks `meridian spawn subagents --all` and project/standing rules and hands specialized tracks to the matching lead instead of defaulting to `tech-lead`.
- **`product-demo` skill and expanded `design-craft/resources/persuade.md`:** On the next demo-video or landing-page runs: `product-lead` and `ux-lead` load `/product-demo` before planning or commissioning a demo (attaching `--skills product-demo` to spawned workers), reject contrived premises and duplicate-feature clips up front, calibrate post-action pauses and keep the camera still while UI animates, extract 40–60 ms beat strips, and run the isolated `subagent` blind review outside the project directory; on landing pages, `persuade.md` triggers cleanly via `/design-craft` and catches false floors, vague heroes, invented pre-launch proof, and AI-slop tells without over-constraining intentional brand choices.
