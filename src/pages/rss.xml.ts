import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { APP } from '../data/site';
export async function GET(context: { site: URL }) {
  const guides = (await getCollection('guides')).sort((a, b) => b.data.updated.localeCompare(a.data.updated));
  return rss({
    title: `${APP.name}: Guides`,
    description: 'Guides to automating Shopify jewellery pricing with live gold rates.',
    site: context.site,
    items: guides.map((g) => ({ title: g.data.title, description: g.data.answer, link: `/guides/${g.id}/`, pubDate: new Date(g.data.published) })),
    customData: '<language>en</language>',
  });
}
