# Paid fetch APIs

For structured data, batch crawling, or a fetch that must not fail. These cost money, so use one
only where the user has set its key.

Pick one, set its key, and call it like any HTTP endpoint. All of them handle JS rendering,
proxy rotation, and most bot protection server-side.

## Firecrawl

Best all-rounder: scrape + crawl + search, LLM-ready markdown.

```bash
export FIRECRAWL_API_KEY="fc-..."
curl -sS https://api.firecrawl.dev/v1/scrape \
  -H "Authorization: Bearer $FIRECRAWL_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url":"https://example.com","formats":["markdown"]}' \
  | jq -r '.data.markdown'
```

## Exa

Best for semantic discovery + content in one call (`/contents` can live-crawl).

```bash
export EXA_API_KEY="..."
curl -sS https://api.exa.ai/contents \
  -H "x-api-key: $EXA_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"urls":["https://example.com"],"text":true}' \
  | jq -r '.results[0].text'
```

## ScrapingBee

Rendering + premium proxies as flags on a plain GET.

```bash
export SCRAPINGBEE_API_KEY="..."
curl -sS "https://app.scrapingbee.com/api/v1/?api_key=$SCRAPINGBEE_API_KEY&url=$URL&render_js=true"
```

## Bright Data

Enterprise proxy/unlocker network; best when you need residential IPs at scale.

```bash
# Web Unlocker endpoint, e.g.:
curl -sS -x "http://brd-customer-<id>-zone-<zone>:<password>@brd.superproxy.io:33335" "$URL"
```

## Caveats

- Keys are secrets — never commit them; keep them in env.
- Costs add up fast on loops. Cache what you fetch; do not re-scrape the same URL.
- Even these occasionally fail on the hardest targets — fall back to an archive.
