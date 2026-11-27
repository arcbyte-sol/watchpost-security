# Watchpost Security: Research & Plan

## Theme analysis (Sectox, CCTV & Security, React/Next template)
Pages checked: home 1–3, about, service, shop (plus cart, checkout, team, blog, portfolio, FAQ).
- **Home 2 is the strongest layout**: hero → "what we provide" services → case studies → core features (smart video analytics) → testimonials.
- Home 1 adds pricing plans ($39/$49/$99) and a "how we work" process.
- The shop sells camera products through a generic cart and checkout.

| Theme weakness | Our fix |
|---|---|
| Stock photos of cameras and generic "CCTV & Security Solution" copy | Original animated camera feeds with AI detection boxes, and a clear promise ("See everything. Stop threats first.") |
| Filler content ("In 2014 only 3 countries host 50% of bandwidth…") | Specific claims: 26s verified response, 94% fewer false alarms |
| "Smart video analytics" is only mentioned | Shown working: a 4-step Detect → Classify → Verify → Respond pipeline plus an incident replay |
| Generic shop, cart and checkout (with card fields) | A **system builder**: property type, device quantities, live coverage score, plan, financing and installer booking. Nothing is paid today and no card fields are needed |
| Identical case study cards ("Makloki Office CCTV Setup" ×6) | 3 case studies, each with its own scene and metrics |
| No customer experience after purchase | A **live security console** demo: camera grid, event stream, arm/disarm, incident response, clip export, device health |

## What buyers want (2026)
- AI that goes beyond motion alerts: familiar faces, AI deterrents, video monitoring. [SecurityInfoWatch](https://www.securityinfowatch.com/residential-technologies/article/55359231/the-smart-money-residential-smart-video-hits-the-next-phase-of-growth)
- A move from motion-triggered alerts to intelligent video analysis. [Reolink](https://reolink.com/blog/home-security-trends/)
- Fewer false alarms remains a top priority. Visual verification is becoming an expectation. [SDM](https://www.sdmmag.com/articles/105483-state-of-the-market-securitys-sixth-sense-drives-intrusion-and-smart-home)
- Subscription tiers with 24/7 recording, AI and deterrence are growing. [SecurityInfoWatch](https://www.securityinfowatch.com/residential-technologies/article/55398884/the-smart-money-residential-securitys-next-revenue-engines)
- Smart-home ecosystem compatibility (Matter etc.) is expected. DIY systems create price pressure. [Security Sales](https://www.securitysales.com/insights/security-dealers-navigate-changing-market/617507/)

## Site plan (built)
`/` home · `/build` system builder + installer booking · `/monitor` live console (demo login).
Skipped: shop/cart/checkout (replaced by the builder), blog, team and about pages.
