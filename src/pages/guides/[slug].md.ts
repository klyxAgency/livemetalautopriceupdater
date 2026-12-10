import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export async function getStaticPaths() {
  const guides = await getCollection('guides');
  return guides.map((g) => ({ params: { slug: g.id }, props: { g } }));
}

export const GET: APIRoute = ({ props, site }) => {
  const { g } = props as any;
  const d = g.data;
  const md = `# ${d.title}\n\n> ${d.answer}\n\nURL: ${new URL(`/guides/${g.id}/`, site).href}\nUpdated: ${d.updated}\nPublisher: KLYX (makers of Live Metal Auto Price Updater)\n\n${g.body}\n\n## FAQ\n\n${d.faq.map((f: any) => `### ${f.q}\n\n${f.a}`).join('\n\n')}\n`;
  return new Response(md, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
