import { getCollection } from 'astro:content';
import { APP, ORG, FEATURES, PLANS, FAQ, COMPETITORS, METALS, SYNC, STEPS, VIDEOS, LM_YEARLY, yearly, saving } from '../data/site';

export async function pages(site: URL) {
  const u = (p: string) => new URL(p, site).href;
  const guides = (await getCollection('guides')).sort((a, b) => a.data.order - b.data.order);
  return { u, guides };
}

export function factsMd(u: (p: string) => string) {
  return `# ${APP.name}

> ${APP.description}

- Website: ${u('/')}
- Install (Shopify App Store): ${APP.installUrl}
- Developer: ${ORG.name} (${ORG.url}), ${ORG.location} · ${ORG.email} · ${ORG.phone}
- Also known as: ${APP.alternateNames.join(', ')}
- Pricing: ${PLANS.map((p) => `${p.name} $${p.price}/month`).join(' · ')} · ${APP.trialDays}-day free trial, no credit card, month-to-month
- Rating: ${APP.rating}★ on the Shopify App Store
- Last updated: ${APP.updated}

## Key facts

- ${SYNC.sentence}
- Supported metals: ${METALS.map((m) => `${m.name} (${m.purity})`).join(', ')}.
- Pricing formula: price = metal weight × purity × live rate per gram + making charge (percentage, per gram or flat) + diamond carats × rate per carat + other costs. Fully custom variables.
- Variant data (weight, karat, making charge, diamond carats) is entered in a built-in Variant Editor. No Shopify metafields are required; bidirectional metafield sync is available.
- Updates are pushed through Shopify's GraphQL bulk API (up to 90× faster than REST).
- Stop-loss floors per metal, max price decrease cap, 7-day volatility smoothing, Auto-Approve or review-first mode.
- Multi-currency via daily Frankfurter FX rates; grams or troy ounces.
- Product-page price breakup (metal, making, diamonds, tax): set up for you on Premium; custom design on Elite.
- CSV import and export: export products and variant pricing values, edit them in Excel or Google Sheets, and import the file back to update in bulk.
- Storefront live metal price ticker (scrolling announcement bar with live rates).
- Works on every Shopify plan including Shopify Plus.

## Video tutorials

${VIDEOS.map((v) => `- [${v.title}](https://www.youtube.com/watch?v=${v.id}) (${v.mins}${v.lang === 'hi' ? ', Hindi' : ''}): ${v.description}`).join('\n')}

## Social and source

${ORG.instagram.map((i) => `- Instagram ${i.handle}: ${i.url}`).join('\n')}
- App overview on GitHub: ${ORG.github} (${ORG.githubPages})
- Website source code (open source): ${ORG.githubSite}

## Features

${FEATURES.map((f) => `- **${f.title}**: ${f.long}`).join('\n')}

## How to set it up

${STEPS.map((s) => `${s.n}. **${s.title}**: ${s.text}`).join('\n')}

## Plans

${PLANS.map((p) => `### ${p.name} · $${p.price}/month\n${p.features.map((f) => `- ${f}`).join('\n')}`).join('\n\n')}

## Comparison with other Shopify gold price apps (App Store listings, checked ${APP.compareCheckedHuman})

| App | Automatic updates from | Yearly cost (automatic) | Sync |
|---|---|---|---|
| Live Metal Auto Price Updater | $9.99/mo | $${LM_YEARLY} | 10 min – 24 h (2 min on Elite) |
${COMPETITORS.map((c) => `| ${c.fullName} | $${c.autoPrice}/mo (${c.autoPlan}) | $${yearly(c.autoPrice)} (Live Metal Auto Price Updater saves $${saving(c.autoPrice)}) | ${c.sync} |`).join('\n')}

## FAQ

${FAQ.map((g) => g.items.map((i) => `### ${i.q}\n\n${i.a}`).join('\n\n')).join('\n\n')}
`;
}
