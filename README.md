# livemetalautopriceupdater.com

Marketing site for **Live Metal Auto Price Updater** (Shopify app by KLYX), built with [Astro](https://astro.build).
`npm run build` outputs a **purely static** site (HTML, CSS and JS only) into `dist/`.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Build static site to `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `node scripts/generate-assets.mjs` | Regenerate favicons, PWA icons and OG images from `src/assets/app-icon.png` |

## Where things live

- `src/data/site.ts`: **single source of truth** for every fact (plans, features, FAQ, competitors, sync times, changelog). Pages, JSON-LD, `llms.txt` and `llms-full.txt` all read from it.
- `src/content/guides/*.md`: guides (AEO articles). Front matter holds the quick answer, FAQ and HowTo steps used for schema.
- `src/pages/`: routes. `*.txt.ts`, `*.md.ts` and `rss.xml.ts` generate machine-readable files at build time.
- `src/styles/global.css`, `src/scripts/fx.ts`: design system and animations (no frameworks; respects `prefers-reduced-motion`).
- `public/_headers`, `public/_redirects`: Cloudflare Pages caching, security headers and legacy redirects.

## SEO / GEO / AEO outputs

`/sitemap-index.xml` · `/robots.txt` (search and AI crawlers explicitly allowed) · `/llms.txt` · `/llms-full.txt` · `/index.md`, `/faq.md`, `/guides/<slug>.md` (Markdown twins) · `/rss.xml` · `/site.webmanifest` · JSON-LD `@graph` on every page (Organization, WebSite, SoftwareApplication with Offers, WebPage + Speakable, BreadcrumbList, FAQPage, HowTo, VideoObject, Article) · IndexNow key file `public/3a5dd1a4af42ee6142276760947fec5a.txt`.

## Deploy on Cloudflare Pages

1. Push this folder to a Git repo, then go to Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. Build settings: Framework preset **Astro**, build command `npm run build`, output directory `dist`, environment variable `NODE_VERSION=22`.
3. Custom domains: add `livemetalautopriceupdater.com` and `www.livemetalautopriceupdater.com`.
4. Redirect `www` → apex (Rules → Redirect Rules: `http.host eq "www.livemetalautopriceupdater.com"` → `https://livemetalautopriceupdater.com${path}`, 301, preserve query). Canonicals use the apex domain.
5. SSL/TLS → **Always Use HTTPS** on.
6. Optional: Speed → turn **Rocket Loader off** (it delays the hero animation script; everything is already deferred).

## After launch checklist

- [ ] Google Search Console: add the domain property and submit `https://livemetalautopriceupdater.com/sitemap-index.xml`.
- [ ] Bing Webmaster Tools: import from GSC (Bing powers ChatGPT search and Copilot).
- [ ] Ping IndexNow after each deploy: `https://api.indexnow.org/indexnow?url=https://livemetalautopriceupdater.com/&key=3a5dd1a4af42ee6142276760947fec5a`
- [ ] On klyx.agency: 301-redirect `/live-metal-auto-price-updater/*` to the matching pages here, and update links in the KLYX blog posts and `llms.txt` to point here.
- [ ] Update the Shopify App Store listing's website / support URL to this domain.
- [ ] Re-check competitor prices in `src/data/site.ts` (`COMPETITORS`) monthly and update `APP.compareCheckedHuman`.
