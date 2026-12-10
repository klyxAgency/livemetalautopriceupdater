// Generates favicons, PWA icons and Open Graph images from src/assets/app-icon.png.
// Run: node scripts/generate-assets.mjs
import sharp from 'sharp';
import fs from 'node:fs';

const ICON = 'src/assets/app-icon.png';
const out = (p) => `public/${p}`;

const sizes = { 'icons/favicon-32x32.png': 32, 'icons/favicon-96x96.png': 96, 'icons/apple-touch-icon.png': 180, 'icons/icon-192.png': 192, 'icons/icon-512.png': 512 };
for (const [p, s] of Object.entries(sizes)) await sharp(ICON).resize(s, s).png({ compressionLevel: 9 }).toFile(out(p));
await sharp(ICON).resize(410, 410).extend({ top: 51, bottom: 51, left: 51, right: 51, background: '#540000' }).png().toFile(out('icons/icon-maskable-512.png'));

// favicon.ico (single 32px PNG embedded in an ICO container)
const png = await sharp(ICON).resize(32, 32).png().toBuffer();
const h = Buffer.alloc(22);
h.writeUInt16LE(0, 0); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4);
h.writeUInt8(32, 6); h.writeUInt8(32, 7); h.writeUInt8(0, 8); h.writeUInt8(0, 9);
h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18);
fs.writeFileSync(out('favicon.ico'), Buffer.concat([h, png]));

// Open Graph images (1200x630)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
async function og(file, title, sub) {
  const lines = [];
  let cur = '';
  for (const w of title.split(' ')) { if ((cur + ' ' + w).trim().length > 22) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }
  lines.push(cur.trim());
  const tspans = lines.map((l, i) => `<tspan x="470" dy="${i ? 74 : 0}">${esc(l)}</tspan>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="g" cx="20%" cy="30%" r="80%"><stop offset="0" stop-color="#3a0606"/><stop offset="1" stop-color="#07060a"/></radialGradient>
    <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#e8c069"/><stop offset="1" stop-color="#b8862b"/></linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity=".05"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#grid)"/>
  <rect x="0" y="618" width="1200" height="12" fill="url(#t)"/>
  <text x="470" y="${270 - (lines.length - 1) * 37}" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="700" fill="url(#t)">${tspans}</text>
  <text x="470" y="${360 + (lines.length - 1) * 37}" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#d9d3c7">${esc(sub)}</text>
  <text x="470" y="560" font-family="Consolas, monospace" font-size="24" fill="#e8c069">Shopify App · 7-day free trial · from $9.99/mo</text>
</svg>`;
  const icon = await sharp(ICON).resize(340, 340).png().toBuffer();
  const rounded = await sharp(icon).composite([{ input: Buffer.from('<svg width="340" height="340"><rect width="340" height="340" rx="48" fill="#fff"/></svg>'), blend: 'dest-in' }]).png().toBuffer();
  await sharp(Buffer.from(svg)).composite([{ input: rounded, left: 80, top: 145 }]).png({ compressionLevel: 9 }).toFile(out(`og/${file}.png`));
}
await og('default', 'Live Metal Auto Price Updater', 'Auto-update Shopify jewellery prices from live gold rates');
await og('compare', 'Shopify Gold Price Apps Compared', 'Live Metal vs MetalIQ, GoldSync, GPE, nFusion, Gold Feed');
await og('guides', 'Shopify Jewellery Pricing Guides', 'Gold rates, purity, making charges and automation');
await og('calculator', 'Gold Jewellery Price Calculator', 'Weight × purity × live rate + making + diamonds');
console.log('assets generated');
