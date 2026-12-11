import { LINKEDIN_URL, roles, jobs, projects, categories, skills, companies, variants } from './data.js';
/** Find an element by id, failing loudly if the markup changed. */
function $(id) {
    const el = document.getElementById(id);
    if (!el)
        throw new Error(`Missing #${id}`);
    return el;
}
/** Restart a CSS animation by removing and re-adding a class. */
function replay(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
}
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- Site variant (set in index.html from the address) ---------- */
const variant = document.documentElement.dataset.skin === 'fintech' ? 'fintech' : 'lab';
const content = variants[variant];
$('lead').textContent = content.lead;
content.labels.forEach((label, i) => { $(`ol${i + 1}`).textContent = label; });
/* ---------- Links ---------- */
$('li1').href = LINKEDIN_URL;
$('li2').href = LINKEDIN_URL;
/* ---------- Company ticker ---------- */
{
    const once = companies.map(c => `<span>${c.name}<b>${content.tickerMark}</b><i>${c.role}</i></span>`).join('').repeat(3);
    $('ticker').innerHTML = once + once;
}
class LabBackground {
    /** Pass a market layer to draw candlesticks in place of the scatter plot. */
    constructor(canvas, market) {
        this.canvas = canvas;
        this.market = market;
        this.t = 0;
        this.points = [];
        const ctx = canvas.getContext('2d');
        if (!ctx)
            throw new Error('Canvas 2D not supported');
        this.ctx = ctx;
        // Noisy linear data for the scatter plot and its fitted line
        for (let i = 0; i < 70; i++) {
            const x = Math.random();
            this.points.push({ x, y: 0.25 + 0.5 * x + (Math.random() - 0.5) * 0.22 });
        }
        this.resize();
        addEventListener('resize', () => { this.resize(); if (reduceMotion)
            this.draw(); });
    }
    resize() {
        this.canvas.width = innerWidth * devicePixelRatio;
        this.canvas.height = innerHeight * devicePixelRatio;
    }
    start() {
        const loop = () => { this.draw(); if (!reduceMotion)
            requestAnimationFrame(loop); };
        loop();
    }
    /** Least-squares fit of the scatter points. */
    fit() {
        const n = this.points.length;
        const mx = this.points.reduce((s, p) => s + p.x, 0) / n;
        const my = this.points.reduce((s, p) => s + p.y, 0) / n;
        let num = 0, den = 0;
        for (const p of this.points) {
            num += (p.x - mx) * (p.y - my);
            den += (p.x - mx) ** 2;
        }
        const slope = num / (den || 1);
        return { slope, intercept: my - slope * mx };
    }
    draw() {
        const { ctx } = this;
        const W = this.canvas.width, H = this.canvas.height, dpr = devicePixelRatio;
        if (!reduceMotion)
            this.t += 0.012;
        ctx.clearRect(0, 0, W, H);
        // Engineering graph paper: minor and major grid lines
        const minor = 24 * dpr, major = minor * 5;
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(56,214,255,.035)';
        ctx.beginPath();
        for (let x = 0; x < W; x += minor) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, H);
        }
        for (let y = 0; y < H; y += minor) {
            ctx.moveTo(0, y);
            ctx.lineTo(W, y);
        }
        ctx.stroke();
        ctx.strokeStyle = 'rgba(56,214,255,.07)';
        ctx.beginPath();
        for (let x = 0; x < W; x += major) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, H);
        }
        for (let y = 0; y < H; y += major) {
            ctx.moveTo(0, y);
            ctx.lineTo(W, y);
        }
        ctx.stroke();
        // Finance layer: candlestick chart over the engineering grid
        if (this.market)
            this.market.draw(false);
        // Live sensor trace, like an oscilloscope, across the lower third
        const base = H * 0.78, amp = H * 0.06;
        ctx.strokeStyle = 'rgba(56,214,255,.32)';
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 4 * dpr) {
            const u = x / W * 14 + this.t * 3;
            const y = base - amp * (Math.sin(u) * 0.7 + Math.sin(u * 2.7 + 1.3) * 0.25 + Math.sin(u * 7.1) * 0.05);
            if (x)
                ctx.lineTo(x, y);
            else
                ctx.moveTo(x, y);
        }
        ctx.stroke();
        // Scanning cursor on the trace
        const sx = ((this.t * 0.08) % 1) * W;
        ctx.strokeStyle = 'rgba(255,168,46,.25)';
        ctx.lineWidth = 1 * dpr;
        ctx.beginPath();
        ctx.moveTo(sx, base - amp * 1.6);
        ctx.lineTo(sx, base + amp * 1.6);
        ctx.stroke();
        // Scatter plot with a regression line in the upper right (engineering-only view)
        if (this.market)
            return;
        const px = W * 0.72, py = H * 0.1, pw = W * 0.25, ph = H * 0.26;
        const toX = (v) => px + v * pw;
        const toY = (v) => py + (1 - v) * ph;
        this.points.forEach((p, i) => {
            const wobble = reduceMotion ? 0 : Math.sin(this.t * 2 + i) * 0.004;
            ctx.fillStyle = 'rgba(56,214,255,.28)';
            ctx.beginPath();
            ctx.arc(toX(p.x), toY(p.y + wobble), 2.2 * dpr, 0, Math.PI * 2);
            ctx.fill();
        });
        const { slope, intercept } = this.fit();
        const reveal = reduceMotion ? 1 : Math.min(1, (this.t % 8) / 2);
        ctx.strokeStyle = 'rgba(255,168,46,.45)';
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(intercept));
        ctx.lineTo(toX(reveal), toY(intercept + slope * reveal));
        ctx.stroke();
    }
}
class MarketBackground {
    constructor(canvas, standalone = true) {
        this.canvas = canvas;
        this.candles = [];
        this.offset = 0;
        const ctx = canvas.getContext('2d');
        if (!ctx)
            throw new Error('Canvas 2D not supported');
        this.ctx = ctx;
        let price = 50;
        for (let i = 0; i < 160; i++) {
            const next = price + (Math.random() - 0.45) * 4;
            this.candles.push(MarketBackground.candle(price, next));
            price = next;
        }
        if (standalone) {
            this.resize();
            addEventListener('resize', () => { this.resize(); if (reduceMotion)
                this.draw(); });
        }
    }
    static candle(open, close) {
        return [open, close, Math.max(open, close) + Math.random() * 2, Math.min(open, close) - Math.random() * 2];
    }
    resize() {
        this.canvas.width = innerWidth * devicePixelRatio;
        this.canvas.height = innerHeight * devicePixelRatio;
    }
    start() {
        const loop = () => { this.draw(); if (!reduceMotion)
            requestAnimationFrame(loop); };
        loop();
    }
    draw(clear = true) {
        const { ctx } = this;
        const W = this.canvas.width, H = this.canvas.height, dpr = devicePixelRatio;
        const cw = 22 * dpr, count = Math.ceil(W / cw) + 2;
        if (clear)
            ctx.clearRect(0, 0, W, H);
        if (!reduceMotion)
            this.offset += 0.25 * dpr;
        if (this.offset >= cw) {
            this.offset -= cw;
            const last = this.candles[this.candles.length - 1][1];
            this.candles.push(MarketBackground.candle(last, last + (Math.random() - 0.45) * 4));
            this.candles.shift();
        }
        const visible = this.candles.slice(-count);
        let lo = Infinity, hi = -Infinity;
        for (const c of visible) {
            lo = Math.min(lo, c[3]);
            hi = Math.max(hi, c[2]);
        }
        const y = (v) => H * 0.92 - (v - lo) / (hi - lo || 1) * H * 0.6;
        ctx.strokeStyle = 'rgba(25,230,140,.05)';
        ctx.lineWidth = 1;
        for (let gy = 0; gy < H; gy += 60 * dpr) {
            ctx.beginPath();
            ctx.moveTo(0, gy);
            ctx.lineTo(W, gy);
            ctx.stroke();
        }
        // Candlesticks only on the standalone market view; the layered view keeps just the trend line
        if (clear)
            visible.forEach(([open, close, high, low], i) => {
                const x = i * cw - this.offset;
                const colour = close >= open ? 'rgba(25,230,140,.22)' : 'rgba(255,92,92,.18)';
                ctx.strokeStyle = colour;
                ctx.fillStyle = colour;
                ctx.beginPath();
                ctx.moveTo(x + cw / 2, y(high));
                ctx.lineTo(x + cw / 2, y(low));
                ctx.stroke();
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
            if (i)
                ctx.lineTo(x, y(avg));
            else
                ctx.moveTo(x, y(avg));
        });
        ctx.stroke();
    }
}
const canvas = $('stars');
// Vercel address: engineering grid and sensor trace with a finance candlestick layer
if (variant === 'fintech')
    new LabBackground(canvas, new MarketBackground(canvas, false)).start();
else
    new LabBackground(canvas).start();
/* ---------- Typed tagline ---------- */
function typeLoop(target, lines) {
    if (reduceMotion) {
        target.textContent = lines[0];
        return;
    }
    let line = 0, chars = 0, deleting = false;
    const tick = () => {
        const text = lines[line];
        chars += deleting ? -1 : 1;
        target.textContent = text.slice(0, chars);
        let wait = deleting ? 35 : 70;
        if (!deleting && chars === text.length) {
            deleting = true;
            wait = 1600;
        }
        else if (deleting && chars === 0) {
            deleting = false;
            line = (line + 1) % lines.length;
            wait = 300;
        }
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
function showJob(i) {
    const j = jobs[i];
    replay(panel, 'swap');
    tabs.querySelectorAll('.tab').forEach((t, k) => {
        t.classList.toggle('on', k === i);
        t.setAttribute('aria-selected', String(k === i));
    });
    panel.innerHTML = `<h3>${j.title}</h3><p class="muted">${j.org} · ${j.where}</p>
    <ul>${j.pts.map((p, k) => `<li style="animation-delay:${120 + k * 90}ms">${p}</li>`).join('')}</ul>
    <div class="tags">${j.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>`;
}
tabs.addEventListener('click', (e) => {
    const b = e.target.closest('.tab');
    if (b)
        showJob(Number(b.dataset.i));
});
tabs.addEventListener('keydown', (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step)
        return;
    e.preventDefault();
    const current = Number(tabs.querySelector('.tab.on')?.dataset.i ?? 0);
    const next = (current + step + jobs.length) % jobs.length;
    showJob(next);
    $(`tab-${next}`).focus();
});
showJob(0);
/* ---------- Projects ---------- */
const chips = $('chips'), cards = $('cards');
chips.innerHTML = Object.keys(categories)
    .map(c => `<button class="chip${c === 'All' ? ' on' : ''}" type="button" data-c="${c}" aria-pressed="${c === 'All'}">${categories[c]}</button>`)
    .join('');
cards.innerHTML = projects.map(p => `<article class="hud card" data-c="${p.cat}">
  <span class="kind">${p.kind}</span>
  <h3>${p.name}${p.badge ? `<span class="badge ${/progress/i.test(p.badge) ? 'wip' : 'win'}">${p.badge}</span>` : ''}</h3>
  <p>${p.desc}</p>
  ${p.demo || p.link ? `<div class="plinks">${p.demo ? `<a class="gh" href="${p.demo}" target="_blank" rel="noopener">Try the live demo →</a>` : ''}${p.link ? `<a class="gh" href="${p.link}" target="_blank" rel="noopener">View on GitHub →</a>` : ''}</div>` : ''}
  <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
</article>`).join('');
chips.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b)
        return;
    const pick = b.dataset.c;
    chips.querySelectorAll('.chip').forEach(c => {
        const on = c === b;
        c.classList.toggle('on', on);
        c.setAttribute('aria-pressed', String(on));
    });
    cards.querySelectorAll('.card').forEach(c => c.classList.toggle('hide', pick !== 'All' && c.dataset.c !== pick));
});
/* ---------- Skills ---------- */
$('matrix').innerHTML = skills
    .map(g => `<div class="hud row"><h3>${g.title}</h3><div class="chips2">${g.items.map(n => `<span class="sk"><b>${n}</b></span>`).join('')}</div></div>`)
    .join('');
/* ---------- Motion ---------- */
function stagger(selector, startAt = 0) {
    document.querySelectorAll(selector).forEach(el => {
        el.classList.add('stag');
        const index = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
        el.style.setProperty('--i', String(startAt + index));
    });
}
['.tile', '.card', '.tab', '.row', '.chip', '.edu', '.contact .cta .btn'].forEach(sel => stagger(sel));
stagger('.matrix .sk', 3);
if (!reduceMotion && matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.card, .tile').forEach(el => {
        el.classList.add('tilt');
        el.addEventListener('mousemove', (e) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
            el.style.setProperty('--mx', `${px * 100}%`);
            el.style.setProperty('--my', `${py * 100}%`);
            el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 7}deg) rotateY(${(px - 0.5) * 9}deg) translateY(-4px)`;
        });
        el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
    const glow = $('cursor');
    addEventListener('mousemove', (e) => { glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; });
}
/* ---------- Page router ---------- */
const pages = Array.from(document.querySelectorAll('.page'));
const navLinks = Array.from(document.querySelectorAll('nav .links a'));
const scan = $('scan');
function route() {
    const name = (location.hash || '#home').slice(1);
    const target = pages.find(p => p.id === name) ?? pages[0];
    pages.forEach(p => p.classList.toggle('active', p === target));
    target.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === `#${target.id}`));
    window.scrollTo(0, 0);
    replay(scan, 'go');
    target.querySelectorAll('.stag').forEach(el => {
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = '';
    });
}
addEventListener('hashchange', route);
route();
