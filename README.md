# Market News — Redesign Mockup (Dummy)

A modern redesign mockup of `https://insights.market/marketnews`, built with **plain HTML + CSS + JS** — no framework, no build step.

**Live demo:** https://amarjeetsinghyd.github.io/marketnews-redesign/
**Repo:** https://github.com/amarjeetsinghyd/marketnews-redesign

Theme follows the live site: background `#eef4f8`, white surfaces, `#d7e2ee` borders, text `#0f172a`, accent blue `#2563eb`, accent green `#007f3f`, brand purple `#661dcc`, and the site's green → blue gradient. Font is Inter.

Typography is copied from the live page's computed styles: body 16px / 400 / 1.5, page title 36px / 700, card title 18px / 900 / 1.28, meta pills 13px / 800, post body 16px / 400 in `#26384d`, letter-spacing normal everywhere, and the exact Inter fallback stack used by the site.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure (top bar, page head, sticky filters, hero grid, feed grid, archive, load more) |
| `styles.css` | Design tokens + layout; desktop grid, tablet, phone stack |
| `app.js` | Dummy data (12 updates + 2 for load-more), render, expand/collapse, search, filter |
| `preview-phone.html` | Live 390px / 360px phone-frame preview |
| `preview-laptop.html` | Live 1366px laptop viewport preview (scaled to fit) |
| `README.md` | This file + API mapping |

## How to view

Open `index.html` directly in a browser, or serve the folder:

```
python -m http.server 8777
```

Then visit `http://127.0.0.1:8777/index.html`.

## Layout rules

| Breakpoint | Behaviour |
|---|---|
| **> 1100px (laptop)** | Top story card full width, then a 3-column grid of the day's other updates |
| **900–1100px** | Same top story, today's grid drops to 2 columns |
| **720–900px** | Top story image 200px, page head stacks |
| **≤ 720px (phone)** | Everything stacks top → bottom; top story shows a big square image above its headline |

## Expand system

- **Headline** is its own field (`title`) — always visible.
- **Body** is a separate field (`details`, HTML) — revealed on expand only.
- Animation uses `grid-template-rows: 0fr → 1fr`, so there is no JS height math and no layout jump.
- Expanded area contains prose (p, ul, table, links), a 1:1 image gallery, and Share / Save / Show Less actions.

## Real API mapping (at integration time)

`GET /api/marketnews?page=1&limit=50&language=all&search=`

| API field | Where it goes |
|---|---|
| `title` | card headline |
| `details` | expanded body (sanitize before rendering) |
| `excerpt` | collapsed 2-line summary |
| `images[]` | 1:1 thumbnail + expanded gallery |
| `video` | YouTube embed inside the gallery |
| `created_at` | "Today / Yesterday / date" grouping and the time pill |
| `reaction_counts`, `total_shares` | card stats |

Replace the dummy array with a `fetch()` call and the render functions already match that shape.
