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
- **Codex and OpenCode plugins carry skills only,** so no agent a skill names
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

- **Flow-scoped `model-invocable: false` across `meridian-dev-workflow` skills and interactive-lead `available` (`correct`, `brainstorm`, `grill`, `diagnose`, `dev-workflow`, `agent-browser`):** On the next Meridian Flow and CLI runs: specialists stop seeing unrelated dev skills in Flow, `design-lead` reaches `/dev-workflow` and `coder`/`solo-dev`/`tech-lead` reach `/diagnose`, and leads load `/correct` when asked to diagnose a mistake without over-triggering on normal mid-task edits.

- **`prober` and `web-researcher` on `deepseek` (`opencode-go/deepseek-v4.1-flash`, 1214 build via `opencode`, set in `~/.mars/config.toml`; 22 Dec 2026).** On the next `prober` runs: it drives CLI and browser (`agent-browser`) checks independently, catches soft UX glitches, and does not claim passes it didn't verify; once 2–3 real runs hold, decide whether to move `deepseek` ahead of `terra` in `agents/prober.md`. On the next `web-researcher` runs (`meridian-base`): citations and numbers match opened primary sources rather than drifting, and reports don't bloat (earlier `explorer` runs hit 40–46 KB). Also note OpenCode Go's DeepSeek ZDR agreement runs through 31 Dec 2026 and weekday 2× peak pricing hits 8–11 PM and 1–5 AM EST.
- **`/source-study` non-duplication and exact citations (`skills/source-study/SKILL.md`, `source-researcher.md`).** On the next `source-researcher` fan-out runs: it writes to the brief's target path (else the work directory), records each checkout's commit SHA or tag once and cites repo paths and file/line references per claim, reports the file path and gaps, and does not re-read delegated repositories end to end.

- **`design-lead` first-principles step-back (`agents/design-lead.md`, `/architecture`, `/source-study`, `/ux-references`, `/rethink-structure`).** On the next `design-lead` runs (and UI/architecture reference studies): it steps back to `/first-principles` when constraints or references (architectures, UIs) haven't been checked or options pile up workarounds, skips the heavy pass on well-scoped briefs, and separates a reference's constraints from ours instead of porting patterns by analogy. Watch for `design-lead` over-triggering `/first-principles` on routine briefs, or a spawned `design-lead` returning only a framing report with no design.
- **Model choice from agent notes (`reviewer.md`, `coder.md`, `meridian spawn subagents NAME`).** On the next lead runs that delegate: leads pick models using the agent's model notes without prescriptive staffing rules, and mix model families across review passes (e.g., plan review vs. code review) rather than defaulting every review pass to `opus`. Watch for leads still locking every review onto one model, or overriding with `-m` without reason.
- **Deferred work and colocated docs follow the project's own conventions (`/issues`, `/dev-principles`).** On the next runs in repos that track deferred work in GitHub issues or keep design rationale outside `.context/`: agents follow the project's conventions instead of creating `.context/TODO` or `FUTURE` files.
- **Review rounds (`/dev-workflow` `resources/reviewers.md`, `/rethink-structure`).** On the next lead run that audits or reviews: a second reviewer comes with a stated reason; reviewers started together are briefed report-only and one agent fixes from both reports. Watch for a report-only reviewer that still edits.
- **Rethink structure before review (`/dev-workflow` Review, `/rethink-structure`, `ux-lead`).** On the next `ux-lead`, `solo-dev` and `tech-lead` branches: once the feature is built, the lead rereads the human's observations and groups fixes by cause, and runs `/rethink-structure` without being asked when fixes piled up on one area or a mistake repeated; that review goes to a fresh reviewer briefed for a step-back. `ux-lead` reaches review without waiting for visual sign-off, while still iterating fast on visual changes. Watch for a lead that never runs it after a fix-heavy build, one that runs it on every feature, and a step-back that only restates the diff.
- **Reviewers and coders judge by the project's own rules (`/review`,
  `/dev-principles`, `/rethink-structure`).** On the next Flow review
  (or any repo whose `AGENTS.md` accepts rare edge cases or timing races):
  the reviewer still looks for races and security bugs where the code
  touches them, grades severity by the project's rules and stakes (leaving
  accepted timing windows as notes instead of blockers), challenges
  half-built guards for unneeded guarantees as deletion candidates, and
  still blocks on structural debt (duplicate ledgers, repeated selection
  logic). Watch for reviewers softening real bugs or skipping `security.md`
  / `concurrency.md` on product code.
- **Codebase postures and craft resources (`/dev-principles/resources/`,
  `/code`).** On the next coder runs in repos whose `AGENTS.md` states no
  posture: the posture opened matches the repo (`greenfield`, `production`,
  or `legacy-org`), and craft resources (`state-machines`, `type-discipline`,
  `low-friction-design`, etc.) open when their trigger fires rather than on
  every run. Watch for `legacy-org.md` making coders timid in single-owner
  repos and for `low-friction-design.md` dropping confirmations on
  irreversible actions.
- **Disclosure and a still layout (`/information-architecture` Show What
  They Need Now, `/design-craft` `resources/layout.md`).** On the next UI or
  catch-up page an agent builds or reviews: design-craft loads
  `/information-architecture` when the structure is in question and not for a
  fix inside a settled layout; what changed and open questions stay on the
  first view; each fold names what it holds; the clicked control stays put,
  menus and previews open over the page, sections expand in place. Watch for
  the overcorrection: everything folded to look calm, a third level of
  nesting, or a peek that pushes a diagram.
- **Issues show the problem (`/issues`).** On the next issues agents file:
  the open issues were searched first; the body follows the repo's issue
  template, else the PR template's before-fix sections, else
  `resources/issue-template.md`; a bug has repro steps with expected and
  actual and the commit; anything visible has a screenshot attached with
  `gh --attach`; slowness has numbers with what they ran on; no spawn IDs or local
  paths. In meridian-flow, the fixing PR's Why and Examples start from the
  issue's.
- **Calls under an unclear brief are reported, not asked (`/dev-workflow`
  Keep Going).** On the next autonomous lead runs: the calls made go in the
  work directory with their reasons, and the final report lists them apart
  from the questions still open.
- **design-lead reviews at the draft.** On the next interactive design-lead
  runs: the reviewer starts in the turn the draft is written, its brief
  carries what the human said and decided, and once the review is back the
  human sees the design with only the questions it leaves open, not a
  request to approve the whole. Work a handoff brief lists as unreviewed is
  under review in the new lead's first turn.
- **product-lead across user-steered leads (`agents/product-lead.md`).** On
  the next long product-lead runs: it keeps durable cross-lead state on disk,
  checks live state before reporting a lead's status as current, reconciles
  all open leads on compaction or takeover without sweeping on outgoing
  handoffs or routine replies, messages leads only when new news changes
  their next step, leaves area calls with interactive leads without adding
  scope or its own recommendation, keeps spawned leads asking it for
  decisions, and writes handoff briefs that tell leads what changes to report
  back. Watch for it over-guarding an interactive lead, dropping older open
  calls across a takeover, or over-checking live turns on routine replies.
- **Reviewers hand wide reading to one `explorer` (`/review` Read It
  Whole).** On the next reviews of a change that deletes or replaces code
  or repeats a pattern: the reviewer still reads the change itself, spawns
  one explorer for the sweep instead of grepping it all, and spawns none
  for a small local change.
- **One reviewer, one round, one probe per feature.** On the next lead run
  that builds a feature in phases or part PRs: one code review of the whole
  feature, not one per part; the reviewer loads `/rethink-structure` or
  `/architecture` on its own when structure looks wrong, and still reports
  structure findings; blocking structure findings and shared causes go to
  `design-lead` instead of a second round; the re-review stays on the
  fixes; the prober runs once on final code, from a brief that leads with
  the user's goal, and its report has a "What felt off" part. Watch for the
  structure lens going soft without the thermo lane, and for regressions
  that the narrow re-review or the single probe missed. Observed on
  model-staffing (Mars 0.42, Meridian 0.31): every part PR was reviewed,
  because meridian-cli `docs/releasing.md` asked for it (since changed); the
  lead ran another fix round after a failed re-review "because the findings
  shrank" (the cap now names that excuse); and a final re-review that failed
  got a third "last check". Watch whether the reworded cap holds.
- **Reviewers fix every finding they are confident about (`/review`
  `resources/fixes.md`).** On the next reviews: the reviewer fixes only
  after its report is drafted, loads the skills the fix calls for (UI skills
  and a browser check for UI fixes), leaves product questions and
  redesign-level structure in the report, and its behavior-changing fixes go
  to one re-review by a fresh reviewer. Watch for a reviewer softening
  findings it would have to fix, and for a fix commit that sweeps in the
  lead's own uncommitted edits.
- **design-lead reads the references it names (`/architecture`).** Zooming
  out, explorers and real alternatives showed; on the next design-lead run
  whose human names a reference system: for each, the design says what it
  read of how that system works (source, docs, its builders' write-ups),
  not what it recalled.
- **Implementers own the codebase (`/code`).** On the next `coder`,
  `routine-coder`, `solo-dev` and `ux-lead` runs: they merge repeated code
  and fix the bugs they find instead of adding beside them or reporting
  them, and a spawned coder names each fix beyond its task in its report.
  Watch for fixes that spread a change past what its review can cover.
- **Whoever writes the code verifies it (`/dev-workflow` Verify,
  `/testing`).** On the next lead runs that delegate code: the coder
  exercises each failure on the real system and the lead reads its report
  instead of probing again; the full suite runs on the commit sent to
  review and the commit shipped, and a review fix reruns only its tests;
  `/post-dev` catches user docs the change made stale.
- **Fewer preloaded skills on leads (`ux-lead`, `solo-dev`, `tech-lead`, `product-lead`, `design-lead`; 16 Dec 2026).** `/llm-writing` is optional on every lead, since leads rarely followed it preloaded; `ux-lead` and `solo-dev` also moved `/work-artifacts` and some code skills to optional. On the next lead runs: the lead loads `/llm-writing` before a PR body, doc or KB page, `/work-artifacts` when it starts tracking work, and `ux-lead` loads `/code` when it starts editing. Watch for durable text or code written without the skill that covers it.
- **`/ux-references` runs on its own and reaches signed-in apps (`skills/ux-references/SKILL.md`, `ux-lead`, `uxdev`, `browser`).** First real run (Flow, 16 Dec 2026): the lead asked the human four times which signed-in apps it could open, ran write-ups and live lanes at once, and its three `browser` runs all stopped at login or Cloudflare walls because the headless profile had no logins. On the next UI rounds: the lead picks the topic, builds the full candidate list before any live lane, and runs the study without checking in; `browser` uses a signed-in profile only where user instructions name one, and stays read-only; live lanes return screenshots plus clips of what moves; the recommendation is written in the project's own tokens and components; `ux-lead` still runs it once and passes findings into `mockup-dev` briefs, and plain fixes inside an existing pattern don't load it. Watch for a lead that still pauses to ask, and for live lanes that retry a wall instead of marking the app unverified.
- **PR media goes up with `gh --attach` (`/agent-browser`, `/dev-workflow`
  ship).** On the next PR with visible changes: screenshots, plus one short
  video of the main flow from the browser run that showed it works, are
  referenced from the draft by path and uploaded with `--attach`; nothing
  is committed; the agent checked the contact sheet for secrets. Watch for
  a run that records many videos where stills would do, for scraping runs
  that record at all, for a body still pointing at a
  local path after a failed upload, and for a repo whose own template says
  to commit media: the repo's rule wins until its owner changes it.
- **Merges and rebases route to `routine-coder` (`/dev-workflow`).** On the next lead runs (`tech-lead`, `solo-dev`,
  `ux-lead`) that merge or rebase: the lead spawns `routine-coder` with
  `/merge-prep` attached instead of `coder`, and `routine-coder` resolves
  conflicts from intent and checks the combined build. Watch for complex UI or
  structural merge conflicts that outgrow `routine-coder`.
