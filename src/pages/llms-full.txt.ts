import type { APIRoute } from 'astro';
import { pages, factsMd } from '../lib/llm';

export const GET: APIRoute = async ({ site }) => {
  const { u, guides } = await pages(site!);
  const body = `${factsMd(u)}
---

# Guides

${guides.map((g) => `## ${g.data.title}\n\nURL: ${u(`/guides/${g.id}/`)}\n\n**${g.data.question}** ${g.data.answer}\n\n${(g.body || '').replace(/^(#{2,3}) /gm, '#$1 ')}\n\n${g.data.faq.map((f) => `**${f.q}** ${f.a}`).join('\n\n')}`).join('\n\n---\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
