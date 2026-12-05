// Find overlapping text on every page: for each routed view (all sidebar links), and each Founder tab,
// collect the visible text lines (Range client rects of text nodes) and report pairs from different text nodes
// whose boxes overlap by more than 25% of the smaller one. Also reports text clipped by a fixed-height box.
// Usage: node tools/chk51.js [width] [shotsDir]
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const W = +(process.argv[2] || 1600);
const out = process.argv[3];
const scan = () => {
  const root = [...document.querySelectorAll('main.view')].find(m => !m.hidden);
  const scope = [root, document.querySelector('.topbar, header'), document.querySelector('.side, aside, nav')].filter(Boolean);
  const boxes = [];
  const vis = el => { for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; } return true; };
  const label = el => (el.id ? '#' + el.id : el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''));
  for (const sc of scope) {
    const tw = document.createTreeWalker(sc, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() ? 1 : 2 });
    let n, i = 0;
    while ((n = tw.nextNode())) {
      const el = n.parentElement; if (!el || !vis(el)) continue;
      if (el.closest('.okm-sr,.sr-only,.vh')) continue; // screen-reader-only text
      const dt = el.closest('details'); if (dt && !dt.open && !el.closest('summary')) continue; // collapsed, not painted
      // text inside an opaque sticky row/column is painted over the content scrolled beneath it
      let st = null;
      for (let e = el; e && e !== sc; e = e.parentElement) { const s = getComputedStyle(e); if (s.position === 'sticky' && !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor)) { st = e; break; } }
      const r = document.createRange(); r.selectNodeContents(n);
      // visible area = intersection of all clipping ancestors
      let cl = -1e9, ct = -1e9, cr = 1e9, cb = 1e9;
      for (let e = el; e && e !== document.body; e = e.parentElement) {
        const s = getComputedStyle(e);
        if (s.overflowX !== 'visible' || s.overflowY !== 'visible') { const q = e.getBoundingClientRect(); cl = Math.max(cl, q.left); ct = Math.max(ct, q.top); cr = Math.min(cr, q.right); cb = Math.min(cb, q.bottom); }
      }
      for (const q of r.getClientRects()) {
        const L = Math.max(q.left, cl), T = Math.max(q.top, ct), R = Math.min(q.right, cr), B = Math.min(q.bottom, cb);
        if (R - L > 2 && B - T > 2) boxes.push({ n, el, st, x: L, y: T + scrollY, w: R - L, h: B - T, t: n.nodeValue.trim().slice(0, 30) });
      }
    }
  }
  boxes.sort((a, b) => a.y - b.y);
  const hits = [];
  for (let i = 0; i < boxes.length; i++) {
    const a = boxes[i];
    for (let j = i + 1; j < boxes.length && boxes[j].y < a.y + a.h; j++) {
      const b = boxes[j]; if (a.n === b.n) continue;
      if (!!a.st !== !!b.st) continue;
      const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ix <= 0 || iy <= 0) continue;
      const frac = ix * iy / Math.min(a.w * a.h, b.w * b.h);
      if (frac > 0.25) hits.push(`${label(a.el)} "${a.t}"  X  ${label(b.el)} "${b.t}"  (${Math.round(frac * 100)}%)`);
    }
  }
  // clipped text: element with overflow hidden and fixed height whose text is cut vertically
  const clip = [];
  for (const e of (root ? root.querySelectorAll('*') : [])) {
    if (!e.firstChild || !e.offsetParent) continue;
    const s = getComputedStyle(e);
    if (s.position === 'absolute' && /rect\(0(px)?,? 0(px)?,? 0(px)?,? 0(px)?\)/.test(s.clip) && e.clientWidth <= 1) continue; // screen-reader-only label, hidden on purpose
    if ((s.overflowY === 'hidden' || s.overflow === 'hidden') && e.scrollHeight > e.clientHeight + 2 && s.textOverflow !== 'ellipsis' && !/-webkit-box/.test(s.display) && e.innerText.trim() && e.clientHeight > 0 && e.clientHeight < 200)
      clip.push(`${label(e)} "${e.innerText.trim().slice(0, 30)}" ${e.scrollHeight}>${e.clientHeight}`);
  }
  // tables wider than their scroll box, or spilling out of the view
  const th = t => ((t.querySelector('th') || {}).textContent || '?').trim().slice(0, 20);
  const wide = [...(root ? root.querySelectorAll('table') : [])].filter(t => t.offsetParent).map(t => {
    for (let e = t.parentElement; e && e !== root; e = e.parentElement) {
      if (getComputedStyle(e).overflowX !== 'visible') return e.scrollWidth > e.clientWidth + 1 ? `${th(t)}: ${e.scrollWidth}>${e.clientWidth}` : null;
    }
    return t.getBoundingClientRect().right > root.getBoundingClientRect().right + 1 ? 'spill ' + th(t) : null;
  }).filter(Boolean);
  // controls or text sticking out past the right edge of their card
  const spill = [];
  for (const e of (root ? root.querySelectorAll('input,select,button,a,label,h2,h3,p,span,b') : [])) {
    if (!e.offsetParent || e.closest('table')) continue;
    const card = e.closest('.card,section'); if (!card) continue;
    const r = e.getBoundingClientRect(), cr = card.getBoundingClientRect();
    if (r.width > 0 && r.right > cr.right + 1 && getComputedStyle(card).overflowX === 'visible') spill.push(`${label(e)} "${(e.textContent || e.value || '').trim().slice(0, 20)}" +${Math.round(r.right - cr.right)}px`);
  }
  // tables that scroll vertically inside their own box (all rows should show; the page scrolls instead)
  const vs = [...(root ? root.querySelectorAll('table') : [])].filter(t => t.offsetParent).map(t => {
    for (let e = t.parentElement; e && e !== root; e = e.parentElement) { const s = getComputedStyle(e);
      if (/auto|scroll|hidden/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 2) return `VSCROLL ${th(t)}: ${e.scrollHeight}>${e.clientHeight}`; }
    return null; }).filter(Boolean);
  return { hits: [...new Set(hits)], clip: [...new Set(clip)].filter(c => !c.startsWith('#okw-h')), wide: [...wide, ...new Set(vs), ...[...new Set(spill)].slice(0, 4).map(s => 'SPILL ' + s)] };
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: 900 } });
  await p.goto(file + '#home'); await p.waitForTimeout(300);
  const V = await p.evaluate(() => [...new Set(['home', ...[...document.querySelectorAll('.nav a[data-fv], a[href^="#"]')].map(a => a.dataset.fv || a.getAttribute('href').slice(1)).filter(Boolean)])]);
  const res = {};
  const rec = async (k) => { const r = await p.evaluate(scan); if (r.hits.length || r.clip.length || r.wide.length) { res[k] = r; if (out) await p.screenshot({ path: path.join(out, `chk51-${W}-${k}.png`), fullPage: true }); } };
  let n = 0;
  for (const v of V) {
    if (!/^[a-z][\w-]*$/.test(v)) continue;
    await p.goto(file + '#' + v); await p.waitForTimeout(150);
    const ok = await p.evaluate(v => !!document.getElementById('view-' + v) && !document.getElementById('view-' + v).hidden, v);
    if (!ok) continue;
    n++;
    await rec(v);
    if (v === 'founder') for (const t of await p.$$eval('[data-ftab]', a => a.map(x => x.dataset.ftab))) { await p.click(`[data-ftab="${t}"]`); await p.waitForTimeout(100); await rec('founder~' + t); }
  }
  console.log(JSON.stringify({ width: W, views: n, withIssues: Object.keys(res).length, res }, null, 1));
  await b.close();
})();
