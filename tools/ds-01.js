// Design system step 1: centralise the mockup's styling in design tokens, with NO visual change.
//  - adds a DESIGN TOKENS block (type scale, weights, radius, shadows, states, chart palette, component tokens);
//  - replaces hard-coded font sizes / weights / radii / repeated colours in the <style> block with those tokens;
//  - points the core shared component rules (table, buttons, fields, card, chip, toast...) at component tokens;
//  - one shared toast helper (MS.toast) instead of 15 copies; category colours in JS read from tokens.
// Usage: node tools/ds-01.js mms-home.html   (prints a report; refuses to run twice)
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* ===== DESIGN TOKENS')) { console.error('already applied'); process.exit(1); }
const a = s.indexOf('<style>'), b = s.indexOf('</style>', a); if (a < 0 || b < 0) throw new Error('style block');
let css = s.slice(a + 7, b); const R = {};
const count = (k, n = 1) => R[k] = (R[k] || 0) + n;

// keep the three theme blocks (and anything before them) untouched
const cut = css.indexOf('*{box-sizing:border-box}'); if (cut < 0) throw new Error('reset anchor');
let head = css.slice(0, cut), body = css.slice(cut);

const fsTok = v => '--fs-' + String(v).replace('.', '-');
const sizes = new Set(), radii = new Set();
const FW = { 400: '--fw-regular', 500: '--fw-medium', 600: '--fw-semibold', 700: '--fw-bold', 800: '--fw-extrabold' };

// 1. type
body = body.replace(/font-size:(\d+(?:\.\d+)?)px/g, (m, v) => { sizes.add(v); count('font-size'); return `font-size:var(${fsTok(v)})`; });
body = body.replace(/font-weight:(400|500|600|700|800)\b/g, (m, v) => { count('font-weight'); return `font-weight:var(${FW[v]})`; });
body = body.replace(/font:(400|500|600|700|800) (\d+(?:\.\d+)?)px(\/[\d.]+)? var\(--font\)/g, (m, w, v, lh) => { sizes.add(v); count('font shorthand'); return `font:var(${FW[w]}) var(${fsTok(v)})${lh || ''} var(--font)`; });
// 2. radius (single value only)
body = body.replace(/border-radius:(\d+)px(?=[;}])/g, (m, v) => { count('border-radius'); if (v === '999' || v === '99') return 'border-radius:var(--r-pill)'; radii.add(v); return `border-radius:var(--r-${v})`; });
body = body.replace(/border-radius:50%(?=[;}])/g, () => { count('border-radius'); return 'border-radius:var(--r-round)'; });
// 3. repeated colour literals
body = body.replace(/([;{]color:)#fff\b/g, (m, p) => { count('colour'); return p + 'var(--on-accent)'; });
body = body.replace(/(background(?:-color)?:)#fff(?=[;} ])/g, (m, p) => { count('colour'); return p + 'var(--white)'; });
for (const [hex, tok] of [['#132a57', '--accent-hover'], ['#cbd5e1', '--border-strong'], ['#bfd0ea', '--accent-line']])
  body = body.replace(new RegExp(hex + '\\b', 'gi'), () => { count('colour'); return `var(${tok})`; });
// 4. shadows
for (const [lit, tok] of [['0 1px 2px rgba(15,23,42,.08)', '--shadow-xs'], ['0 8px 24px rgba(15,23,42,.18)', '--shadow-pop'], ['0 20px 60px rgba(0,0,0,.35)', '--shadow-modal'], ['0 12px 28px rgba(15,23,42,.14)', '--shadow-menu']])
  body = body.split('box-shadow:' + lit).map((x, i, arr) => { if (i < arr.length - 1) count('shadow'); return x; }).join(`box-shadow:var(${tok})`);
// 5. charts: grid, axis text and series colours, in chart rules only
body = body.split('\n').map(line => {
  if (!/^[^{]*(svg |-chart |#donut |\.spark|\.ha-fr|\.ha-r )/.test(line)) return line;
  return line.replace(/^([^{]*)\{([^}]*)\}/, (m, sel, decl) => {
    let d = decl;
    if (/\.grid\b|\.vline\b/.test(sel)) d = d.replace('stroke:var(--border)', () => (count('chart'), 'stroke:var(--chart-grid)')).replace('stroke:var(--faint)', () => (count('chart'), 'stroke:var(--chart-guide)'));
    else if (/\.ax\b|\.mx\b|\.val\b|\.ax-t\b/.test(sel) && !/strong|\.in\b/.test(sel)) d = d.replace('fill:var(--muted)', () => (count('chart'), 'fill:var(--chart-axis)'));
    else d = d.replace(/(fill|stroke):var\(--icon-blue\)/g, (x, p) => (count('chart'), `${p}:var(--chart-1)`)).replace(/(fill|stroke):var\(--muted\)/g, (x, p) => /\.ln\b|\.dt\b|\.l-|\.a-/.test(sel) ? (count('chart'), `${p}:var(--chart-2)`) : x)
      .replace(/(fill|stroke):var\(--act-fg\)/g, (x, p) => (count('chart'), `${p}:var(--chart-neg)`)).replace(/(fill|stroke):var\(--accent\)/g, (x, p) => (count('chart'), `${p}:var(--chart-3)`));
    return `${sel}{${d}}`; });
}).join('\n');
// 6. core shared components -> component tokens (each must match exactly once)
const comp = (from, to, what) => { const parts = body.split(from); if (parts.length < 2) throw new Error('component rule: ' + what); body = parts.join(to); count('component rule', parts.length - 1); };
comp('th{background:var(--surface-2);text-align:left;text-transform:uppercase;font-size:var(--fs-10);font-weight:var(--fw-semibold);letter-spacing:.06em;color:var(--muted);padding:10px 12px;',
     'th{background:var(--table-head-bg);text-align:left;text-transform:uppercase;font-size:var(--table-head-size);font-weight:var(--table-head-weight);letter-spacing:.06em;color:var(--table-head-fg);padding:var(--table-head-pad-y) var(--table-pad-x);', 'th');
comp('td{padding:12px;border-bottom:1px solid var(--line);font-size:var(--fs-13);color:var(--ink);', 'td{padding:var(--table-pad-y) var(--table-pad-x);border-bottom:1px solid var(--table-line);font-size:var(--table-cell-size);color:var(--table-cell-fg);', 'td');
comp('tbody tr:hover td{background:var(--surface-2)}', 'tbody tr:hover td{background:var(--table-row-hover)}', 'row hover');
comp('table.compact td{padding-top:10px;padding-bottom:10px}', 'table.compact td{padding-top:var(--table-compact-pad-y);padding-bottom:var(--table-compact-pad-y)}', 'compact');
comp('.tbl-wrap{border:1px solid var(--border);border-radius:var(--r-12);', '.tbl-wrap{border:1px solid var(--border);border-radius:var(--table-radius);', 'tbl-wrap');
comp('.btn-solid{display:inline-flex;align-items:center;height:32px;padding:0 14px;border-radius:var(--r-pill);background:var(--accent);color:var(--on-accent);font-size:var(--fs-12);font-weight:var(--fw-semibold)}',
     '.btn-solid{display:inline-flex;align-items:center;height:var(--btn-h);padding:0 var(--btn-pad-x);border-radius:var(--btn-radius);background:var(--btn-solid-bg);color:var(--btn-solid-fg);font-size:var(--btn-size);font-weight:var(--btn-weight)}', 'btn-solid');
comp('.btn-ghost{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 14px;border:1px solid var(--accent-ink);color:var(--accent-ink);border-radius:var(--r-pill);font-size:var(--fs-12);font-weight:var(--fw-semibold)}',
     '.btn-ghost{display:inline-flex;align-items:center;gap:6px;height:var(--btn-h);padding:0 var(--btn-pad-x);border:1px solid var(--btn-ghost-line);color:var(--btn-ghost-fg);border-radius:var(--btn-radius);font-size:var(--btn-size);font-weight:var(--btn-weight)}', 'btn-ghost');
comp('.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-16);box-shadow:var(--shadow)}', '.card{background:var(--card-bg);border:1px solid var(--card-line);border-radius:var(--card-radius);box-shadow:var(--card-shadow)}', 'card');
comp('.panel{padding:24px;border-radius:var(--r-24);', '.panel{padding:var(--panel-pad);border-radius:var(--panel-radius);', 'panel');
comp('.chip{display:inline-flex;align-items:center;gap:6px;padding:3px 10px 3px 8px;border-radius:var(--r-pill);font-size:var(--fs-11);font-weight:var(--fw-semibold);', '.chip{display:inline-flex;align-items:center;gap:6px;padding:3px 10px 3px 8px;border-radius:var(--chip-radius);font-size:var(--chip-size);font-weight:var(--chip-weight);', 'chip');
comp('.fld{display:flex;flex-direction:column;gap:6px;font-size:var(--fs-12);font-weight:var(--fw-medium);color:var(--muted)}', '.fld{display:flex;flex-direction:column;gap:6px;font-size:var(--label-size);font-weight:var(--label-weight);color:var(--label-fg)}', 'fld');
comp('.fld select,.fld input{height:40px;padding:0 12px;border:1px solid var(--border);border-radius:var(--r-10);background:var(--surface);font:var(--fw-medium) var(--fs-13) var(--font);color:var(--ink)}',
     '.fld select,.fld input{height:var(--control-h);padding:0 var(--control-pad-x);border:1px solid var(--control-line);border-radius:var(--control-radius);background:var(--control-bg);font:var(--control-weight) var(--control-size) var(--font);color:var(--control-fg)}', 'control');
comp('.f-head h1{margin:0;font-size:var(--fs-24);font-weight:var(--fw-extrabold);color:var(--heading)}', '.f-head h1{margin:0;font-size:var(--page-title-size);font-weight:var(--page-title-weight);color:var(--heading)}', 'page title');
comp('.mt-note{margin:0;font-size:var(--fs-12);font-weight:var(--fw-medium);color:var(--muted)}', '.mt-note{margin:0;font-size:var(--helper-size);font-weight:var(--fw-medium);color:var(--helper-fg)}', 'helper');
comp('.mt-empty{padding:18px;border:1px dashed var(--border);border-radius:var(--r-12);text-align:center;font-size:var(--fs-13);color:var(--muted)}', '.mt-empty{padding:var(--empty-pad);border:1px dashed var(--border);border-radius:var(--r-12);text-align:center;font-size:var(--empty-size);color:var(--empty-fg)}', 'empty state');

// tokens block
const num = v => parseFloat(v);
const tokens = `/* ===== DESIGN TOKENS (single source of truth; documented in docs/design-system/DESIGN_SYSTEM.md) =====
   Colour tokens for the light and dark themes are in the three theme blocks above. Everything below is theme-independent
   unless it points at a theme token. Change a value here and every page follows. */
:root{
  /* type scale (px) */
  ${[...sizes].sort((x, y) => num(x) - num(y)).map(v => `${fsTok(v)}:${v}px;`).join(' ')}
  /* weights */
  --fw-regular:400; --fw-medium:500; --fw-semibold:600; --fw-bold:700; --fw-extrabold:800;
  /* radius */
  ${[...radii].sort((x, y) => x - y).map(v => `--r-${v}:${v}px;`).join(' ')} --r-pill:999px; --r-round:50%;
  /* fixed colours and states */
  --white:#fff; --accent-hover:#132a57; --accent-line:#bfd0ea; --border-strong:#cbd5e1;
  /* shadows (the card shadow --shadow is a theme token) */
  --shadow-xs:0 1px 2px rgba(15,23,42,.08); --shadow-menu:0 12px 28px rgba(15,23,42,.14); --shadow-pop:0 8px 24px rgba(15,23,42,.18); --shadow-modal:0 20px 60px rgba(0,0,0,.35);
  /* charts */
  --chart-grid:var(--border); --chart-guide:var(--faint); --chart-axis:var(--muted);
  --chart-1:var(--icon-blue); --chart-2:var(--muted); --chart-3:var(--accent); --chart-neg:var(--act-fg);
  --cat-1:#7c3aed; --cat-2:#f59e0b; --cat-3:#eab308; --cat-4:#14b8a6; --cat-5:#6366f1; --cat-6:#f97316;
  /* components */
  --page-title-size:var(--fs-24); --page-title-weight:var(--fw-extrabold);
  --helper-size:var(--fs-12); --helper-fg:var(--muted);
  --table-head-bg:var(--surface-2); --table-head-fg:var(--muted); --table-head-size:var(--fs-10); --table-head-weight:var(--fw-semibold); --table-head-pad-y:10px;
  --table-cell-size:var(--fs-13); --table-cell-fg:var(--ink); --table-pad-x:12px; --table-pad-y:12px; --table-compact-pad-y:10px; --table-line:var(--line); --table-row-hover:var(--surface-2); --table-radius:var(--r-12);
  --btn-h:32px; --btn-pad-x:14px; --btn-radius:var(--r-pill); --btn-size:var(--fs-12); --btn-weight:var(--fw-semibold);
  --btn-solid-bg:var(--accent); --btn-solid-fg:var(--on-accent); --btn-ghost-fg:var(--accent-ink); --btn-ghost-line:var(--accent-ink);
  --control-h:40px; --control-pad-x:12px; --control-radius:var(--r-10); --control-line:var(--border); --control-bg:var(--surface); --control-fg:var(--ink); --control-size:var(--fs-13); --control-weight:var(--fw-medium);
  --label-size:var(--fs-12); --label-weight:var(--fw-medium); --label-fg:var(--muted);
  --card-bg:var(--surface); --card-line:var(--border); --card-radius:var(--r-16); --card-shadow:var(--shadow); --panel-pad:24px; --panel-radius:var(--r-24);
  --chip-radius:var(--r-pill); --chip-size:var(--fs-11); --chip-weight:var(--fw-semibold);
  --empty-pad:18px; --empty-size:var(--fs-13); --empty-fg:var(--muted);
}
/* ===== END DESIGN TOKENS ===== */

`;
css = head + tokens + body;
s = s.slice(0, a + 7) + css + s.slice(b);

// JS: one toast helper, category colours from tokens
const A = "const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }\n    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };";
const B = A.replace("$('#toast')", "document.getElementById('toast')");
for (const body2 of [A, B]) { const parts = s.split(body2); count('toast copies removed', parts.length - 1); s = parts.join('const say = MS.toast;'); }
const sa = s.indexOf('<script>', b); if (sa < 0) throw new Error('script');
s = s.slice(0, sa + 8) + `
/* ===== Shared UI helpers (design system): use these instead of page-level copies ===== */
window.MS = {
  esc: s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
  toast: m => { let t = document.getElementById('toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = '<span>' + MS.esc(m) + '</span>'; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); }
};
` + s.slice(sa + 8);
for (const [hex, tok] of [['#7c3aed', '--cat-1'], ['#f59e0b', '--cat-2'], ['#eab308', '--cat-3'], ['#14b8a6', '--cat-4'], ['#6366f1', '--cat-5'], ['#f97316', '--cat-6']])
  s = s.replace(new RegExp(`'${hex}'`, 'g'), () => (count('JS category colour'), `'var(${tok})'`));
fs.writeFileSync(file, s);
console.log(JSON.stringify({ replaced: R, sizes: [...sizes].length, radii: [...radii].length }, null, 1));
