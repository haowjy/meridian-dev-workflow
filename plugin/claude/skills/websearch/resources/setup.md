# Search setup

`wsearch` needs one SearXNG server. Everything else is optional. `scripts/install` with no flags
reports what answers and prints the command for each missing piece; the flags below add them.
Keys go in the user's environment or the installer's flags, never in a repository.

## SearXNG (needed for `wsearch`)

| You have | Run |
|---|---|
| A SearXNG server already | `scripts/install --searxng-url http://host:port` |
| Docker, no server | `scripts/install --start-searxng` (a local container with JSON output on) |
| Neither | install Docker, or query a hosted search API directly (`providers.md`) |

A server you run yourself needs JSON output enabled (`search.formats: [html, json]` in its
`settings.yml`); without it every query returns 403.

## Keyed engines inside SearXNG (optional, recommended)

SearXNG's general results come from engines that scrape other search pages (`brave`,
`duckduckgo`, `google cse`). When those get rate-limited or served a CAPTCHA, results thin out to
Wikipedia and YouTube. A keyed engine answers from a vendor's own index, so it fails
independently; one is enough.

| Engine | Free allowance | Setup |
|---|---|---|
| Exa (recommended) | $10 a month, resets monthly, no card: about 2,500 searches | key from <https://dashboard.exa.ai/api-keys>, then `scripts/install --exa-key KEY` |
| Brave | $5 a month, card required: about 1,000 searches | key from <https://api-dashboard.search.brave.com/register>, then `scripts/install --brave-key KEY` |

`EXA_API_KEY` or `BRAVE_API_KEY` in the environment works in place of the flag. Both can run at
once; SearXNG merges their results.

- Keep Exa at `search_type: instant` ($4 per 1,000) rather than its default `auto` ($7). The
  SearXNG module accepts only `fast`, `auto`, `instant`, `deep`, `deep-lite`, `deep-reasoning`;
  any other value makes the engine fail setup and vanish from results without an error.
- Brave's terms forbid storing results beyond transient use, which matters if your research keeps
  evidence.
- SearXNG also ships `jina`, `marginalia` (free key, non-commercial use only) and `kagi`
  (subscription) engines, set in `settings.yml` by hand.

## Outside SearXNG (optional)

- **Hosted search APIs** (Exa, Brave, Tavily, Firecrawl, Serper), called directly when SearXNG is
  down or you need semantic search or search with page content: `providers.md`.
- **`agent-reach`**, for YouTube, GitHub, V2EX and signed-in social sites: `/meridian-dev-workflow:webfetch`'s
  `resources/agent-reach.md`.
- **TinyFish**, a hosted search and fetch service billed per call: `/meridian-dev-workflow:webfetch`'s
  `resources/tinyfish.md`.
