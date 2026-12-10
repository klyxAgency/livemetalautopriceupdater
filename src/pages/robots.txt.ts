import type { APIRoute } from 'astro';

// Explicitly welcome search engines AND AI answer engines (GEO / AEO).
const BOTS = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'GoogleOther', 'Applebot', 'Applebot-Extended', 'Amazonbot', 'meta-externalagent', 'Bytespider', 'CCBot', 'cohere-ai', 'MistralAI-User', 'DuckAssistBot', 'YandexBot'];

export const GET: APIRoute = ({ site }) => {
  const s = (p: string) => new URL(p, site).href;
  const body = `# ${s('/')}
# Search engines and AI assistants are welcome to crawl, index and cite this site.

User-agent: *
Allow: /

${BOTS.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${s('/sitemap-index.xml')}

# LLM-friendly content: ${s('/llms.txt')} and ${s('/llms-full.txt')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
