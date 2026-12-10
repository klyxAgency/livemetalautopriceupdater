// Site-wide interaction + animation layer. Zero dependencies.
const root = document.documentElement;
root.classList.add('js');
// If anything goes wrong, never leave content hidden behind a reveal animation.
const revealAll = () => document.querySelectorAll('.reveal, .split-words').forEach((el) => el.classList.add('in'));
// Each feature runs in isolation: one failure is logged and does not stop the others.
const safe = (name: string, fn: () => void) => { try { fn(); } catch (e) { console.error(`[fx] ${name}`, e); if (name === 'reveal' || name === 'split') revealAll(); } };
addEventListener('error', () => revealAll());
const hasIO = 'IntersectionObserver' in window;
const mq = (q: string) => { try { return matchMedia(q).matches; } catch { return false; } };
const reduce = mq('(prefers-reduced-motion: reduce)');
const finePointer = mq('(pointer: fine)');
const conn = (navigator as any).connection;
const lowPower = !!(conn && (conn.saveData || /2g/.test(conn.effectiveType || ''))) || (navigator.hardwareConcurrency || 8) <= 2;

/* ---------- Header state + mobile nav ---------- */
safe('nav', () => {
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('scrolled', scrollY > 8);
onScroll();
addEventListener('scroll', onScroll, { passive: true });

const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const nav = document.getElementById('nav');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  nav?.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  if (toggle?.getAttribute('aria-expanded') === 'true') toggle.click();
}));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') toggle.click(); });
});

/* ---------- Split headline words ---------- */
safe('split', () => document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
  let i = 0;
  const walk = (node: Node) => {
    node.childNodes.forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        (child.textContent || '').split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(part); return; }
          const s = document.createElement('span');
          s.className = 'w';
          s.style.setProperty('--i', String(i++));
          s.textContent = part;
          frag.append(s);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1) walk(child);
    });
  };
  walk(el);
  el.classList.add('split-words');
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
}));

/* ---------- Count-up numbers ---------- */
function countUp(el: HTMLElement) {
  const raw = el.dataset.count || el.textContent || '0';
  const target = parseFloat(raw.replace(/[^0-9.]/g, ''));
  if (!isFinite(target) || reduce) return;
  const dec = (raw.split('.')[1] || '').length;
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const t0 = performance.now();
  const dur = 1400;
  const step = (t: number) => {
    const p = Math.max(0, Math.min(1, (t - t0) / dur));
    const e = 1 - Math.pow(1 - p, 4);
    el.textContent = prefix + (target * e).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- Reveal on scroll ---------- */
safe('reveal', () => {
if (!hasIO) { revealAll(); return; }
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target as HTMLElement;
    el.classList.add('in');
    el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
    if (el.matches('[data-count]')) countUp(el);
    io.unobserve(el);
    pending.delete(el);
  });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
const pending = new Set<Element>(document.querySelectorAll('.reveal, [data-count], .bars'));
pending.forEach((el) => io.observe(el));
// Fast scrolls/flings or anchor jumps can skip past an element without the observer firing.
// Anything already above the bottom of the viewport is revealed on the next frame.
let queued = false;
const sweep = () => {
  queued = false;
  pending.forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) {
      pending.delete(el); io.unobserve(el);
      el.classList.add('in');
      (el as HTMLElement).querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
      if (el.matches('[data-count]')) countUp(el as HTMLElement);
    }
  });
  if (!pending.size) removeEventListener('scroll', onSweep);
};
const onSweep = () => { if (!queued) { queued = true; requestAnimationFrame(sweep); } };
addEventListener('scroll', onSweep, { passive: true });
addEventListener('hashchange', onSweep);
});

/* ---------- Spotlight cards + tilt + magnetic ---------- */
if (finePointer && !reduce) safe('pointer', () => {
  addEventListener('pointermove', (e) => {
    const t = (e.target as HTMLElement)?.closest?.('.glow') as HTMLElement | null;
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', `${e.clientX - r.left}px`);
    t.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  document.querySelectorAll<HTMLElement>('.screen').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', `${x * 6}deg`);
      el.style.setProperty('--rx', `${-y * 6}deg`);
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); });
  });

  document.querySelectorAll<HTMLElement>('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--bx', `${(e.clientX - r.left - r.width / 2) * 0.18}px`);
      el.style.setProperty('--by', `${(e.clientY - r.top - r.height / 2) * 0.25}px`);
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--bx', '0px'); el.style.setProperty('--by', '0px'); });
  });
});

/* ---------- YouTube facade ---------- */
safe('youtube', () => document.querySelectorAll<HTMLElement>('[data-yt]').forEach((box) => {
  const id = box.dataset.yt || '';
  if (!/^[w-]{11}$/.test(id)) return; // invalid id: leave the plain thumbnail/link in place
  const load = (ev?: Event) => {
    if (box.querySelector('iframe')) return;
    ev?.preventDefault();
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
    f.title = box.querySelector('img')?.alt || 'Video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    box.append(f);
    box.querySelector('.yt-play')?.remove();
  };
  box.addEventListener('click', load);
}));

/* ---------- Formula demo: typing + live "rate tick" ---------- */
safe('formula-demo', () => document.querySelectorAll<HTMLElement>('[data-fdemo]').forEach((demo) => {
  const code = demo.querySelector<HTMLElement>('code[data-type]');
  const rateEl = demo.querySelector<HTMLElement>('[data-rate]');
  const priceEl = demo.querySelector<HTMLElement>('[data-price]');
  const syncEl = demo.querySelector<HTMLElement>('[data-sync]');
  if (!code || !rateEl || !priceEl || !syncEl) return;
  const full = code.dataset.type || '';
  const W = 12.4, P = 0.916, M = 12;
  let rate = 7850;
  const fmt = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
  const price = () => W * P * rate * (1 + M / 100);
  let shown = price();

  const animatePrice = (to: number) => {
    const from = shown, t0 = performance.now();
    const step = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - t0) / 900)), e = 1 - Math.pow(1 - p, 3);
      priceEl.textContent = fmt(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(step); else shown = to;
    };
    requestAnimationFrame(step);
  };

  const tickRate = () => {
    rate = Math.max(7600, Math.min(8100, rate + (Math.random() - 0.45) * 40));
    rateEl.textContent = fmt(rate);
    rateEl.classList.remove('tick'); void rateEl.offsetWidth; rateEl.classList.add('tick');
    syncEl.classList.remove('on');
    animatePrice(price());
    setTimeout(() => syncEl.classList.add('on'), 1000);
  };

  if (reduce || !hasIO) { syncEl.classList.add('on'); return; }
  const start = () => {
    code.textContent = '';
    code.classList.add('typing');
    let i = 0;
    const type = () => {
      code.textContent = full.slice(0, ++i);
      if (i < full.length) setTimeout(type, 22 + Math.random() * 30);
      else { code.classList.remove('typing'); animatePrice(price()); setTimeout(() => syncEl.classList.add('on'), 900); setInterval(() => { if (!document.hidden) tickRate(); }, 3200); }
    };
    priceEl.textContent = fmt(0); shown = 0;
    type();
  };
  const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) { o.disconnect(); start(); } }, { threshold: 0.4 });
  o.observe(demo);
}));

/* ---------- Scrollytelling steps ---------- */
const story = document.querySelector<HTMLElement>('[data-story]');
if (story && hasIO) safe('story', () => {
  const screens = story.querySelectorAll<HTMLElement>('.story-media .screen');
  const steps = story.querySelectorAll<HTMLElement>('.story-steps .step');
  screens[0]?.classList.add('on'); steps[0]?.classList.add('on');
  const so = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const idx = Number((en.target as HTMLElement).dataset.idx);
      steps.forEach((s, i) => s.classList.toggle('on', i === idx));
      screens.forEach((s, i) => s.classList.toggle('on', i === idx));
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach((s) => so.observe(s));
});

/* ---------- Hero particle field: drifting gold dust ---------- */
const canvas = document.getElementById('hero-fx') as HTMLCanvasElement | null;
const ctx = canvas && !reduce && !lowPower ? canvas.getContext('2d') : null;
if (canvas && ctx && hasIO) safe('particles', () => {
  let w = 0, h = 0, dpr = Math.min(devicePixelRatio || 1, 2);
  let mx = -9999, my = -9999, running = true;
  type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; hue: number };
  let ps: P[] = [];
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(110, (w * h) / 11000));
    ps = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: -0.1 - Math.random() * 0.35,
      r: Math.random() * 1.8 + 0.4, a: Math.random() * 0.6 + 0.2, hue: 38 + Math.random() * 14,
    }));
  };
  resize();
  addEventListener('resize', resize, { passive: true });
  canvas.parentElement?.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
  canvas.parentElement?.addEventListener('pointerleave', () => { mx = my = -9999; });
  new IntersectionObserver((e) => { running = e[0].isIntersecting; if (running) requestAnimationFrame(draw); }).observe(canvas);

  function draw() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < ps.length; i++) {
      const p = ps[i];
      const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
      if (d2 < 14000) { const f = (14000 - d2) / 14000; p.vx += (dx / 120) * f * 0.06; p.vy += (dy / 120) * f * 0.06; }
      p.vx *= 0.985; p.vy = p.vy * 0.985 - 0.004;
      p.x += p.vx; p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; p.vy = -0.1 - Math.random() * 0.35; }
      if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue},75%,68%,${p.a})`;
      ctx.shadowColor = `hsla(${p.hue},90%,60%,.9)`;
      ctx.shadowBlur = p.r * 6;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      for (let j = i + 1; j < ps.length; j++) {
        const q = ps[j], ex = p.x - q.x, ey = p.y - q.y, e2 = ex * ex + ey * ey;
        if (e2 < 6400) {
          ctx.shadowBlur = 0;
          ctx.strokeStyle = `rgba(232,192,105,${0.12 * (1 - e2 / 6400)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
});
