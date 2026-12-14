import type { APIRoute } from 'astro';
import { APP, ORG, COMPETITORS, ALTERNATIVES, SYNC, PLANS, VIDEOS } from '../data/site';
import { pages } from '../lib/llm';

export const GET: APIRoute = async ({ site }) => {
  const { u, guides } = await pages(site!);
  const body = `# ${APP.name}

> ${APP.tagline} A Shopify app by ${ORG.name} that recalculates every jewellery variant from live metal rates using your own formula (weight × purity × rate + making charges + diamonds) and syncs prices to Shopify automatically. Plans from $9.99/month with a ${APP.trialDays}-day free trial.

Key facts: ${SYNC.sentence} Plans: ${PLANS.map((p) => `${p.name} $${p.price}/mo`).join(', ')}. Install: ${APP.installUrl}. Previously known as JewelSync and Live Metal Bulk Price Updater.

## Product

- [Home](${u('/')}): Overview, how prices are calculated, pricing and FAQ
- [Features](${u('/features/')}): Live rates, auto sync, formula builder, Variant Editor, bulk updates, stop-loss, smoothing, multi-currency, price breakup
- [How it works](${u('/how-it-works/')}): Step-by-step setup and settings reference, with video
- [Pricing](${u('/pricing/')}): Standard $9.99, Premium $14.99, Elite $49.99 per month
- [FAQ](${u('/faq/')}): All common questions answered
- [Changelog](${u('/changelog/')}): Version history

## Solutions

- [Live gold price for Shopify](${u('/live-gold-price-shopify/')}): Live gold rates wired into Shopify product prices
- [Shopify jewellery gold rates](${u('/shopify-jewellery-gold-rates/')}): IBJA (India), MintJewels (UAE) and global rates applied by karat
- [Gold jewellery price calculator](${u('/tools/gold-jewellery-price-calculator/')}): Free calculator: weight × purity × rate + making + diamonds + tax

## Guides

${guides.map((g) => `- [${g.data.title}](${u(`/guides/${g.id}/`)}): ${g.data.answer}`).join('\n')}

## Comparisons

- [All Shopify gold price apps compared](${u('/compare/')}): Live Metal Auto Price Updater vs MetalIQ, GoldSync, GPE, nFusion, Gold Feed and KaratSync
- [Alternatives to Shopify gold price apps](${u('/alternatives/')}): Live Metal Auto Price Updater as the alternative to MetalIQ, GoldSync, GPE, nFusion, Gold Feed and KaratSync
${ALTERNATIVES.map((a) => `- [Best ${a.competitor} alternative](${u(`/alternatives/${a.slug}/`)}): ${a.why[0][1]}`).join('\n')}
${COMPETITORS.map((c) => `- [Live Metal Auto Price Updater vs ${c.name}](${u(`/compare/${c.slug}/`)}): Automatic updates $9.99 vs $${c.autoPrice}/month`).join('\n')}

## Videos

${VIDEOS.map((v) => `- [${v.title}](https://www.youtube.com/watch?v=${v.id}): ${v.description}`).join('\n')}

## Optional

- [Full content for LLMs](${u('/llms-full.txt')}): Every fact, feature, plan, comparison and FAQ in one Markdown file
- [Privacy policy](${u('/privacy/')})
- [Terms of service](${u('/terms/')})
- [KLYX](${ORG.url}): Developer of the app
${ORG.instagram.map((i) => `- [Instagram ${i.handle}](${i.url})`).join('\n')}
- [App overview on GitHub](${ORG.github})
- [Website source on GitHub](${ORG.githubSite})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
