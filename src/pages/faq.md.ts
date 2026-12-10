import type { APIRoute } from 'astro';
import { FAQ, APP } from '../data/site';
export const GET: APIRoute = ({ site }) => new Response(`# ${APP.name}: FAQ\n\nURL: ${new URL('/faq/', site).href}\n\n${FAQ.map((g) => `## ${g.group}\n\n${g.items.map((i) => `### ${i.q}\n\n${i.a}`).join('\n\n')}`).join('\n\n')}\n`, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
