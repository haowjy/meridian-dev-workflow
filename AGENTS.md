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

- **`sleep-protocol` skill (`skills/sleep-protocol/SKILL.md`, `agents/product-lead.md`, `agents/tech-lead.md`, `agents/solo-dev.md`):** On the next overnight / user-away runs: leads self-load `/sleep-protocol` on away cues (or explicit invocation), share tonight's queue and blocking questions before starting, propagate the mode to active leads (keeping code/conflict work with owning leads), classify cleanly across Hold / integration branch / `main` (respecting `main` merge authority and auto-deploying repos), verify both `neon` and `opus` actually ran before any merge, revert and hold broken integration merges before deleting child branches, keep the integration PR body and 4-bucket morning briefing current, and clear the mode note + notify leads when the user returns.
- **`design-lead` review convergence, `kb-lead` capture & `ship.md` pre-close research check (`agents/design-lead.md`, `skills/dev-workflow/resources/ship.md`, 28 Dec 2026):** On the next design-lead and post-merge runs: `design-lead` re-reviews after substantive findings (returning unresolved Round-2 blockers to its caller instead of declaring implementation-ready), skips comparisons a `prober` ruled out, checks every affected consumer before calling a removal or merge safe, and has `kb-lead` capture settled choices and completed research before handoff; `ship.md` catches post-merge work-dir research before closing the work item.
- **`mockup-dev` defaulting to `neon` at `effort: medium` (`agents/mockup-dev.md`):** On the next wireframe and mockup runs: `neon` (`effort: medium`) keeps density and structure sharp without excessive thinking time or blank-slate visual clichés, actually inspects rendered screenshots, and callers pick `opus` (`effort: high`) when a brief asks for a blank-slate styled visual identity.
- **`product-lead` direct routing (`agents/product-lead.md`):** On the next `product-lead` runs when the user gives a decision, bug report, or direction change for an active lead's area (or two leads overlap): messages the owning lead directly and lets it sequence the work instead of asking permission to send, while still skipping FYIs and repeats.
- **`reviewer` model choice by strengths (`agents/reviewer.md`):** After dropping the mixed-family hint from `description`, watch runs that spawn `reviewer` (first pass, second reviewer, or re-review): callers pick from `models:` `when` notes (`opus` for design taste/fit, `astra` for concurrency/security edge-case hunts, `neon` for bugs/regressions/literal spec/structure-rethink) via Meridian's standing guidance — neither switching just to mix families nor blindly keeping the default when another model's note fits.
- **Narrowed git tool denies on `coder`, `routine-coder`, `reviewer`, `investigator`:** On the next runs where an implementer, reviewer, or investigator discards its own edits, generated files, or debug instrumentation: self-cleanup runs cleanly without triggering permission-laundering escalations, while `git stash`, `git switch`, and `git reset --hard` remain blocked (and `git clean` stays blocked on `reviewer` and `investigator`). Watch for any agent using `git checkout <branch>` to switch branches in a shared checkout.
- **Flow-scoped `model-invocable: false` across `meridian-dev-workflow` skills and interactive-lead `available` (`correct`, `brainstorm`, `grill`, `diagnose`, `dev-workflow`, `agent-browser`):** On the next Meridian Flow and CLI runs: specialists stop seeing unrelated dev skills in Flow, `design-lead` reaches `/dev-workflow` and `coder`/`solo-dev`/`tech-lead` reach `/diagnose`, and leads load `/correct` when asked to diagnose a mistake without over-triggering on normal mid-task edits.
- **`product-lead` across user-steered leads (`agents/product-lead.md`).** On the next long `product-lead` runs: keeps durable cross-lead state on disk, checks live state before reporting status as current, reconciles open leads on compaction/takeover without sweeping on routine replies, messages leads only when new news changes their next step, and leaves area calls with interactive leads. Watch for over-guarding interactive leads or dropping older open calls across a takeover.
- **`product-lead` discovering installed specialized leads (`agents/product-lead.md`):** On projects with extra workflow packages or project-local leads installed alongside `meridian-dev-workflow`: `product-lead` checks `meridian spawn subagents --all` and project/standing rules and hands specialized tracks to the matching lead instead of defaulting to `tech-lead`.
- **`product-demo` skill and expanded `design-craft/resources/persuade.md`:** On the next demo-video or landing-page runs: `product-lead` and `ux-lead` load `/product-demo` before planning or commissioning a demo (attaching `--skills product-demo` to spawned workers), reject contrived premises and duplicate-feature clips up front, calibrate post-action pauses and keep the camera still while UI animates, extract 40–60 ms beat strips, and run the isolated `subagent` blind review outside the project directory; on landing pages, `persuade.md` triggers cleanly via `/design-craft` and catches false floors, vague heroes, invented pre-launch proof, and AI-slop tells without over-constraining intentional brand choices.
