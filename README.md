# Watchpost Security (concept by Arcbyte Solutions)

- `site/`: Next.js 16 + Tailwind CSS 4, static export
- `social/`: post images (one size per platform folder) + `captions.md`
- `research.md`: theme analysis and market research

## Run locally
```bash
cd site
npm install
npm run dev        # http://localhost:3000
```

## Deploy to Vercel
Import the repo in Vercel and set **Root Directory = `site`**. Next.js is detected automatically. og:image becomes absolute via `VERCEL_PROJECT_PRODUCTION_URL`.

## What's simulated (no backend)
| Feature | Behaviour |
|---|---|
| Site survey form | Validation → spinner → success card with ref `WP-XXXXX` + toast |
| Newsletter | Spinner → toast. Duplicate emails are detected |
| System builder | Real pricing/coverage math (`lib/fake.ts`), slot booking → order `ORD-XXXXX`. No payment fields; "pay at installation" |
| Live console | Any email + a 6+ character password, or **Use demo account** (the password is never stored). Mode switch, live event stream, incident banner (talk-down / dispatch / mark familiar), snapshot, clip export and siren toasts. Session and mode persist in localStorage |

All camera feeds are original SVG illustrations. All customers and figures are fictional demo data.
