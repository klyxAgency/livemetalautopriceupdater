import type { APIRoute } from 'astro';
import { APP } from '../data/site';
export const GET: APIRoute = () => new Response(JSON.stringify({
  name: APP.name, short_name: 'Live Metal', description: APP.tagline, start_url: '/', scope: '/', display: 'standalone',
  background_color: '#0a0709', theme_color: '#0a0709',
  icons: [
    { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2), { headers: { 'Content-Type': 'application/manifest+json' } });
