import { LINKEDIN_URL, roles, jobs, projects, categories, skills, companies } from './data.js';
import type { ProjectCategory } from './data.js';

/** Find an element by id, failing loudly if the markup changed. */
function $<T extends HTMLElement = HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing #${id}`);
  return el as T;
}

/** Restart a CSS animation by removing and re-adding a class. */
function replay(el: HTMLElement, cls: string): void {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

const reduceMotion: boolean = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Links ---------- */
$<HTMLAnchorElement>('li1').href = LINKEDIN_URL;
$<HTMLAnchorElement>('li2').href = LINKEDIN_URL;

/* ---------- Company ticker ---------- */
{
  const once = companies.map(c => `<span>${c.name}<b>▲</b><i>${c.role}</i></span>`).join('').repeat(3);
  $('ticker').innerHTML = once + once;
}

/* ---------- Market background ---------- */
type Candle = [open: number, close: number, high: number, low: number];

class MarketBackground {
  private readonly ctx: CanvasRenderingContext2D;
  private candles: Candle[] = [];
  private offset = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D not supported');
    this.ctx = ctx;
    let price = 50;
    for (let i = 0; i < 160; i++) {
      const next = price + (Math.random() - 0.45) * 4;
      this.candles.push(MarketBackground.candle(price, next));
      price = next;
    }
    this.resize();
    addEventListener('resize', () => { this.resize(); if (reduceMotion) this.draw(); });
  }

  private static candle(open: number, close: number): Candle {
    return [open, close, Math.max(open, close) + Math.random() * 2, Math.min(open, close) - Math.random() * 2];
  }

  private resize(): void {
    this.canvas.width = innerWidth * devicePixelRatio;
    this.canvas.height = innerHeight * devicePixelRatio;
  }

  start(): void {
    const loop = (): void => { this.draw(); if (!reduceMotion) requestAnimationFrame(loop); };
    loop();
  }

  private draw(): void {
    const { ctx } = this;
    const W = this.canvas.width, H = this.canvas.height, dpr = devicePixelRatio;
    const cw = 22 * dpr, count = Math.ceil(W / cw) + 2;
    ctx.clearRect(0, 0, W, H);

    if (!reduceMotion) this.offset += 0.25 * dpr;
    if (this.offset >= cw) {
      this.offset -= cw;
      const last = this.candles[this.candles.length - 1][1];
      this.candles.push(MarketBackground.candle(last, last + (Math.random() - 0.45) * 4));
      this.candles.shift();
    }

    const visible = this.candles.slice(-count);
    let lo = Infinity, hi = -Infinity;
    for (const c of visible) { lo = Math.min(lo, c[3]); hi = Math.max(hi, c[2]); }
    const y = (v: number): number => H * 0.92 - (v - lo) / (hi - lo || 1) * H * 0.6;

    ctx.strokeStyle = 'rgba(25,230,140,.05)';
    ctx.lineWidth = 1;
    for (let gy = 0; gy < H; gy += 60 * dpr) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

    visible.forEach(([open, close, high, low], i) => {
      const x = i * cw - this.offset;
      const colour = close >= open ? 'rgba(25,230,140,.22)' : 'rgba(255,92,92,.18)';
      ctx.strokeStyle = colour; ctx.fillStyle = colour;
      ctx.beginPath(); ctx.moveTo(x + cw / 2, y(high)); ctx.lineTo(x + cw / 2, y(low)); ctx.stroke();
      const top = y(Math.max(open, close)), bottom = y(Math.min(open, close));
      ctx.fillRect(x + cw * 0.2, top, cw * 0.6, Math.max(2, bottom - top));
    });

    // Smoothed trend line
    ctx.strokeStyle = 'rgba(245,196,81,.35)';
    ctx.lineWidth = 2 * dpr;
    ctx.beginPath();
    let avg = 0;
    visible.forEach(([, close], i) => {
      avg = i ? avg * 0.85 + close * 0.15 : close;
      const x = i * cw - this.offset + cw / 2;
      if (i) ctx.lineTo(x, y(avg)); else ctx.moveTo(x, y(avg));
    });
    ctx.stroke();
  }
}

new MarketBackground($<HTMLCanvasElement>('stars')).start();

/* ---------- Typed tagline ---------- */
function typeLoop(target: HTMLElement, lines: string[]): void {
  if (reduceMotion) { target.textContent = lines[0]; return; }
  let line = 0, chars = 0, deleting = false;
  const tick = (): void => {
    const text = lines[line];
    chars += deleting ? -1 : 1;
    target.textContent = text.slice(0, chars);
    let wait = deleting ? 35 : 70;
    if (!deleting && chars === text.length) { deleting = true; wait = 1600; }
    else if (deleting && chars === 0) { deleting = false; line = (line + 1) % lines.length; wait = 300; }
    setTimeout(tick, wait);
  };
  tick();
}
typeLoop($('typed'), roles);

/* ---------- Experience ---------- */
const tabs = $('tabs'), panel = $('panel');
tabs.innerHTML = jobs
  .map((j, i) => `<button class="tab" role="tab" type="button" data-i="${i}" id="tab-${i}"><b>${j.org}</b>${j.title}</button>`)
  .join('');

function showJob(i: number): void {
  const j = jobs[i];
  replay(panel, 'swap');
  tabs.querySelectorAll<HTMLButtonElement>('.tab').forEach((t, k) => {
    t.classList.toggle('on', k === i);
    t.setAttribute('aria-selected', String(k === i));
  });
  panel.innerHTML = `<h3>${j.title}</h3><p class="muted">${j.org} · ${j.where}</p>
    <ul>${j.pts.map((p, k) => `<li style="animation-delay:${120 + k * 90}ms">${p}</li>`).join('')}</ul>
    <div class="tags">${j.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>`;
}

tabs.addEventListener('click', (e: MouseEvent) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.tab');
  if (b) showJob(Number(b.dataset.i));
});
tabs.addEventListener('keydown', (e: KeyboardEvent) => {
  const step = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key];
  if (!step) return;
  e.preventDefault();
  const current = Number(tabs.querySelector<HTMLButtonElement>('.tab.on')?.dataset.i ?? 0);
  const next = (current + step + jobs.length) % jobs.length;
  showJob(next);
  $(`tab-${next}`).focus();
});
showJob(0);

/* ---------- Projects ---------- */
const chips = $('chips'), cards = $('cards');
chips.innerHTML = (Object.keys(categories) as Array<keyof typeof categories>)
  .map(c => `<button class="chip${c === 'All' ? ' on' : ''}" type="button" data-c="${c}" aria-pressed="${c === 'All'}">${categories[c]}</button>`)
  .join('');
cards.innerHTML = projects.map(p => `<article class="hud card" data-c="${p.cat}">
  <span class="kind">${p.kind}</span>
  <h3>${p.name}${p.badge ? `<span class="badge ${/progress/i.test(p.badge) ? 'wip' : 'win'}">${p.badge}</span>` : ''}</h3>
  <p>${p.desc}</p>
  ${p.demo || p.link ? `<div class="plinks">${p.demo ? `<a class="gh" href="${p.demo}" target="_blank" rel="noopener">Try the live demo →</a>` : ''}${p.link ? `<a class="gh" href="${p.link}" target="_blank" rel="noopener">View on GitHub →</a>` : ''}</div>` : ''}
  <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
</article>`).join('');

chips.addEventListener('click', (e: MouseEvent) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.chip');
  if (!b) return;
  const pick = b.dataset.c as 'All' | ProjectCategory;
  chips.querySelectorAll<HTMLButtonElement>('.chip').forEach(c => {
    const on = c === b;
    c.classList.toggle('on', on);
    c.setAttribute('aria-pressed', String(on));
  });
  cards.querySelectorAll<HTMLElement>('.card').forEach(c => c.classList.toggle('hide', pick !== 'All' && c.dataset.c !== pick));
});

/* ---------- Skills ---------- */
$('matrix').innerHTML = skills
  .map(g => `<div class="hud row"><h3>${g.title}</h3><div class="chips2">${g.items.map(n => `<span class="sk"><b>${n}</b></span>`).join('')}</div></div>`)
  .join('');

/* ---------- Motion ---------- */
function stagger(selector: string, startAt = 0): void {
  document.querySelectorAll<HTMLElement>(selector).forEach(el => {
    el.classList.add('stag');
    const index = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
    el.style.setProperty('--i', String(startAt + index));
  });
}
['.tile', '.card', '.tab', '.row', '.chip', '.edu', '.contact .cta .btn'].forEach(sel => stagger(sel));
stagger('.matrix .sk', 3);

if (!reduceMotion && matchMedia('(hover:hover)').matches) {
  document.querySelectorAll<HTMLElement>('.card, .tile').forEach(el => {
    el.classList.add('tilt');
    el.addEventListener('mousemove', (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${px * 100}%`);
      el.style.setProperty('--my', `${py * 100}%`);
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 7}deg) rotateY(${(px - 0.5) * 9}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
  const glow = $('cursor');
  addEventListener('mousemove', (e: MouseEvent) => { glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; });
}

/* ---------- Page router ---------- */
const pages = Array.from(document.querySelectorAll<HTMLElement>('.page'));
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('nav .links a'));
const scan = $('scan');

function route(): void {
  const name = (location.hash || '#home').slice(1);
  const target = pages.find(p => p.id === name) ?? pages[0];
  pages.forEach(p => p.classList.toggle('active', p === target));
  target.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === `#${target.id}`));
  window.scrollTo(0, 0);
  replay(scan, 'go');
  target.querySelectorAll<HTMLElement>('.stag').forEach(el => {
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  });
}
addEventListener('hashchange', route);
route();
