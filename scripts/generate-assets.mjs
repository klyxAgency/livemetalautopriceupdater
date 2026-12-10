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

// Open Graph images (1200x630). Small JPEGs so WhatsApp/Telegram/LinkedIn previews load fast.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const wrap = (t, max) => { const L = []; let c = ''; for (const w of t.split(' ')) { if ((c + ' ' + w).trim().length > max) { L.push(c.trim()); c = w; } else c += ' ' + w; } L.push(c.trim()); return L; };
async function og(file, title, chips, shot) {
  const lines = wrap(title, 20);
  const ty = 268 - (lines.length - 1) * 30;
  const tspans = lines.map((l, i) => `<tspan x="64" dy="${i ? 68 : 0}">${esc(l)}</tspan>`).join('');
  const cy = ty + (lines.length - 1) * 68 + 40;
  let cx = 64;
  const chipSvg = chips.map((c) => { const w = Math.round(c.length * 11.5 + 40); const r = `<rect x="${cx}" y="${cy}" rx="21" width="${w}" height="42" fill="#e8c069" fill-opacity=".12" stroke="#e8c069" stroke-opacity=".55"/><text x="${cx + w / 2}" y="${cy + 28}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="600" fill="#f6e3b0">${esc(c)}</text>`; cx += w + 12; return r; }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="g" cx="15%" cy="10%" r="95%"><stop offset="0" stop-color="#4a0909"/><stop offset=".55" stop-color="#14070a"/><stop offset="1" stop-color="#07060a"/></radialGradient>
    <radialGradient id="glow" cx="78%" cy="50%" r="40%"><stop offset="0" stop-color="#e8c069" stop-opacity=".28"/><stop offset="1" stop-color="#e8c069" stop-opacity="0"/></radialGradient>
    <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#e8c069"/><stop offset="1" stop-color="#c8963b"/></linearGradient>
    <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#ffffff" stroke-opacity=".045"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/><rect width="1200" height="630" fill="url(#grid)"/><rect width="1200" height="630" fill="url(#glow)"/>
  <text x="140" y="72" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="700" fill="#fff">Live Metal</text>
  <text x="140" y="100" font-family="Segoe UI, Arial, sans-serif" font-size="16" letter-spacing="3" fill="#c9bfae">AUTO PRICE UPDATER</text>
  <text x="64" y="${ty}" font-family="Segoe UI, Arial, sans-serif" font-size="58" font-weight="800" fill="url(#t)">${tspans}</text>
  ${chipSvg}
  <text x="64" y="572" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#d9d3c7">Shopify app by KLYX  ·  7-day free trial  ·  <tspan fill="#e8c069" font-weight="700">from $9.99/mo</tspan></text>
  <rect x="0" y="622" width="1200" height="8" fill="url(#t)"/>
</svg>`;
  const icon = await sharp(ICON).resize(60, 60).composite([{ input: Buffer.from('<svg width="60" height="60"><rect width="60" height="60" rx="14" fill="#fff"/></svg>'), blend: 'dest-in' }]).png().toBuffer();
  const W = 540, H = 420;
  const img = await sharp(`src/assets/screens/${shot}.png`).resize(W, H, { fit: 'cover', position: 'left top' }).toBuffer();
  const card = await sharp({ create: { width: W + 8, height: H + 44, channels: 4, background: '#e8c069' } })
    .composite([
      { input: Buffer.from(`<svg width="${W + 8}" height="40"><rect width="${W + 8}" height="40" fill="#1b1413"/><circle cx="22" cy="20" r="6" fill="#ff5f57"/><circle cx="42" cy="20" r="6" fill="#febc2e"/><circle cx="62" cy="20" r="6" fill="#28c840"/><text x="86" y="26" font-family="Segoe UI, Arial" font-size="15" fill="#c9bfae">Live Metal · Shopify admin</text></svg>`), left: 0, top: 0 },
      { input: img, left: 4, top: 40 },
    ]).png().toBuffer();
  const rounded = await sharp(card).composite([{ input: Buffer.from(`<svg width="${W + 8}" height="${H + 44}"><rect width="${W + 8}" height="${H + 44}" rx="18" fill="#fff"/></svg>`), blend: 'dest-in' }]).png().toBuffer();
  const shadow = await sharp({ create: { width: W + 88, height: H + 124, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: Buffer.from(`<svg width="${W + 88}" height="${H + 124}"><rect x="40" y="48" width="${W + 8}" height="${H + 44}" rx="18" fill="#000" fill-opacity=".75"/></svg>`) }]).blur(22).png().toBuffer();
  await sharp(Buffer.from(svg))
    .composite([{ input: icon, left: 64, top: 44 }, { input: shadow, left: 650, top: 20 }, { input: rounded, left: 690, top: 60 }])
    .flatten({ background: '#07060a' }).jpeg({ quality: 80, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(out(`og/${file}.jpg`));
}
await og('default', 'Auto-update jewellery prices from live gold rates', ['Live rates every minute', '14K · 18K · 22K'], 'dashboard');
await og('compare', 'Shopify gold price apps compared', ['$9.99 vs $29.99–$150/mo', '6 apps'], 'formulas');
await og('guides', 'Shopify jewellery pricing guides', ['Gold rates', 'Making charges', 'CSV'], 'variant-editor');
await og('calculator', 'Gold jewellery price calculator', ['Weight × purity × rate', 'Free'], 'new-formula-2');
console.log('assets generated');
