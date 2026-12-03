// Design system lint: counts styling that bypasses the tokens. Usage: node tools/ds-lint.js mms-home.html [--max]
// With --max it exits 1 if any count is above the budget in BUDGET (the numbers at the time the design system was set up).
const fs = require('fs'); const s = fs.readFileSync(process.argv[2], 'utf8');
const a = s.indexOf('<style>'), b = s.indexOf('</style>', a); const css = s.slice(a, b); const body = css.slice(css.indexOf('/* ===== END DESIGN TOKENS'));
const html = s.slice(b, s.indexOf('<script>', b)), js = s.slice(s.indexOf('<script>', b));
const n = (t, re) => (t.match(re) || []).length;
const hex = [...body.matchAll(/([a-z-]+):[^;{}]*?(#[0-9a-fA-F]{3,6})\b/g)].filter(m => !/url\(/.test(m[0]));
const out = {
  'font-size in px': n(body, /font-size:\d[\d.]*px/g), 'font-weight as number': n(body, /font-weight:\d{3}/g), 'font shorthand in px': n(body, /font:\d{3} \d[\d.]*px/g),
  'border-radius in px': n(body, /border-radius:\d+px[;}]/g), 'hex colours in CSS': hex.length, 'distinct hex colours': new Set(hex.map(m => m[2].toLowerCase())).size,
  'rgba() in CSS': n(body, /rgba\(/g), '!important': n(body, /!important/g), 'inline style attributes (HTML)': n(html, / style="/g), 'inline style attributes (JS templates)': n(js, /style="/g),
  'hex colours in JS': n(js, /'#[0-9a-fA-F]{6}'/g), 'toast copies': n(js, /const say = m =>/g), 'rules scoped to one page (#view-…)': n(body, /(^|[},])\s*(main)?#view-[\w-]+/gm) };
const BUDGET = { 'font-size in px': 0, 'font-weight as number': 0, 'font shorthand in px': 0, 'border-radius in px': 0, 'hex colours in JS': 0, 'toast copies': 0 };
console.log(JSON.stringify(out, null, 1));
if (process.argv.includes('--max')) { const over = Object.keys(BUDGET).filter(k => out[k] > BUDGET[k]); if (over.length) { console.error('Over budget: ' + over.join(', ')); process.exit(1); } }
