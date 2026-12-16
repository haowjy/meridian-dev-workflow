---
name: webfetch
description: 'Load when you need a page''s content and the harness can''t fetch it (no fetch tool, blocked, or nearly empty): `wfetch` renders JavaScript and escalates past blocks.'
metadata:
  type: reference
---

# Web Fetch

```bash
wfetch <url>            # the page as markdown, JavaScript rendered
wfetch --json <url>     # method, status, char count
```

`wfetch` escalates past blocks (403/429, Cloudflare) on its own, stops on a dead link or server error, and caches results. `--strategy` and the escalation rules: `resources/fetch-strategy.md`.

When every method is blocked, `agent-reach` reads social sites the user has signed in to (`resources/agent-reach.md`), and an archive may hold a dead or paywalled page (`resources/fetch-archives.md`). Otherwise report the named blocker rather than a weaker source.

If `wfetch` is missing, run `scripts/install` in this skill's directory: it reports which methods work and prints the command for each missing one. Pass those commands to the user; starting services and adding keys are theirs to do. `resources/setup.md` lists every method and service, including TinyFish (`resources/tinyfish.md`) and paid scraping APIs (`resources/fetch-paid.md`). Without the helper, run a method by hand (`resources/methods.md`).
