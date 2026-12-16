---
name: websearch
description: 'Load when you need web search and the harness has none, or its results are blocked or thin: `wsearch` through SearXNG.'
metadata:
  type: reference
---

# Web Search

```bash
wsearch "rust async runtime comparison"
wsearch -n 5 -t month -c news "chip export rules"   # count, recency, category
```

`wsearch -h` lists the flags; `--list-engines` lists the server's engines. To read a page, use `/meridian-dev-workflow:webfetch`.

SearXNG covers public web indexes. For X, use the X search tool your instructions name; without one, report X as blocked. For YouTube, GitHub, or a search that comes back empty, use `agent-reach` where it is installed (`/meridian-dev-workflow:webfetch`'s `resources/agent-reach.md`).

When results are thin or `wsearch` notes unresponsive engines, try another backend that is set up (`resources/setup.md`; hosted search APIs in `resources/providers.md`) and name the failing engines in your caveats. If the same engines keep failing, tell the user one keyed engine fixes it.

If `wsearch` is missing or SearXNG doesn't answer, run `scripts/install` in this skill's directory: it reports what works and prints the command for each missing backend. Pass those commands to the user; starting services and adding keys are theirs to do. Without the helper, query SearXNG directly (`resources/direct-api.md`).
