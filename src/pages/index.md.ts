import type { APIRoute } from 'astro';
import { factsMd } from '../lib/llm';
export const GET: APIRoute = ({ site }) => new Response(factsMd((p) => new URL(p, site).href), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
