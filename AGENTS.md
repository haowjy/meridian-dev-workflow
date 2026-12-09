# meridian-dev-workflow

A development team for Meridian projects: leads the user works with in a session, the
specialists they delegate to (coders, reviewers, probers, researchers), and the skills
that carry a change from first edit to merged PR. It ships through `mars add` and as a
plugin for Claude Code, Codex, Cursor and OpenCode.

## Rules

- **meridian-base is always installed beside this package.** Name its agents
  (`explorer`, `kb-lead`, `kb-maintainer`, `cold-reader`, `session-miner`) and
  skills (`/llm-writing`, `/knowledge-layers`, `/md-validation`, ...) freely: Mars
  installs it alongside, and the plugin bundles it.
- **Codex and OpenCode plugins carry skills only,** so no agent a skill names
  resolves for those users.
- **`plugin/` and its catalogs are Mars output.** `plugin/`, `.claude-plugin/`,
  `.cursor-plugin/` and `package.json` are rebuilt at each release; never edit them by
  hand. `meridian mars build plugin` brings them current before one.
- **The plugin bundles the meridian-base version recorded in
  `plugin/.mars-plugin.json`.** After a meridian-base release that changes its agents
  or skills, release this package too, or plugin users keep the old ones.

## Watching

- `cross-family: lab` on reviewer and design-lead: a reviewer spawned by an Opus lead should run on neon, and one spawned by a Codex or neon lead on opus. Check the model on the first real spawn rows after Meridian 0.35.0 ships.

- **Reviewers and coders judge by the project's own rules (`/review`,
  `/dev-principles`, `/audit-simplify`).** On the next Flow review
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
- **Structure before style (`/information-architecture`, `/wireframe`,
  `/uxdev` `resources/direction.md`).** On the next UI run where the
  structure is open: the agent loads `/wireframe` without being told, and
  through it `/information-architecture`; writes down the things, their
  nesting, labels and the frame; draws grey-box wireframes from the kit,
  runs `scripts/validate.py` and screenshots each screen, and shows them
  before any styled mockup; a mockup-dev spawn stops at the wireframes. On
  the next run that organises a dashboard, status page or docs set, the
  agent loads `/information-architecture` alone and returns the written
  structure, not wireframes. Watch for the overcorrection, wireframes for
  a visual tweak on a settled layout, for screens that copy `assets/example.html`'s
  layout instead of the product's structure, and for parallel mockup-dev
  spawns writing their structure into the project's design docs before the
  human has chosen one.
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
- **product-lead as the user's point of contact.** On the next long
  product-lead runs in meridian-flow: it keeps what it knows about each lead
  outside its context and picks it up after compaction; it tracks leads the
  user launched, not only its handoffs; its handoff briefs say it coordinates
  the lead, and the lead keeps it informed. If leads don't report back, the
  brief line needs to say what to report.
- **`/catch-up-page`.** On the next runs where the user asks for a catch-up
  page or atlas mode: the lead loads `/catch-up-page`, and through it
  `/atlas`, `/information-architecture` and `/design-craft` only to start or
  restructure the page, building the page without a separate structure doc.
  Across the turns after: it updates the page in the turn something changes,
  reads `answers.json` each update and resolves the items it answers, asks
  each question once on the page with one line in chat, never re-asks in
  chat, and points a returning user at the page instead of re-explaining.
  Check that it loads on its own when a lead has open questions across
  several streams, and not for a one-off report. Watch for the
  overcorrection: a conversational question pushed onto the page.
- **Reviewers hand wide reading to one `explorer` (`/review` Read It
  Whole).** On the next reviews of a change that deletes or replaces code
  or repeats a pattern: the reviewer still reads the change itself, spawns
  one explorer for the sweep instead of grepping it all, and spawns none
  for a small local change.
- **One reviewer, one round, one probe per feature.** On the next lead run
  that builds a feature in phases or part PRs: one code review of the whole
  feature, not one per part; the reviewer loads `/audit-simplify` or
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
- **design-lead designs alone, after zooming out.** On the next
  design-lead runs: it zooms out to the system around the problem before
  proposing a structure, reading the docs itself and, in a large area,
  having explorers find what's related first; it builds or
  compares real alternatives instead of settling on the first structure it
  finds; when it goes past the design into planning or code, the problem
  needed it. Since `/architecture` asks for it: the design compares real
  alternatives even when the first looked right, and for each reference
  the human named it says what it read of how that system works (source,
  docs, its builders' write-ups), not what it recalled.
- **product-lead hands off leads the user steers.** On the next run where
  the user is about to leave or asks about spawning: it writes handoffs
  and gives the launch commands, and spawns a lead only when told to.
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
- **Simplification audits (`/audit-simplify`).** On the next runs where a
  user invokes `/audit-simplify`, a lead loads it after patches or states
  pile up, or a reviewer/design-review loads it for structural scrutiny:
  leads audit user surface/concept and code/data workarounds, spawn a
  report-only `reviewer` from a second model family (`/agent-staffing`),
  do/delegate code-only cuts directly, send new boundaries/data models to
  `design-lead`, and bring user-facing cuts as recommendations; reviewers
  stop at the role line, open `resources/review-rubric.md`, and keep
  user-facing cuts as recommendations rather than silent edits or blockers.
  Watch for leads changing user-visible behavior without asking, stopping at
  a list of code-only refactors without doing them, running an extra reviewer
  after a review round ended, or `reviewer`/`investigator` editing code from
  the Act section.
- **PR media goes up with `gh --attach` (`/agent-browser`, `/dev-workflow`
  ship).** On the next PR with visible changes: screenshots, plus one short
  video of the main flow from the browser run that showed it works, are
  referenced from the draft by path and uploaded with `--attach`; nothing
  is committed; the agent checked the contact sheet for secrets. Watch for
  a run that records many videos where stills would do, for scraping or
  design-reference runs that record at all, for a body still pointing at a
  local path after a failed upload, and for a repo whose own template says
  to commit media: the repo's rule wins until its owner changes it.
