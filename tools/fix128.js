// fix128: Audit Overview as a real overview (user request 7 Dec 2026): figures, lists and bar charts built only from
// what the Audit section already holds (the 10 audits captured from live, live's empty action points and risk
// assessment for Head Office, and the 115 risk points on Risk Template). Replaces the page-guide cards from fix127.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="au-dash"')) { console.log('fix128 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix128: ' + m); process.exit(2); } };

// ---------- data already in the section ----------
// property, date, status, score, pass, fail, NA (as on All audits)
const AU = [['Rishikesh Select', '10 Nov', 'Draft', 64.47, 176, 97, 38], ['Goa Luxuria', '10 Nov', 'Draft', null, 0, 0, 0], ['Goa Luxuria', '27 Oct', 'Submitted', 58.42, 163, 116, 32], ['Nainital Select', '28 Sep', 'Submitted', 51.79, 130, 121, 60],
  ['Rishikesh Riverside', '11 Aug', 'Submitted', 47.47, 122, 135, 54], ['Rishikesh Select Mohanchatti', '6 Aug', 'Submitted', 58.49, 155, 110, 46], ['Udaipur Luxuria', '2 Jul', 'Submitted', 64.71, 154, 84, 73],
  ['Udaipur Select Haridasji', '1 Jul', 'Submitted', 62.26, 160, 97, 54], ['Udaipur Verandah', '30 Jun', 'Submitted', 65.91, 174, 90, 47], ['Jaipur Hostel', '18 May', 'Submitted', 60, 186, 124, 61]];
// check these match the All audits page
const allV = h.slice(h.indexOf('id="view-au-all"'), h.indexOf('</main>', h.indexOf('id="view-au-all"')));
AU.forEach(r => must(allV.includes(`<td>${r[0]}</td><td class="num">${r[1]}</td>`), 'audit row ' + r[0] + ' ' + r[1]));
const sub = AU.filter(r => r[2] === 'Submitted'), drafts = AU.filter(r => r[2] === 'Draft');
const avg = sub.reduce((a, r) => a + r[3], 0) / sub.length;
const low = sub.reduce((a, r) => r[3] < a[3] ? r : a), high = sub.reduce((a, r) => r[3] > a[3] ? r : a);
const pct = n => (Math.round(n * 100) / 100) + '%';

// risk points per bank and per parameter, read from the Risk Template page
const rtV = h.slice(h.indexOf('id="view-au-rt"'), h.indexOf('</main>', h.indexOf('id="view-au-rt"')));
const banks = [...rtV.matchAll(/data-fn-k="rb(\d+)"[^>]*>(.*?) <span class="au-n">(\d+)<\/span>/g)].map(m => [m[2], +m[3]]);
must(banks.length === 12 && banks.reduce((a, b) => a + b[1], 0) === 115, 'banks');
const par = { Operational: 0, Financial: 0, Compliance: 0 };
[...rtV.matchAll(/<span class="chip (?:blue|watch|na) nodot">(Operational|Financial|Compliance)<\/span>/g)].forEach(m => par[m[1]]++);
must(par.Operational + par.Financial + par.Compliance === 115, 'parameters');

// ---------- markup ----------
const card = (title, note, inner, link) => `        <section class="card panel">\n          <div class="mod-h"><div><h3>${title}</h3>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${link ? `<div class="hlp-ctl"><a class="link" href="${link[0]}">${link[1]} &#8594;</a></div>` : ''}</div>\n${inner}        </section>\n`;
const bars = (rows, max, fmt) => `          <div class="opx-bars au-bars">${rows.map(([l, v, sub2]) => `<div><span title="${l}${sub2 ? ' · ' + sub2 : ''}">${l}${sub2 ? `<small>${sub2}</small>` : ''}</span><div class="hbar">${v ? `<span style="width:${(v / max * 100).toFixed(1)}%"></span>` : ''}</div><b class="num">${fmt(v)}</b></div>`).join('')}</div>\n`;
const kp = `      <div class="hlp-kpis card">${[
  ['Audits', '10', `${sub.length} submitted · ${drafts.length} draft`],
  ['Average score', pct(avg), `across ${sub.length} submitted audits`],
  ['Lowest score', pct(low[3]), `${low[0]}, ${low[1]}`, 'bad'],
  ['Open action points', '0', 'for the chosen property'],
  ['Risk points', '115', 'in 12 banks'],
].map(([k, v, e, c]) => `<div><small>${k}</small><b class="num${c ? ' ' + c : ''}">${v}</b><em>${e}</em></div>`).join('')}</div>\n`;

const scores = card('Audit scores', 'Submitted audits, highest score first.', bars([...sub].sort((a, b) => b[3] - a[3]).map(r => [r[0], r[3], r[1]]), 100, pct), ['#au-all', 'All audits']);
const stk = r => { const t = r[4] + r[5] + r[6]; return t ? `<div class="au-stk" role="img" aria-label="${r[4]} pass, ${r[5]} fail, ${r[6]} NA"><span class="p" style="width:${(r[4] / t * 100).toFixed(1)}%"></span><span class="f" style="width:${(r[5] / t * 100).toFixed(1)}%"></span><span class="n" style="width:${(r[6] / t * 100).toFixed(1)}%"></span></div>` : '<span class="mt-note">No answers yet</span>'; };
const results = card('Pass, fail and NA by audit', 'Share of checklist answers in each audit, latest first.', `          <div class="au-lg"><span><i class="p"></i>Pass</span><span><i class="f"></i>Fail</span><span><i class="n"></i>NA</span></div>
          <div class="au-stks">${AU.map(r => `<div><span title="${r[0]} · ${r[1]}">${r[0]}<small>${r[1]}${r[2] === 'Draft' ? ' · Draft' : ''}</small></span>${stk(r)}<b class="num">${r[4] + r[5] + r[6] ? `${r[4]} / ${r[5]} / ${r[6]}` : '-'}</b></div>`).join('')}</div>\n`, ['#au-all', 'All audits']);

const attn = card('Needs attention', '', `          <ul class="au-list">
            ${drafts.map(r => `<li><span class="chip watch nodot">Draft</span><div><b>${r[0]}</b><small>${r[1]} · ${r[3] == null ? 'no answers yet' : pct(r[3]) + ' so far, ' + (r[4] + r[5] + r[6]) + ' answers'}</small></div><a class="link" href="#au-all">Open &#8594;</a></li>`).join('\n            ')}
            <li><span class="chip act nodot">Lowest</span><div><b>${low[0]}</b><small>${low[1]} · ${pct(low[3])}, ${low[5]} fail</small></div><a class="link" href="#au-all">Open &#8594;</a></li>
            <li><span class="chip good nodot">Highest</span><div><b>${high[0]}</b><small>${high[1]} · ${pct(high[3])}, ${high[5]} fail</small></div><a class="link" href="#au-all">Open &#8594;</a></li>
          </ul>\n`);
const apSt = ['Open', 'Submitted / In review', 'Closed', 'Overdue', 'Reopened', 'Cancelled'];
const ap = card('Action points', 'No action points for the chosen property.', `          <ul class="au-st">${apSt.map(s => `<li><span>${s}</span><b class="num">0</b></li>`).join('')}</ul>\n`, ['#au-ap', 'Action Points']);

const bankC = card('Risk points by bank', '115 active points on the Risk Template.', bars([...banks].sort((a, b) => b[1] - a[1]), 44, v => String(v)), ['#au-rt', 'Risk Template']);
const pt = par.Operational + par.Financial + par.Compliance;
const risk = card('Risk assessment', 'Review Based Risk Assessments · 2025-07-01 to 2026-07-01', `          <ul class="au-st">${[['Properties submitted', '0/0'], ['Coverage', '0%'], ['Flagged points', '0'], ['High / Medium / Low risk', '0 / 0 / 0'], ['Pending', '0']].map(([k, v]) => `<li><span>${k}</span><b class="num">${v}</b></li>`).join('')}</ul>
          <p class="mt-note au-m0">The chosen property is not part of the risk assessment.</p>
          <h4 class="au-h4">Risk points by parameter</h4>
          <div class="au-stk au-stk-l" role="img" aria-label="${par.Operational} operational, ${par.Financial} financial, ${par.Compliance} compliance"><span class="o" style="width:${(par.Operational / pt * 100).toFixed(1)}%"></span><span class="fi" style="width:${(par.Financial / pt * 100).toFixed(1)}%"></span><span class="n" style="width:${(par.Compliance / pt * 100).toFixed(1)}%"></span></div>
          <div class="au-lg"><span><i class="o"></i>Operational ${par.Operational}</span><span><i class="fi"></i>Financial ${par.Financial}</span><span><i class="n"></i>Compliance ${par.Compliance}</span></div>\n`, ['#au-ra', 'Assessments']);

const body = `      <div class="au-dash">\n${kp}      <div class="au-2">\n${scores}${results}      </div>\n      <div class="au-2">\n${attn}${ap}      </div>\n      <div class="au-2">\n${bankC}${risk}      </div>\n      </div>\n`;
must(!/[—–]/.test(body), 'dash in UI text');

const v0 = h.indexOf('id="view-au-ov"');
const s0 = h.indexOf('      <div class="bc-ov au-ov">', v0);
const s1 = h.indexOf('    </main>', v0);
must(v0 > 0 && s0 > v0 && s1 > s0, 'overview body');
h = h.slice(0, s0) + body + h.slice(s1);

// ---------- CSS: drop the fix127 guide rules, add the overview rules ----------
const oldCss = `.auv .au-ovl{display:flex;flex-direction:column;gap:10px;margin:4px 0 0;padding:0;list-style:none}
.auv .au-ovl li{display:flex;flex-direction:column;gap:2px;padding-top:10px;border-top:1px solid var(--border)}
.auv .au-ovl .link{align-self:flex-start;margin:0;font-size:var(--fs-13-5);font-weight:var(--fw-semibold)}
.auv .au-ovl .mt-note{margin:0}
`;
must(h.split(oldCss).length === 2, 'old guide css');
h = h.replace(oldCss, `.auv .au-dash{display:flex;flex-direction:column;gap:16px}
.auv .au-bars>div,.auv .au-stks>div{grid-template-columns:minmax(0,200px) minmax(0,1fr) 84px}
.auv .au-bars>div>span small,.auv .au-stks>div>span small{display:block;font-size:var(--fs-11-5);color:var(--muted)}
.auv .au-stks{display:flex;flex-direction:column;gap:10px}
.auv .au-stks>div{display:grid;align-items:center;gap:10px;font-size:var(--fs-13);color:var(--ink)}
.auv .au-stks>div>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.auv .au-stks b{text-align:right;font-weight:var(--fw-semibold);font-size:var(--fs-12-5)}
.auv .au-stk{display:flex;height:10px;border-radius:var(--r-pill);overflow:hidden;background:var(--line)}
.auv .au-stk-l{height:14px}
.auv .au-stk .p,.auv .au-lg .p{background:var(--good-fg)}
.auv .au-stk .f,.auv .au-lg .f{background:var(--act-fg)}
.auv .au-stk .n,.auv .au-lg .n{background:var(--na-fg)}
.auv .au-stk .o,.auv .au-lg .o{background:var(--icon-blue)}
.auv .au-stk .fi,.auv .au-lg .fi{background:var(--watch-fg)}
.auv .au-lg{display:flex;flex-wrap:wrap;gap:14px;font-size:var(--fs-12-5);color:var(--text)}
.auv .au-lg span{display:inline-flex;align-items:center;gap:6px}
.auv .au-lg i{width:10px;height:10px;border-radius:var(--r-round)}
.auv .au-list,.auv .au-st{display:flex;flex-direction:column;margin:0;padding:0;list-style:none}
.auv .au-list li{display:grid;grid-template-columns:72px minmax(0,1fr) auto;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--border)}
.auv .au-list li:first-child,.auv .au-st li:first-child{border-top:0}
.auv .au-list .chip{justify-self:start}
.auv .au-list div{display:flex;flex-direction:column;min-width:0;font-size:var(--fs-13);color:var(--ink)}
.auv .au-list b{font-weight:var(--fw-semibold)}
.auv .au-list small{font-size:var(--fs-12-5);color:var(--muted)}
.auv .au-st li{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-top:1px solid var(--border);font-size:var(--fs-13);color:var(--text)}
.auv .au-st b{font-weight:var(--fw-semibold);color:var(--ink)}
.auv .au-h4{margin:6px 0 0;font-size:var(--fs-13-5);font-weight:var(--fw-semibold);color:var(--ink)}
`);
fs.writeFileSync(F, h);
console.log(`fix128 done: avg ${pct(avg)}, low ${low[0]}, params ${JSON.stringify(par)}`);
