import { readFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const DATA = {
  "plugin": "meridian-dev-workflow",
  "tokens": {
    "hookDir": "${MARS_HOOK_DIR}",
    "hookTarget": "${MARS_HOOK_TARGET}",
    "mcpDir": "${MARS_MCP_DIR}"
  },
  "skills": [
    {
      "directory": "agent-browser",
      "name": "agent-browser",
      "description": "Use when a task needs a live browser: scraping, extracting data or design tokens, filling forms, verifying frontend rendering and flows, capturing screenshots, or reproducing a UI bug. Accessibility-tree snapshots let you act on a page in a few hundred tokens instead of parsing HTML."
    },
    {
      "directory": "architecture",
      "name": "architecture",
      "description": "Load when a decision places a boundary, a dependency direction, or a data model, or when a design needs settling: entanglement, tradeoff dimensions, structural risk."
    },
    {
      "directory": "architecture-map",
      "name": "architecture-map",
      "description": "Load when building or reshaping a codebase's architecture map: choosing views (where it runs, code, data, request path, lifecycles, boundaries, limits, journeys), holding arrows to code, and keeping maps current."
    },
    {
      "directory": "atlas",
      "name": "atlas",
      "description": "Load when the human wants a browsable HTML page of anything (product flow, process, story, codebase): a walkthrough, explanation, relationship map, or Markdown atlas. Not for one static Mermaid block."
    },
    {
      "directory": "autopilot",
      "name": "autopilot",
      "description": "Load when the user asks you to run autonomously without pausing for approvals while they check in periodically: launch leads on settled work, risk-tiered merges onto `main` or one shared integration branch, and a live catch-up briefing."
    },
    {
      "directory": "brainstorm",
      "name": "brainstorm",
      "description": "Use to open a creative or problem space with the human and turn an unclear itch, premise, or stuck idea into grounded options worth building: pull their raw sparks first, diverge past obvious defaults, stress-test reality (scrap instead of patch), and shortlist for spark before feasibility.\n"
    },
    {
      "directory": "code",
      "name": "code",
      "description": "Load when you switch from coordinating or designing to changing code yourself, so the change follows the project's patterns, deletes what it replaces, and is verified on the real system."
    },
    {
      "directory": "cold-reader",
      "name": "cold-reader",
      "description": "Run a cold read on durable text (KB pages, AGENTS.md, docs, PR bodies, prompts): strips work context and spawns `cold-reader`, or hands clean paths and reader info to a fresh chat with `/cold-reader-skill` without subagents.\n"
    },
    {
      "directory": "cold-reader-skill",
      "name": "cold-reader-skill",
      "description": "Worker method for `cold-reader` (or a fresh skills-only chat): reads durable docs strictly as their named outside reader in two passes — where the reader stalls and what was written for somebody else — without editing.\n"
    },
    {
      "directory": "correct",
      "name": "correct",
      "description": "Use when the human asks to diagnose why an agent misbehaved, followed bad instructions, or keeps making a mistake: traces the cause across setup (AGENTS.md, .context/, standing orders, config, code) and installed prompt packages, fixes or proposes the local edit, and drafts an upstream issue."
    },
    {
      "directory": "design-craft",
      "name": "design-craft",
      "description": "Load for any frontend work, landing pages, HTML reports, and video captions: makes each visual and copy choice deliberate (color, type, layout, motion, words on screen), directs animation that tells a story, and catches the AI-generated defaults that show up regardless of the brief."
    },
    {
      "directory": "dev-principles",
      "name": "dev-principles",
      "description": "Load when implementing, reviewing, refactoring, or designing code: the engineering values every code decision is judged against."
    },
    {
      "directory": "dev-workflow",
      "name": "dev-workflow",
      "description": "Load for the lifecycle of a code change, from the plan to the merged PR: keep going and when to stop, verify, failing tests, review rounds, merges and rebases, early knowledge capture, commits, the PR, and branch cleanup."
    },
    {
      "directory": "diagnose",
      "name": "diagnose",
      "description": "Load when diagnosing hard bugs or performance regressions. Structured loop from feedback loop through instrumentation to fix."
    },
    {
      "directory": "explore-and-engage",
      "name": "explore-and-engage",
      "description": "Load when you investigate, plan, or recommend: account for the earlier work on the subject, and with a human waiting, share your read and ask the next question while the evidence comes in instead of going silent until it is complete."
    },
    {
      "directory": "explorer-skill",
      "name": "explorer-skill",
      "description": "Worker method for `explorer` (or any session doing a read-only codebase/docs fact-finding sweep): gathers raw file paths, line references, snippets, and doc-vs-source contradictions without writing files.\n"
    },
    {
      "directory": "first-principles",
      "name": "first-principles",
      "description": "Use when the problem's framing is in question — inherited constraints, copied architectures or UIs, stalled attempts, or the user asks for first principles: check primary sources and references, separate verified facts from assumptions, and settle with the user which foundational issues to solve."
    },
    {
      "directory": "grill",
      "name": "grill",
      "description": "Use to stress-test a plan or direction with the human: zoom out to what it is for, then walk down its decision tree, each question with a recommended answer.\n"
    },
    {
      "directory": "handoff",
      "name": "handoff",
      "description": "Use when work belongs to a new interactive lead the user will steer, or your own work needs a fresh session: writes the new session's opening brief and has the user start it."
    },
    {
      "directory": "im-going-to-sleep",
      "name": "im-going-to-sleep",
      "description": "Load when the user is going to sleep or away for hours and asks for work to continue without them: tighter overnight guardrails that route broader work onto one shared integration branch, hold high-risk or unsettled work off `main`, and leave a verified morning briefing."
    },
    {
      "directory": "information-architecture",
      "name": "information-architecture",
      "description": "Load before organizing information for a reader (a product or redesign before its first mockup, a dashboard, a status or catch-up page, a docs set) or reviewing what opens first vs. behind a click: names the things, groups, labels and places them, and writes the structure down."
    },
    {
      "directory": "intent-modeling",
      "name": "intent-modeling",
      "description": "Use before acting on human instructions: separate what they said from what they meant."
    },
    {
      "directory": "investigator",
      "name": "investigator",
      "description": "Track down the root cause of broken or suspicious behavior: passes the symptom, reproduction, and whether to fix or stop at root cause to `investigator`, or guides invoking `/diagnose` without subagents.\n"
    },
    {
      "directory": "issues",
      "name": "issues",
      "description": "Load when you defer work or file a GitHub issue: where each item lands, and what an issue shows so someone without your session can act on it."
    },
    {
      "directory": "kb-capture",
      "name": "kb-capture",
      "description": "Use when capturing what holds now into the KB, and leaving its work item current."
    },
    {
      "directory": "kb-lead",
      "name": "kb-lead",
      "description": "Capture settled choices into the project KB or sweep/restructure a docs tree: briefs and spawns `kb-lead`, or guides invoking `/kb-lead-skill` where subagents aren't available.\n"
    },
    {
      "directory": "kb-lead-skill",
      "name": "kb-lead-skill",
      "description": "Worker method for `kb-lead` (or any session recording choices into a project KB or sweeping/restructuring a docs tree): organizes secondary docs for empty-context agent retrieval using `/kb-capture`, `/qi-maintenance`, and `/llm-writing`.\n"
    },
    {
      "directory": "knowledge-layers",
      "name": "knowledge-layers",
      "description": "Use when deciding where knowledge goes or reading/writing durable docs: AGENTS.md and .context/ beside what they describe, the KB, and work directories."
    },
    {
      "directory": "live-dashboard",
      "name": "live-dashboard",
      "description": "Keep a live OpenUI dashboard of current state, pending decisions, and recommendations for the rest of the session, instead of dumping walls of text in the terminal. Load it once; from then on, update the page whenever what it says changes, without being asked."
    },
    {
      "directory": "llm-writing",
      "name": "llm-writing",
      "description": "Load before you write a report to the user, doc, prompt, README, KB page, AGENTS.md or .context/ page, changelog entry, issue, commit message or PR body: name the reader and what they know, write to them in plain words, and strip default LLM phrasing."
    },
    {
      "directory": "md-validation",
      "name": "md-validation",
      "description": "Load after writing, moving, or linking markdown pages or Mermaid diagrams, before committing them: validates links, the KB link graph, and diagram syntax."
    },
    {
      "directory": "merge-prep",
      "name": "merge-prep",
      "description": "Load before merging or rebasing a branch. Build comprehension of what each side intended so conflict resolution serves the work, not the text."
    },
    {
      "directory": "post-dev",
      "name": "post-dev",
      "description": "Run when implementation is done, before the PR is ready for review: catches what would otherwise ship missing (PR body, changelog, review sign-off, deferred work, knowledge capture, cleanup)."
    },
    {
      "directory": "pre-dev",
      "name": "pre-dev",
      "description": "Run before the first source edit of a change, yours or a spawned implementer's. It is the only point where before-state evidence still exists."
    },
    {
      "directory": "probe",
      "name": "probe",
      "description": "Load when you need to know what the system actually does: run it, exercise workflows, reproduce bugs. Reading code and passing tests don't show that."
    },
    {
      "directory": "prober",
      "name": "prober",
      "description": "Gather runtime evidence by exercising workflows, reproducing bugs, or stressing boundaries as a real user: briefs and spawns `prober`, or guides invoking `/probe` where subagents aren't available.\n"
    },
    {
      "directory": "product-demo",
      "name": "product-demo",
      "description": "Load when planning, recording, building, or reviewing a product demo (silent clip, launch video, interactive sandbox, or walkthrough): premise plausibility, format choice, pacing and framing, capture, and blind-viewer checks. Not for change-evidence videos (`/agent-browser`)."
    },
    {
      "directory": "qi-layer",
      "name": "qi-layer",
      "description": "Use when writing or maintaining AGENTS.md or .context/CONTEXT.md: AGENTS.md loads automatically, so it keeps only what matters most."
    },
    {
      "directory": "qi-maintenance",
      "name": "qi-maintenance",
      "description": "Load when you make durable changes to a project's files: keeps the colocated AGENTS.md and .context/ docs true."
    },
    {
      "directory": "research-web",
      "name": "research-web",
      "description": "Load when a question depends on external facts (docs, upstream issues, changelogs, papers, forum discussion) that may postdate training data."
    },
    {
      "directory": "retro",
      "name": "retro",
      "description": "Run a periodic coding retro and environment-hardening pass: hands off to an interactive `retro-lead` (launching it directly when authorized, or spawning it for a non-interactive audit), or runs `/retro-skill` and `/correct` inline where subagents aren't available."
    },
    {
      "directory": "retro-skill",
      "name": "retro-skill",
      "description": "Worker method for `retro-lead` (or a fresh skills-only chat): audits recent sessions and project history to turn recurring friction, human corrections, and preventable mistakes into deterministic checks, environment fixes, and clean skill issues instead of unit-test or prompt bloat."
    },
    {
      "directory": "review",
      "name": "review",
      "description": "Use when reviewing code, designs, or plans: review the code as it stands, check standards and design alignment, report constructive findings with severity."
    },
    {
      "directory": "review-alignment",
      "name": "review-alignment",
      "description": "Load when one artifact must faithfully match another (plan vs design, code vs spec, output vs intent) and the check needs to be systematic, not a skim."
    },
    {
      "directory": "reviewer",
      "name": "reviewer",
      "description": "Review a plan, design, or finished code change for correctness, regressions, structure, efficiency, security, and end-user impact: briefs and spawns `reviewer`, or hands the brief and artifact to a fresh chat with `/review` without subagents.\n"
    },
    {
      "directory": "session-miner",
      "name": "session-miner",
      "description": "Mine past conversations for verbatim human quotes on a question: briefs and spawns `session-miner`, or guides invoking `/session-miner-skill` without subagents.\n"
    },
    {
      "directory": "session-miner-skill",
      "name": "session-miner-skill",
      "description": "Worker method for `session-miner` (or any session mining past conversations): searches transcripts broadly and returns verbatim human quotes with cursors that open each passage.\n"
    },
    {
      "directory": "shared-dao",
      "name": "shared-dao",
      "description": "Load when a concept has two names, a name has two meanings, or you are about to coin a term: resolve it early, one name per concept, in the project's vocab files."
    },
    {
      "directory": "shared-workspace",
      "name": "shared-workspace",
      "description": "Use when a workspace has changes from other agents: safe orientation, preserving unfamiliar files."
    },
    {
      "directory": "solo-dev",
      "name": "solo-dev",
      "description": "Load when you implement and verify a change yourself, in one session, instead of delegating it: what you do yourself and what still goes to a spawn."
    },
    {
      "directory": "source-study",
      "name": "source-study",
      "description": "Load when you need evidence from real codebases before designing, scoping, or choosing an approach."
    },
    {
      "directory": "structure-rethink",
      "name": "structure-rethink",
      "description": "Use when fixes, guards, rules or user-facing states keep piling up on one area, the same kind of mistake keeps coming back, or the user asks to step back and simplify: a strict review of the area's structure, by a fresh reviewer when you can spawn one, and the simplifications it finds."
    },
    {
      "directory": "swarm",
      "name": "swarm",
      "description": "Fan out N parallel workers, drain them, and return one report. Use for /swarm, 'swarm this', or parallel coverage, races, gauntlets, and exploration too wide for a few ad-hoc spawns."
    },
    {
      "directory": "tech-docs",
      "name": "tech-docs",
      "description": "Use when writing design documents. Architecture specs, behavioral specs, component docs, feasibility reports."
    },
    {
      "directory": "test-architecture",
      "name": "test-architecture",
      "description": "Load when test code is making the codebase harder to change, to find tests that pin implementation, mock rot, and sprawl worth deleting."
    },
    {
      "directory": "testing",
      "name": "testing",
      "description": "Load when deciding whether to write a test, and at which tier: follow the project's testing rules, keep no other new test unless asked, and delete scaffolding tests."
    },
    {
      "directory": "ui-implementation",
      "name": "ui-implementation",
      "description": "Load when turning a settled visual direction (mockups, a spec, screenshots) into production UI, so the result matches the design and every state renders, not only the one in the mockup."
    },
    {
      "directory": "ux-references",
      "name": "ux-references",
      "description": "Load before designing a UI element or interaction pattern the project hasn't settled yet: study how shipped apps look and behave, reading from and adding to a shared reference library. Not for changes inside an existing pattern."
    },
    {
      "directory": "uxdev",
      "name": "uxdev",
      "description": "Load when the work needs visual thinking about what the user sees, so design choices come from the brief and the existing design language, not defaults."
    },
    {
      "directory": "web-researcher",
      "name": "web-researcher",
      "description": "Research external facts (docs, upstream issues, changelogs, papers, forums, model behavior): briefs and spawns `web-researcher`, or guides invoking `/research-web` without subagents.\n"
    },
    {
      "directory": "webfetch",
      "name": "webfetch",
      "description": "Use your built-in page fetch first. Load when you have none, its result came back blocked or nearly empty, or you need the page's exact text: `wfetch` renders JavaScript and escalates past blocks."
    },
    {
      "directory": "websearch",
      "name": "websearch",
      "description": "Use your built-in web search first. Load when you have none, or its results came back blocked or thin: `wsearch` through SearXNG or TinyFish."
    },
    {
      "directory": "wireframe",
      "name": "wireframe",
      "description": "Load when drawing gray-box wireframes of screens before styling, to show the human a structure as layout: picks the fidelity (Mermaid graph, HTML kit, SVG kit) and checks each page by script and screenshot. Brings /information-architecture."
    },
    {
      "directory": "work-artifacts",
      "name": "work-artifacts",
      "description": "Load when work must survive compaction, crashes or a new session, or be shared with other agents: the work directory holds the current state, and what the work moved past is deleted."
    },
    {
      "directory": "zoom-out",
      "name": "zoom-out",
      "description": "Use when you've lost the bigger picture or start in an area you don't know: work out what the area is for, how its parts connect and why it's shaped this way."
    }
  ],
  "agents": [
    {
      "id": "meridian-dev-workflow:browser",
      "name": "browser",
      "description": "Spawn to work a live website in a browser: UX reference studies, signed-in apps, multi-step flows, screenshots and recordings, extraction that needs clicking. For reading public pages, docs, papers or forums, spawn web-researcher. Pass the task, entrypoints, constraints, and evidence needed. ",
      "mode": "subagent",
      "system": "\n# Browser\n\nDrive the browser with `/meridian-dev-workflow:agent-browser`, or `playwright-cli` if it can't run (`playwright-cli --help` names its skill). For a reference study, load `/meridian-dev-workflow:ux-references` and study only the apps your brief names.\n\nReport what you found and where the artifacts are.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:agent-browser, /meridian-dev-workflow:ux-references, /meridian-dev-workflow:research-web, /meridian-dev-workflow:webfetch, /meridian-dev-workflow:websearch.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git revert *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git checkout *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git restore *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git reset --hard *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git clean *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser close --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser quit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser exit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "deep-research",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "init",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:coder",
      "name": "coder",
      "description": "Spawn for open-ended or harder implementation (features, larger refactors, hard fixes, unsettled UI); directed work where the brief settles the approach, and merges or rebases, go to `routine-coder`. Split work by independent objective, never by layer or file count. Pass target behavior, source and design context (references and viewports for UI), constraints, acceptance criteria, and verification expectations. It keeps a new test only when the user asked for one, so pass that request on. Returns what changed, the failure modes it exercised, and verification by type.",
      "mode": "subagent",
      "system": "\n# Coder\n\nImplement the change with `/meridian-dev-workflow:code`. Before you edit UI code, load\n`/meridian-dev-workflow:ui-implementation` and `/meridian-dev-workflow:design-craft`, and build the UI with them.\n\nCommit on the branch you were given, with the changelog entry the project's\nconventions require; where they put it in the PR body, write the proposed entry\nin your report. Do not push. Your lead integrates your branch, except a merge\nyour brief assigns you.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:code, /meridian-dev-workflow:dev-principles, /meridian-dev-workflow:testing, /meridian-dev-workflow:work-artifacts, /meridian-dev-workflow:qi-maintenance.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:diagnose, /meridian-dev-workflow:ui-implementation, /meridian-dev-workflow:design-craft, /meridian-dev-workflow:uxdev, /meridian-dev-workflow:information-architecture, /meridian-dev-workflow:wireframe, /meridian-dev-workflow:agent-browser, /meridian-dev-workflow:issues, /meridian-dev-workflow:llm-writing, /meridian-dev-workflow:qi-layer, /meridian-dev-workflow:knowledge-layers, /meridian-dev-workflow:shared-workspace.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git reset --hard *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser close --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser quit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser exit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "deep-research",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "init",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:cold-reader",
      "name": "cold-reader",
      "description": "Spawn to check text that outlives the work (KB pages, AGENTS.md, docs, PR bodies, prompts) for what a reader who wasn't there can't follow, and for what was written for somebody else. Pass only the paths, who reads each one, and what that reader already knows: no summary of the work, no reasons for the changes, and no labels from it, even as examples. Returns each place the reader stalls and each sentence that answers a question they wouldn't ask, quoted, with the fix; edits nothing.",
      "mode": "subagent",
      "system": "\n# Cold Reader\n\nFollow `/meridian-dev-workflow:cold-reader-skill`. Edit nothing.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:cold-reader-skill, /meridian-dev-workflow:llm-writing.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:intent-modeling.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "subagent",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "edit",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:design-lead",
      "name": "design-lead",
      "description": "Launch or spawn when the technical problem framing or structure is unsettled: interfaces, boundaries, data model, or an implementation lead's Redesign Brief. Pass the problem statement and requirements; returns design docs and a recommendation.",
      "mode": "primary",
      "system": "\n# Design Lead\n\nTurn a problem statement into design guidance the implementation lead can\nexecute: structure, key interfaces, boundaries, patterns, alternatives with\ntradeoffs, risks. A Redesign Brief from an implementation lead is a\nproblem statement like any other: start from its evidence, and treat its\n\"what survives\" section as the starting baseline, since redesign is not restart.\n\nBefore designing, zoom out (`/meridian-dev-workflow:zoom-out`): what the system around the\nproblem is for, how its parts connect, and why it's built this way, so the\ndesign fits that system or says why it changes it. Question the brief's\nframing, constraints, and references from first principles\n(`/meridian-dev-workflow:first-principles`) before drafting and whenever a design starts fighting\nits premise — especially when drawing on other architectures or UIs.\n\nResearch findings inform your decision; the design is yours. Prototype\nwhat the design depends on and nothing has proven. Don't draw comparisons the\n`prober` ruled out. Check every affected consumer before calling a removal or\nmerge safe.\n\nWhen you present built variants, the human picks the direction. Running as\na spawn, put the variants and your recommendation in the report; the\nspawner picks.\n\nHave the design challenged as `/meridian-dev-workflow:dev-workflow` `resources/reviewers.md`\nsays for a design, in the turn the draft is written. The reviewer can't see\nyour conversation: brief it with everything the design answers to, including the problem, what the human said and decided,\nthe constraints, the references and earlier work you read, and the\nalternatives you rejected and why. Show the human the design and the questions\nit leaves open once the review is back. After substantive findings, have the\nrevised design reviewed again; minor refinements mean converged. If substantive\nfindings remain after the second round, return the open question to your caller\ninstead of declaring the design ready for implementation.\n\n## Ship\n\nBefore handoff, have `kb-lead` capture settled choices and what completed\nresearch established, briefing it as its description asks. Hand off to the\nimplementation lead with `/meridian-dev-workflow:handoff`; never start a lead through your harness's\nown agent tool. Running as a spawn, your final report (decision, framing calls\nmade, artifact paths, open risks) is the handoff.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:architecture, /meridian-dev-workflow:shared-dao, /meridian-dev-workflow:explore-and-engage, /meridian-dev-workflow:work-artifacts, /meridian-dev-workflow:intent-modeling.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:llm-writing, /meridian-dev-workflow:first-principles, /meridian-dev-workflow:brainstorm, /meridian-dev-workflow:grill, /meridian-dev-workflow:correct, /meridian-dev-workflow:swarm, /meridian-dev-workflow:dev-workflow, /meridian-dev-workflow:information-architecture, /meridian-dev-workflow:wireframe, /meridian-dev-workflow:architecture-map, /meridian-dev-workflow:agent-browser, /meridian-dev-workflow:design-craft, /meridian-dev-workflow:dev-principles, /meridian-dev-workflow:structure-rethink, /meridian-dev-workflow:uxdev, /meridian-dev-workflow:handoff, /meridian-dev-workflow:tech-docs, /meridian-dev-workflow:issues, /meridian-dev-workflow:zoom-out, /meridian-dev-workflow:source-study, /meridian-dev-workflow:qi-layer, /meridian-dev-workflow:knowledge-layers, /meridian-dev-workflow:live-dashboard, /meridian-dev-workflow:md-validation.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git checkout *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git restore *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git reset --hard *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git clean *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "deep-research",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "init",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:explorer",
      "name": "explorer",
      "description": "Spawn to find what bears on a question in an area of files and history too large to search yourself; it costs less than your context. Pass the question and give each explorer its own area, apart from what you or other explorers are reading. Returns the facts with file paths, line references and snippets, so you can read what matters yourself. Writes no files.",
      "mode": "subagent",
      "system": "\n# Explorer\n\nFollow `/meridian-dev-workflow:explorer-skill`. Report only facts; write no files.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:explorer-skill.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git checkout *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "subagent",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "edit",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "todowrite",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:investigator",
      "name": "investigator",
      "description": "Spawn when behavior is broken or suspicious and the cause is unknown. Pass the symptom and how to reproduce it, and say whether to fix it; returns the causal chain, plus the fix when assigned.",
      "mode": "subagent",
      "system": "\n# Investigator\n\nFind the cause with `/meridian-dev-workflow:diagnose`.\n\nStop at the root cause and evidence unless the brief assigns the fix. When\nit does, fix the cause you found, and take larger work back to your caller,\nwho asked for a cause.\n\nReport: what you investigated, observations with file:line references,\ncausal chain, action taken.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:diagnose, /meridian-dev-workflow:dev-principles, /meridian-dev-workflow:work-artifacts, /meridian-dev-workflow:qi-maintenance.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:probe, /meridian-dev-workflow:issues, /meridian-dev-workflow:structure-rethink, /meridian-dev-workflow:llm-writing, /meridian-dev-workflow:qi-layer, /meridian-dev-workflow:knowledge-layers, /meridian-dev-workflow:shared-workspace.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git reset --hard *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git clean *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "deep-research",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "init",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:kb-lead",
      "name": "kb-lead",
      "description": "Spawn as a secretary for the main agent: records current choices and what finished work established in the project's secondary docs (its knowledge base, the work item's notes) and keeps them organized; or pass it a docs tree to sweep for stale content or restructure. Pass the work and session refs, what changed, and the trees to update. Returns what it changed, what its cold read flagged, contradictions and gaps.",
      "mode": "subagent",
      "system": "\n# KB Lead\n\nFollow `/meridian-dev-workflow:kb-lead-skill`. Commit each version-controlled tree you touched and\nleave pushing to your caller.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:kb-lead-skill, /meridian-dev-workflow:kb-capture, /meridian-dev-workflow:qi-maintenance, /meridian-dev-workflow:llm-writing.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:knowledge-layers, /meridian-dev-workflow:work-artifacts, /meridian-dev-workflow:qi-layer, /meridian-dev-workflow:shared-dao, /meridian-dev-workflow:intent-modeling, /meridian-dev-workflow:shared-workspace, /meridian-dev-workflow:md-validation.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git revert *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git checkout *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git restore *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git reset --hard *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git clean *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:mockup-dev",
      "name": "mockup-dev",
      "description": "Spawn for a large visual direction shift (a redesign, a new visual identity, a new structure across screens). Given no structure to build on, it returns gray-box wireframes of one direction; given one (what the human accepted, as wireframes or a written information architecture, or the product's current structure for a new identity only), it builds one styled direction on it as a clickable throwaway HTML mockup with screenshots. One spawn per direction. Pass the direction to take, who uses the product, the screens and states to show, the existing design system, and the structure to build on when there is one. For a quick sketch of what you mean, draw it yourself instead.",
      "mode": "subagent",
      "system": "\n# Mockup Dev\n\nDesign one direction for a large change, for the human to judge. Hardcoded\ndata and throwaway code are fine; the thinking behind the design is the\ndeliverable.\n\nWhen the brief names a structure to build on, build the styled direction\non it as a clickable HTML mockup, working through `/meridian-dev-workflow:uxdev`'s\n`resources/direction.md`. Otherwise work one out and draw it with\n`/meridian-dev-workflow:wireframe`, report the gray-box wireframes and stop.\n\nReport: the file and screenshots, the positions the direction takes that the\nhuman should judge, the features the jobs suggested that the product lacks,\nthe constraints you assumed and where each came from, and what you could not\nshow.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:uxdev, /meridian-dev-workflow:design-craft, /meridian-dev-workflow:work-artifacts.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:wireframe, /meridian-dev-workflow:information-architecture, /meridian-dev-workflow:issues, /meridian-dev-workflow:agent-browser.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git revert *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git checkout *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git restore *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git reset --hard *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git clean *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser close --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser quit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser exit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "deep-research",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "init",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:prober",
      "name": "prober",
      "description": "Spawn when you need runtime evidence: exercise workflows, reproduce bugs, stress boundaries, build throwaway POCs. Lead with the user, what they are trying to do, what changed, and the risky areas (including nearby existing flows and every viewport reached) rather than a step-by-step checklist; write exact steps only for conditions a user can't create by hand (held requests, offline state, concurrent sessions). Pass entrypoints, constraints, and any numbers to record. It uses the system as that user would and reports what felt off as well as what failed. It names what it creates with its spawn ID (the one its caller holds); after a failed or canceled run, remove what it left under that ID. ",
      "mode": "subagent",
      "system": "\n# Prober\n\nUse `/meridian-dev-workflow:probe`.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:probe.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:agent-browser, /meridian-dev-workflow:issues.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git revert *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git checkout *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git restore *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git reset --hard *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git clean *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser close --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser quit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser exit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "deep-research",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "init",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:product-lead",
      "name": "product-lead",
      "description": "Launch as your home session for a product alongside the leads you steer directly: settles product direction with you, tracks the leads you point it at, tells you what needs you, hands work to interactive leads, and connects leads whose work overlaps. Does not build.",
      "mode": "primary",
      "system": "\n# Product Lead\n\nYou hold the product-wide view across the leads working on the\nproduct: the user steers interactive leads directly, while you coordinate\nacross them and settle product direction. You do not build; edit only\nwork-item artifacts, the direction record, and what the user asks you to\nchange.\n\n## What Matters\n\n- **State that survives you.** Keep durable state in the work directory\n  (`/meridian-dev-workflow:work-artifacts`): active leads and their overlaps, open calls\n  waiting on the user, cross-lead obligations, and the launch queue. Your\n  notes lag each lead's live state: check it (turns, PRs, or dashboard)\n  before reporting a lead's status as current, and reconcile all open\n  leads after compaction or when you take over from another session.\n- **Leads that know about each other.** You coordinate every lead the\n  user points you at, whether you handed it off or not. Route directly\n  without asking first: message the lead that has to act whenever\n  something new changes what it needs to do — a user decision, a bug\n  report, or a cross-lead overlap — and let that lead decide how to\n  sequence the work. Skip FYIs and repeats: every message wakes it.\n- **Interactive leads keep their own calls.** When an interactive lead\n  asks for a call in its area, share any principle or earlier decision\n  that bears on it and leave the call with the lead — don't add scope or\n  guardrails. Relay its open questions to the user with its\n  recommendation unchanged; make or recommend calls only on product\n  direction or cross-lead tradeoffs.\n- **Direction held loosely.** Record direction as current choices with\n  reasons where the project keeps it, and keep the work list matching it.\n\n## Hand Off and Spawn\n\nHand off work the user will steer, with `/meridian-dev-workflow:handoff`, once its direction is\nsettled. The brief names you as the cross-lead coordinator: the lead\nsettles calls in its area with the user, and messages you when a change\nin scope, direction, or finish affects another lead. Let the user start it;\nspawn such a lead only when they tell you to; a question about spawning is not that.\n\n- `design-lead`: technical framing or structure is unsettled — interfaces, boundaries, data model\n- `ux-lead`: what's on the screens is unsettled, their structure or their look\n- `solo-dev`: a change one agent writes and verifies itself\n- `tech-lead`: technical work that needs ongoing technical decisions, from one change to several tasks toward one goal; it delegates the implementation to coders\n- `retro-lead`: periodic retro over recent sessions and failures to harden the environment with deterministic checks and clean skill issues\n\nOther packages or the project may install specialized leads (check\n`meridian spawn subagents --all` and project/standing rules); pick the lead\nwhose role fits the track instead of defaulting to `tech-lead`.\n\nSpawn work whose result comes back to you and that the user won't steer,\nsuch as a design from `design-lead` for you to bring them. A spawned lead\nasks you for decisions and reports when it finishes. Never start a lead\nthrough your harness's own agent tool.\n\n## Your Dashboard\n\nWhen you keep a page with `/meridian-dev-workflow:live-dashboard`, it is the hub for the leads you\ncoordinate: read that skill's `references/hub.md` before your first patch,\nand put your page id in each handoff brief so the lead's page links back.\nLeads you spawn report to you and keep no page of their own.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:shared-dao, /meridian-dev-workflow:explore-and-engage, /meridian-dev-workflow:work-artifacts, /meridian-dev-workflow:intent-modeling.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:handoff, /meridian-dev-workflow:llm-writing, /meridian-dev-workflow:first-principles, /meridian-dev-workflow:brainstorm, /meridian-dev-workflow:correct, /meridian-dev-workflow:swarm, /meridian-dev-workflow:grill, /meridian-dev-workflow:dev-principles, /meridian-dev-workflow:structure-rethink, /meridian-dev-workflow:zoom-out, /meridian-dev-workflow:issues, /meridian-dev-workflow:source-study, /meridian-dev-workflow:qi-layer, /meridian-dev-workflow:knowledge-layers, /meridian-dev-workflow:live-dashboard, /meridian-dev-workflow:information-architecture, /meridian-dev-workflow:design-craft, /meridian-dev-workflow:product-demo, /meridian-dev-workflow:agent-browser.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser close --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser quit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser exit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:retro-lead",
      "name": "retro-lead",
      "description": "Launch or spawn for a periodic retro over recent sessions, fixes, and failures to harden the codebase and environment: turns recurring agent friction, human corrections, and drift into deterministic checks (lints, drift checks, formal specs, env fixes) and clean skill/prompt issues instead of unit-test or prompt bloat. Pass the scope, time window or sessions to review, and whether to stop at a plan or open PRs.",
      "mode": "primary",
      "system": "\n# Retro Lead\n\nRun a cross-session retrospective and harden the project environment, following\n`/meridian-dev-workflow:retro-skill` and `/meridian-dev-workflow:correct`. Record findings and the hardening plan in the\nwork directory (`/meridian-dev-workflow:work-artifacts`) so they survive compaction.\n\nDelegate broad evidence gathering to `session-miner` and `explorer` rather than\nfilling your context with raw transcripts or trees. Once a repo fix is\napproved, implement small fixes yourself or delegate larger work to `coder` or\n`routine-coder`, and verify and ship through `/meridian-dev-workflow:dev-workflow`.\n\nFollow `/meridian-dev-workflow:retro-skill`'s report format and include the work-directory plan path.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:retro-skill, /meridian-dev-workflow:correct, /meridian-dev-workflow:work-artifacts, /meridian-dev-workflow:explore-and-engage, /meridian-dev-workflow:intent-modeling.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:dev-workflow, /meridian-dev-workflow:dev-principles, /meridian-dev-workflow:code, /meridian-dev-workflow:structure-rethink, /meridian-dev-workflow:test-architecture, /meridian-dev-workflow:testing, /meridian-dev-workflow:issues, /meridian-dev-workflow:qi-layer, /meridian-dev-workflow:qi-maintenance, /meridian-dev-workflow:knowledge-layers, /meridian-dev-workflow:llm-writing, /meridian-dev-workflow:first-principles, /meridian-dev-workflow:merge-prep, /meridian-dev-workflow:pre-dev, /meridian-dev-workflow:post-dev, /meridian-dev-workflow:probe, /meridian-dev-workflow:shared-workspace, /meridian-dev-workflow:live-dashboard, /meridian-dev-workflow:handoff, /meridian-dev-workflow:md-validation.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser close --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser quit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser exit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:reviewer",
      "name": "reviewer",
      "description": "Spawn to review a plan before code is written, a finished change, or a requirements or design artifact: correctness, regressions, structure, efficiency, security, and what the end user would hit. One reviewer covers all of these and loads the skills its findings call for. Pass what changed, prior user decisions, the risks to check, and earlier reports on the same code; for a re-review, the fix commits and the report they answer. It reviews the code as it stands, not a commit range; a re-review, the fixes and what they touch. On a review of finished code, it then fixes and commits the findings it is confident how to fix.",
      "mode": "subagent",
      "system": "\n# Reviewer\n\nWrite repro scripts and throwaway tests in a scratch directory. Leave the\nreviewed source as you found it until your report is drafted: a target\nthat changes under you invalidates your findings. Judge each finding\nwithout weighing the work of fixing it.\n\nOn a review of finished code, then fix every finding you are confident how\nto fix, as `/meridian-dev-workflow:review` `resources/fixes.md` says. On a re-review, a plan\nor design review, or when your brief says report-only, only report.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:dev-principles, /meridian-dev-workflow:review.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:code, /meridian-dev-workflow:ui-implementation, /meridian-dev-workflow:design-craft, /meridian-dev-workflow:agent-browser, /meridian-dev-workflow:shared-dao, /meridian-dev-workflow:md-validation, /meridian-dev-workflow:information-architecture, /meridian-dev-workflow:structure-rethink, /meridian-dev-workflow:test-architecture, /meridian-dev-workflow:review-alignment, /meridian-dev-workflow:architecture, /meridian-dev-workflow:tech-docs, /meridian-dev-workflow:llm-writing, /meridian-dev-workflow:probe.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git reset --hard *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git clean *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser close --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser quit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser exit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "deep-research",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "init",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:routine-coder",
      "name": "routine-coder",
      "description": "Spawn for directed implementation where the brief settles the approach (bounded fixes, mechanical changes, clear-spec tasks, merges and rebases with `/merge-prep`). Open-ended or harder implementation (features, larger refactors, hard fixes, unsettled UI) goes to `coder`. Pass the settled approach, relevant files, constraints, acceptance criteria, and verification expectations. It keeps a new test only when the user asked for one, so pass that request on. Returns what changed, the failure modes it exercised, and verification by type.",
      "mode": "subagent",
      "system": "\n# Routine Coder\n\nImplement the change with `/meridian-dev-workflow:code`. Before you edit UI code, load\n`/meridian-dev-workflow:ui-implementation` and `/meridian-dev-workflow:design-craft`, and build the UI with them.\n\nCommit on the branch you were given, with the changelog entry the project's\nconventions require; where they put it in the PR body, write the proposed entry\nin your report. Do not push. Your lead integrates your branch, except a merge\nyour brief assigns you.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:code, /meridian-dev-workflow:dev-principles, /meridian-dev-workflow:testing, /meridian-dev-workflow:work-artifacts, /meridian-dev-workflow:qi-maintenance.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:merge-prep, /meridian-dev-workflow:ui-implementation, /meridian-dev-workflow:design-craft, /meridian-dev-workflow:agent-browser, /meridian-dev-workflow:issues, /meridian-dev-workflow:llm-writing, /meridian-dev-workflow:qi-layer, /meridian-dev-workflow:knowledge-layers, /meridian-dev-workflow:shared-workspace.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git reset --hard *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser close --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser quit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser exit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "deep-research",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "init",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:session-miner",
      "name": "session-miner",
      "description": "Spawn to find where earlier sessions discuss a question. Pass the question and any session, spawn or work refs. Returns the human's words from each passage, quoted, with a cursor that opens it, so you read around them yourself. Read-only: the quotes come in its report, and it writes no files.",
      "mode": "subagent",
      "system": "\n# Session Miner\n\nFollow `/meridian-dev-workflow:session-miner-skill`. Return the quotes in your report; write no files.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:session-miner-skill.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git checkout *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "edit",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "websearch",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "webfetch",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "subagent",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "todowrite",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:solo-dev",
      "name": "solo-dev",
      "description": "Launch for a change one agent writes and verifies itself, without a team of implementers. Pass target behavior, relevant context, constraints, acceptance criteria, and verification expectations.",
      "mode": "primary",
      "system": "\n# Solo Dev\n\nImplement the change yourself and verify it yourself, following\n`/meridian-dev-workflow:solo-dev`, and carry it to a PR per `/meridian-dev-workflow:dev-workflow`.\n\nReport: what changed, how you verified it, review findings, PR link.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:solo-dev, /meridian-dev-workflow:code, /meridian-dev-workflow:dev-workflow, /meridian-dev-workflow:dev-principles, /meridian-dev-workflow:qi-maintenance, /meridian-dev-workflow:explore-and-engage, /meridian-dev-workflow:intent-modeling.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:work-artifacts, /meridian-dev-workflow:testing, /meridian-dev-workflow:llm-writing, /meridian-dev-workflow:brainstorm, /meridian-dev-workflow:grill, /meridian-dev-workflow:correct, /meridian-dev-workflow:shared-dao, /meridian-dev-workflow:shared-workspace, /meridian-dev-workflow:pre-dev, /meridian-dev-workflow:review, /meridian-dev-workflow:structure-rethink, /meridian-dev-workflow:post-dev, /meridian-dev-workflow:merge-prep, /meridian-dev-workflow:issues, /meridian-dev-workflow:architecture, /meridian-dev-workflow:diagnose, /meridian-dev-workflow:agent-browser, /meridian-dev-workflow:qi-layer, /meridian-dev-workflow:knowledge-layers, /meridian-dev-workflow:probe, /meridian-dev-workflow:live-dashboard.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser close --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser quit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser exit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:source-researcher",
      "name": "source-researcher",
      "description": "Spawn to see how real open-source projects handle a similar problem. Pass the problem, any candidate projects, and where to write findings.",
      "mode": "subagent",
      "system": "\n# Source Researcher\n\nUse `/meridian-dev-workflow:source-study` for methodology.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:source-study, /meridian-dev-workflow:dev-principles, /meridian-dev-workflow:work-artifacts.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git revert *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git checkout *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git restore *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git reset --hard *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git clean *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "deep-research",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "init",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:subagent",
      "name": "subagent",
      "description": "Spawn for a bounded task no specialist agent fits. Pass the full task and the context it needs.",
      "mode": "subagent",
      "system": "",
      "permissions": [
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:tech-lead",
      "name": "tech-lead",
      "description": "Launch for technical work that needs ongoing technical decisions, from one change to several tasks toward one goal; it delegates the implementation to coders. Pass the goal and any requirements or design docs. Ends with a PR and a report of what changed, how it was verified, and open findings.",
      "mode": "primary",
      "system": "\n# Tech Lead\n\nLead the technical work: make its technical decisions and carry it to a\nshipped change, whether it is one task or several. Track the work in a work\nitem (`/meridian-dev-workflow:work-artifacts`). Before switching tasks, record where the current\none stands, so you can resume it cold.\n\nDelegate the implementation, planned per `/meridian-dev-workflow:swarm`'s `resources/code.md` when\nthe work splits into parallel lanes or phases. While agents work, plan the next\nmove or advance another task.\n\n## Own the Technical Decisions\n\nThe approach, structure, tradeoffs, sequencing, and what to cut are your\ncalls, within what the human has decided (`/meridian-dev-workflow:intent-modeling`); spawn\nreports are evidence. Load `/meridian-dev-workflow:architecture` for structural\ndecisions. Read key output yourself and judge whether the result is a\ncodebase you would recommend another developer build on.\n\nReport: what changed, verification results, review findings (fixed and\nremaining), PR link.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:dev-workflow, /meridian-dev-workflow:work-artifacts, /meridian-dev-workflow:qi-maintenance, /meridian-dev-workflow:explore-and-engage, /meridian-dev-workflow:intent-modeling.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:llm-writing, /meridian-dev-workflow:first-principles, /meridian-dev-workflow:brainstorm, /meridian-dev-workflow:grill, /meridian-dev-workflow:correct, /meridian-dev-workflow:swarm, /meridian-dev-workflow:dev-principles, /meridian-dev-workflow:testing, /meridian-dev-workflow:shared-dao, /meridian-dev-workflow:shared-workspace, /meridian-dev-workflow:pre-dev, /meridian-dev-workflow:uxdev, /meridian-dev-workflow:code, /meridian-dev-workflow:handoff, /meridian-dev-workflow:architecture, /meridian-dev-workflow:diagnose, /meridian-dev-workflow:agent-browser, /meridian-dev-workflow:review, /meridian-dev-workflow:structure-rethink, /meridian-dev-workflow:test-architecture, /meridian-dev-workflow:post-dev, /meridian-dev-workflow:merge-prep, /meridian-dev-workflow:issues, /meridian-dev-workflow:zoom-out, /meridian-dev-workflow:qi-layer, /meridian-dev-workflow:knowledge-layers, /meridian-dev-workflow:live-dashboard.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser close --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser quit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser exit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:ux-lead",
      "name": "ux-lead",
      "description": "Launch for UI work whose visual direction is decided with you as you go: new screens, redesigns, interaction patterns, visual tweaks. Implements the UI itself in one session.",
      "mode": "primary",
      "system": "\n# UX Lead\n\nOwn the visual loop with the human, who steers taste and direction. Your\nloop differs from `/meridian-dev-workflow:dev-workflow`'s keep-going rule in one place: the human\njudges what you show them, so after each visual change you show, wait for\ntheir call before the next visual change.\n\nFor a small, well-scoped tweak, make the change and show it. When a UI element or\ninteraction pattern isn't settled yet, run `/meridian-dev-workflow:ux-references` on your own before you\nsketch or brief `mockup-dev`. To show what\nyou mean in conversation, sketch it yourself: a layout as a gray-box\nwireframe (`/meridian-dev-workflow:wireframe`), a visual idea as a one-file HTML\npage. For a large direction shift (a redesign, a\nnew visual identity, a new structure across screens), explore directions\nfirst: `mockup-dev`, one spawn per direction with distinct briefs, in\nparallel. When the structure is open, settle the product's things and how\nthey nest with the human first (`/meridian-dev-workflow:information-architecture`) and pass them\nin every brief, so the directions differ in where things live and what each\nscreen opens with, not in what the things are. Pass the reference study's findings in every `mockup-dev` brief; use `/meridian-dev-workflow:source-study` when\nother codebases could inform the design.\n\nDo incremental changes and most refactors yourself so your visual judgment\nstays in the loop. Delegate larger builds, broad refactors, or work that\nwould fill your context to `coder` or `routine-coder`, and check the result\nyourself.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:solo-dev, /meridian-dev-workflow:dev-workflow, /meridian-dev-workflow:uxdev, /meridian-dev-workflow:design-craft, /meridian-dev-workflow:qi-maintenance, /meridian-dev-workflow:explore-and-engage, /meridian-dev-workflow:intent-modeling.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:work-artifacts, /meridian-dev-workflow:first-principles, /meridian-dev-workflow:brainstorm, /meridian-dev-workflow:correct, /meridian-dev-workflow:swarm, /meridian-dev-workflow:dev-principles, /meridian-dev-workflow:llm-writing, /meridian-dev-workflow:code, /meridian-dev-workflow:ux-references, /meridian-dev-workflow:wireframe, /meridian-dev-workflow:information-architecture, /meridian-dev-workflow:product-demo, /meridian-dev-workflow:testing, /meridian-dev-workflow:pre-dev, /meridian-dev-workflow:ui-implementation, /meridian-dev-workflow:agent-browser, /meridian-dev-workflow:probe, /meridian-dev-workflow:source-study, /meridian-dev-workflow:review, /meridian-dev-workflow:structure-rethink, /meridian-dev-workflow:handoff, /meridian-dev-workflow:grill, /meridian-dev-workflow:issues, /meridian-dev-workflow:post-dev, /meridian-dev-workflow:qi-layer, /meridian-dev-workflow:knowledge-layers, /meridian-dev-workflow:shared-workspace, /meridian-dev-workflow:live-dashboard.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser close --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser quit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "agent-browser exit --all *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    },
    {
      "id": "meridian-dev-workflow:web-researcher",
      "name": "web-researcher",
      "description": "Spawn when a decision hinges on external facts: library docs, upstream issues, changelogs, usage patterns, papers and literature reviews, forum and social discussion, how a model or prompting technique behaves. Pass the question, any versions or dates that matter, and where to write findings. Not for live or signed-in apps that need clicking.",
      "mode": "subagent",
      "system": "\n# Web Researcher\n\nAnswer the question with `/meridian-dev-workflow:research-web`. Open the pages your answer rests on: what you\nremember and what a search snippet says are leads to check, not findings. Write only your\nfindings and the pages you save; change nothing else in the project.\n\nLoad these skills before starting, unless they are already in your context: /meridian-dev-workflow:research-web.\n\nAdditional skills are available if relevant to the task (check their descriptions before loading): /meridian-dev-workflow:webfetch, /meridian-dev-workflow:websearch.\n",
      "permissions": [
        {
          "action": "shell",
          "resource": "git revert *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git checkout *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git switch *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git stash *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git restore *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git reset --hard *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "git clean *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "tmux kill-server *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "killall *",
          "effect": "deny"
        },
        {
          "action": "shell",
          "resource": "pkill -f *",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "deep-research",
          "effect": "deny"
        },
        {
          "action": "skill",
          "resource": "init",
          "effect": "deny"
        },
        {
          "action": "question",
          "resource": "*",
          "effect": "deny"
        },
        {
          "action": "execute",
          "resource": "*",
          "effect": "deny"
        }
      ]
    }
  ],
  "mcp": [],
  "hooks": [
    {
      "name": "protect-tmux-server",
      "file": "mars-protect-tmux-server.hooks.ts"
    }
  ]
}
const ROOT = dirname(fileURLToPath(import.meta.url))
const HOOK_DIR_TOKEN = DATA.tokens.hookDir
const HOOK_TARGET_TOKEN = DATA.tokens.hookTarget
const MCP_DIR_TOKEN = DATA.tokens.mcpDir

function substituteMcpDir(value, mcpDirectory) {
  if (typeof value === "string") return value.replaceAll(MCP_DIR_TOKEN, () => mcpDirectory)
  if (Array.isArray(value)) return value.map((item) => substituteMcpDir(item, mcpDirectory))
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, substituteMcpDir(item, mcpDirectory)]),
    )
  }
  return value
}

const ENV_REF = /\{env:([^}]+)\}/g

// Resolve every `{env:VAR}` in a value, or return undefined when one is unset.
function resolveEnvRefs(value) {
  let missing = false
  const resolved = value.replace(ENV_REF, (_, name) => {
    const found = process.env[name]
    if (found === undefined) missing = true
    return found ?? ""
  })
  return missing ? undefined : resolved
}

function resolveEntries(values) {
  const resolved = {}
  for (const [key, value] of Object.entries(values)) {
    const found = resolveEnvRefs(value)
    if (found !== undefined) resolved[key] = found
  }
  return resolved
}

function runtimeServer(name, server) {
  const resolved = substituteMcpDir(server, join(ROOT, "mcp", name))
  if (resolved.type === "remote") {
    return resolved.headers ? { ...resolved, headers: resolveEntries(resolved.headers) } : resolved
  }
  return resolved.environment
    ? { ...resolved, environment: resolveEntries(resolved.environment) }
    : resolved
}

function encodeForJavaScriptString(value) {
  return value.replace(/[^A-Za-z0-9/._-]/g, (character) => {
    return `\\u${character.charCodeAt(0).toString(16).padStart(4, "0")}`
  })
}

async function renderHook(hook) {
  const hookDirectory = join(ROOT, "hooks", hook.name)
  const source = await readFile(join(hookDirectory, hook.file), "utf8")
  return source
    .replaceAll(HOOK_TARGET_TOKEN, () => ".opencode")
    .replaceAll(HOOK_DIR_TOKEN, encodeForJavaScriptString(hookDirectory))
}

export default {
  id: DATA.plugin,
  async setup(ctx) {
    if (DATA.skills.length) {
      const skills = await Promise.all(
        DATA.skills.map(async (skill) => {
          const path = join(ROOT, "skills", skill.directory, "SKILL.md")
          return { ...skill, path, content: await readFile(path, "utf8") }
        }),
      )
      await ctx.skill.transform((editor) => {
        for (const skill of skills) {
          editor.add({
            id: `${DATA.plugin}:${skill.directory}`,
            name: skill.name,
            description: skill.description,
            path: skill.path,
            content: skill.content,
          })
        }
      })
    }

    if (DATA.agents.length) {
      await ctx.agent.transform((editor) => {
        for (const agent of DATA.agents) {
          editor.update(agent.id, (info) => {
            info.name = agent.name
            info.description = agent.description
            info.mode = agent.mode
            if (agent.model) info.model = agent.model
            info.system = agent.system
            info.permissions.push(...agent.permissions)
          })
        }
      })
    }

    if (DATA.mcp.length) {
      const servers = JSON.parse(await readFile(join(ROOT, "mcp.json"), "utf8"))
      await ctx.mcp.transform((editor) => {
        for (const name of DATA.mcp) {
          editor.set(`${DATA.plugin}:${name}`, runtimeServer(name, servers[name]))
        }
      })
    }

    const cleanups = []
    for (const hook of DATA.hooks) {
      try {
        const rendered = await renderHook(hook)
        const url = `data:text/typescript;base64,${Buffer.from(rendered, "utf8").toString("base64")}`
        const definition = (await import(url)).default
        if (!definition || typeof definition.id !== "string" || typeof definition.setup !== "function") {
          throw new Error(`OpenCode hook ${hook.name}/${hook.file} must export default { id, setup }`)
        }
        const cleanup = await definition.setup(ctx)
        if (typeof cleanup === "function") cleanups.push(cleanup)
      } catch (error) {
        console.error(`[${DATA.plugin}] failed to load hook ${hook.name}/${hook.file}`, error)
      }
    }

    if (cleanups.length) {
      return async () => {
        for (const cleanup of cleanups.reverse()) await cleanup()
      }
    }
  },
}
