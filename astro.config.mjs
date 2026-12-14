// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ─────────────────────────────────────────────────────────────
//  Production domain (override with SITE_URL=https://… at build time).
//  It drives canonicals, sitemap.xml, robots.txt, llms.txt, JSON-LD and OG tags.
// ─────────────────────────────────────────────────────────────
const SITE_URL = process.env.SITE_URL || 'https://livemetalautopriceupdater.com';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'weekly',
      lastmod: new Date(),
      serialize(item) {
        const u = item.url.replace(SITE_URL, '');
        item.priority = u === '/' ? 1.0 : /^\/(pricing|features|compare|alternatives|live-gold-price-shopify|shopify-jewellery-gold-rates)\//.test(u) ? 0.9 : /^\/(privacy|terms|changelog)\//.test(u) ? 0.3 : 0.7;
        return item;
      },
    }),
  ],
});
