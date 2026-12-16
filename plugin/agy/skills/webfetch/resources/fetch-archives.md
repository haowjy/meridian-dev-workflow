# Archives (`Wayback`, `archive.today`)

For a dead, paywalled, or permanently blocked origin when a past snapshot is enough. Snapshots
can be stale or partial, so this is a fallback, not a primary.

## What it is

- **Wayback Machine** (Internet Archive) keeps dated snapshots of many URLs.
- **archive.today** (`archive.ph` / `.is` / `.li`) keeps on-demand snapshots and often has
  pages Wayback lacks.

Both are plain HTTP and need no install.

## Use

Wayback — latest snapshot:

```bash
curl -sS "https://archive.org/wayback/available?url=example.com" | jq '.archived_snapshots.closest'
# then:
curl -sS "https://web.archive.org/web/2020/https://example.com" | head
```

Wayback — a specific date (`YYYYMMDD`):

```bash
curl -sS "https://web.archive.org/web/20240101000000*/example.com"   # list snapshots
curl -sS "https://web.archive.org/web/20240101/https://example.com"  # nearest to date
```

You can also feed an archive URL straight into `wfetch --strategy fast` — it is just another page:

```bash
wfetch "https://web.archive.org/web/2024/https://dead-site.example/article"
```

archive.today:

```bash
# submit/serve a snapshot (may require a browser for the "save" flow):
curl -sS "https://archive.ph/newest/https://example.com"
```

If no snapshot exists, request one via the site's form (often needs the manual browser to solve a captcha).

## Caveats

- **Staleness:** the snapshot may predate the change you care about. Check the snapshot date.
- **Incompleteness:** JS assets, images, and interactive content are often missing.
- **Not for fresh data** — if you need current content, this is the wrong method.
