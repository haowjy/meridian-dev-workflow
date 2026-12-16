# Strategies — how `wfetch` picks a method

`wfetch` tries a list of *methods* and stops at the first that returns the page. `--strategy`
picks which method to **start** at; escalation continues down the list from there.

| Method | What it does | Runs JS | Cost |
|---|---|---|---|
| `http` | `curl_cffi` (Chrome TLS) + `trafilatura` | no | fastest |
| `browser` | headless Chromium via Playwright | yes | ~2 s, ~150 MB |
| `stealth` | FlareSolverr | yes | slow; solves Cloudflare |
| `jina` | r.jina.ai | yes | free; different IP |

`--strategy` values:

| Value | Starts at | Use |
|---|---|---|
| `auto` *(default)* | `browser` | normal use: renders JS, escalates on a block |
| `fast` | `http` | a known-static page; skips the browser |
| `browser` | `browser` | force a browser |
| `stealth` | `stealth` | force FlareSolverr |
| `jina` | `jina` | force Jina (free IP change) |

## Escalation rules

Each method's result is classified, and the verdict decides whether to stop or escalate:

| Verdict | When | Action |
|---|---|---|
| `ok` | enough text | stop, return it |
| `thin` | little text | accept from a renderer, but escalate from `http` (JS may not have run) |
| `empty` | no text at all | escalate |
| `blocked` | 401/403/429 or a Cloudflare marker | escalate |
| `dead` | 404/410 | **stop** — another method cannot fix a missing page |
| `error` | 5xx | **stop** — another method cannot fix a server error |

Two consequences worth knowing:

- **Thin text after a block is a stub, not the page.** If any method was blocked, a later thin
  result (e.g. Jina's "could not fetch" page) is rejected and `wfetch` exits 2 — so a tiny or
  empty result from a protected site means *blocked*, not *empty*.
- **404 and 5xx are final.** No method is tried after one.

## Examples

```bash
wfetch <url>                      # auto: browser, escalating on a block
wfetch --strategy fast <url>      # plain HTTP, no browser
wfetch --strategy stealth <url>   # force FlareSolverr
wfetch --strategy jina <url>      # force Jina
```

## Related flags

- `--min-chars N` — the `thin` threshold (default 400).
- `--raw` — return raw HTML; a short extraction is not a failure.
- `--no-cache`, `--max-age S` — content cache (default 24 h).
- `--min-interval S` — per-host spacing (default 1 s).
- `--gc` — evict stale cache entries and exit.

## Cache, profiles, and eviction

Everything lives under `$XDG_CACHE_HOME/webfetch` (default `~/.cache/webfetch`):

- `pages/<hash>.json` — one cached result per URL (text + HTML).
- `profiles/<host>/` — the per-site Chromium profile, so a solved Cloudflare clearance is reused.
- `hosts/<hash>` — last-request timestamp per host, for `--min-interval`.

Eviction runs automatically at most hourly (and on `--gc`): entries untouched for
`WEBFETCH_RETENTION_DAYS` (default 7) are dropped, and the whole cache is capped at
`WEBFETCH_MAX_MB` (default 500) by dropping oldest pages first, then profiles.
