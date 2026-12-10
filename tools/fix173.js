// fix173 (user request 10 Dec 2026): one calendar icon and one calendar popup for every date, month and date-time field in
// MS (all pages, sections, popups), in place of the browser's own calendar. Shared .cal-pop component and --date-icon token.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="cal-pop"') || h.includes('cal-pop')) { console.log('fix173 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix173: ' + m); process.exit(2); } };
const rep1 = (a, b) => { must(h.split(a).length === 2, a.slice(0, 60) + ' x' + (h.split(a).length - 1)); h = h.replace(a, () => b); };
const icon = c => `--date-icon:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23${c}' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='5' width='18' height='16' rx='2'/%3E%3Cpath d='M3 10h18M8 3v4M16 3v4M7.5 14h1M11.5 14h1M15.5 14h1M7.5 17.5h1M11.5 17.5h1'/%3E%3C/svg%3E");`;
rep1('--icon-blue:#2563eb;', '--icon-blue:#2563eb; ' + icon('2563eb'));
must(h.split('--icon-blue:#7aa7ff;').length === 3, 'dark'); h = h.split('--icon-blue:#7aa7ff;').join('--icon-blue:#7aa7ff; ' + icon('7aa7ff'));
// the old icon buttons and the B2B icon go: the icon is now on the field itself
h = h.replace(/<button class="dp-btn"[^>]*><svg class="i"><use href="#cal"\/><\/svg><\/button>/g, '');
h = h.replace(/(<span class="b2b-dtw"><input[^>]*>)<svg class="i ic-s"><use href="#cal"\/><\/svg>/g, '$1');
for (const re of [/^\.dp input\{width:100%;.*\n/m, /^\.dp input::-webkit.*\n/m, /^\.dp-btn.*\n/gm, /^\.b2b-dtw svg\{.*\n/m, /^\.b2b-dtw input::-webkit.*\n/m]) { must(re.test(h), re); h = h.replace(re, re.source.startsWith('^\\.dp input\\{') ? '.dp input{width:100%}\n' : ''); }
const js = /document\.addEventListener\('click', e => \{ const b = e\.target\.closest\('\.dp-btn'\);[^\n]*\n[^\n]*showPicker[^\n]*\n/;
must(js.test(h), 'handler'); const cal = fs.readFileSync(__dirname + '/fix173-cal.js', 'utf8'); h = h.replace(js, () => cal);
must(!h.includes('dp-btn'), 'dp-btn left'); must(!/b2b-dtw"><input[^>]*><svg/.test(h), 'b2b icon left');
const css = `/* ---------- fix173: shared date field icon and calendar popup ---------- */
input:is([type=date],[type=month],[type=datetime-local]){background-image:var(--date-icon) !important;background-repeat:no-repeat !important;background-position:right 11px center !important;background-size:16px 16px !important;padding-right:34px !important}
input:is([type=date],[type=month],[type=datetime-local])::-webkit-calendar-picker-indicator{display:none !important}
input.cal-open{border-color:var(--icon-blue) !important}
.cal-pop{position:fixed;inset:auto;z-index:70;margin:0;width:292px;padding:14px;border:1px solid var(--border);border-radius:var(--r-16);background:var(--surface);color:var(--ink);box-shadow:var(--shadow-pop);overflow:visible;font-family:var(--font)}
.cal-pop[hidden]{display:none}
.cal-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.cal-t{display:inline-flex;align-items:center;gap:4px;height:32px;padding:0 10px;border-radius:var(--r-8);font-size:var(--fs-14);font-weight:var(--fw-semibold);color:var(--heading)}
button.cal-t:hover,.cal-nv:hover{background:var(--pale)}
.cal-t .i{width:14px;height:14px;color:var(--muted)}
.cal-nv{width:32px;height:32px;display:grid;place-items:center;border-radius:var(--r-8);color:var(--sub)}
.cal-nv.l .i{transform:rotate(180deg)}
.cal-nv .i{width:16px;height:16px}
.cal-dow,.cal-g{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}
.cal-dow span{height:28px;display:grid;place-items:center;font-size:var(--fs-11);font-weight:var(--fw-medium);color:var(--muted)}
.cal-c{height:34px;display:grid;place-items:center;border:1px solid transparent;border-radius:var(--r-10);font-size:var(--fs-13);font-weight:var(--fw-medium);color:var(--ink)}
.cal-g.wide{grid-template-columns:repeat(3,1fr);gap:6px}
.cal-g.wide .cal-c{height:46px}
.cal-c.out{color:var(--faint)}
.cal-c:hover:not(:disabled):not(.on){background:var(--pale);color:var(--accent-ink)}
.cal-c.now{border-color:var(--icon-blue);color:var(--icon-blue)}
.cal-c.on{background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:var(--fw-semibold)}
.cal-c:disabled{opacity:.35;cursor:not-allowed}
.cal-pop :focus-visible{outline:2px solid var(--icon-blue);outline-offset:1px;border-radius:var(--r-10)}
.cal-tm{display:flex;align-items:center;gap:6px;margin-top:10px;font-size:var(--fs-12);color:var(--muted)}
.cal-tm span{margin-right:auto}
.cal-tm i{font-style:normal}
.cal-tm select{height:32px;width:64px;padding:0 8px;border:1px solid var(--control-line);border-radius:var(--r-8);background:var(--control-bg);color:var(--control-fg);font:var(--fw-medium) var(--fs-13) var(--font)}
.cal-f{display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}
.cal-lk{height:30px;padding:0 10px;border-radius:var(--r-8);font-size:var(--fs-12);font-weight:var(--fw-semibold);color:var(--icon-blue)}
.cal-lk.q{margin-right:auto;color:var(--muted)}
.cal-lk:hover:not(:disabled){background:var(--pale)}
.cal-lk:disabled{opacity:.45;cursor:default}
`;
rep1('input[type=date]{height:var(--seg-h);min-width:0;width:140px}', 'input[type=date]{height:var(--seg-h);min-width:0;width:162px}');
rep1('.trv-row.r4{grid-template-columns:1fr 1fr 160px 2fr 28px}', '.trv-row.r4{grid-template-columns:1fr minmax(152px,1fr) 160px 2fr 28px}');
rep1('.r4{grid-template-columns:1fr 1fr 160px 2fr}', '.r4{grid-template-columns:1fr minmax(152px,1fr) 160px 2fr}');
const at = h.indexOf('</style>'); h = h.slice(0, at) + css + h.slice(at);
fs.writeFileSync(F, h); console.log('fix173 ok', F);
