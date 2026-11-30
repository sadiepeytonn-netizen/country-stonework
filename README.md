# Country Stonework Inc — website

React 18 + Vite + Framer Motion, prerendered to static HTML for SEO/AI search.
Built on the same stack as Vigilant Septic Service and Tahoe Tree Titans.

## Run / build
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs /dist (static HTML for every page + sitemap, robots, llms.txt)
```

## Deploy
GitHub → Vercel (auto-detects Vite: build `npm run build`, output `dist`).
Add `countrystonework.com` + `www.countrystonework.com` under Domains once the domain is bought.

## Before launch
1. **Email**: set George's email in `src/data/business.js` (`email` and `formEmail`).
   Forms post through FormSubmit; the first submission sends an "Activate form" email
   to that inbox — click it once.
2. **Photos**: all photos are Unsplash stock placeholders (see `src/data/images.jsx`).
   Drop George's own photos in `public/images/` and set the `id` to e.g. `'/images/patio.webp'`.
   Stock photos are never captioned as his projects; the footer notes some photos are stock.

## Where to edit things
| What | File |
|---|---|
| Phone, email, hours, address, Google links, service areas & towns | `src/data/business.js` |
| Service pages (copy, FAQs, includes) | `src/data/services.js` |
| Reviews (real Google reviews, pulled Nov 30 2026) | `src/data/reviews.js` |
| General FAQ + historic stone home guide | `src/data/content.js` |
| Photos | `src/data/images.jsx` |
| Page titles, meta descriptions, schema | `src/seo/meta.js` |
| Colors / fonts | `src/styles.css` (`:root`) |

Add a service in `services.js` or an area in `business.js` and it automatically gets a page,
menu entry, sitemap entry, schema and llms.txt entry.

## SEO / AI search features
- 24 routes prerendered to real HTML (crawlers and AI bots that skip JavaScript still see everything)
- 12 service pages, 4 county landing pages (Bucks, Montgomery, Hunterdon, Mercer), long-form historic stone home guide
- Per-page title, description, canonical, Open Graph/Twitter card with branded share image
- JSON-LD: HomeAndConstructionBusiness (address, geo, hours, rating, areas), Person (George Newett),
  Service + FAQPage per service and per area, Article + HowTo (guide), Review, BreadcrumbList
- `robots.txt` explicitly allowing Google, Bing, GPTBot/ChatGPT, ClaudeBot, PerplexityBot, Gemini, Apple, etc.
- `llms.txt` + `llms-full.txt` — plain-language business summary for AI assistants
- `sitemap.xml`; self-hosted fonts; responsive images
