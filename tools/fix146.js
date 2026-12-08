// fix146 (user request 8 Dec 2026), from a read-only look at live MS:
// 1. Settings > Ezee: one card per property as on live (Sync enabled, Pilot, Sync now, Probe API, Show raw; hotel
//    code, auth code, API base URL, API key; the Optimus box with its four fields when ticked; Last synced; Update).
//    Hotel codes and the Optimus username are masked (last two kept); secrets show as dots, as on live.
// 2. Settings > Access, Roles: no empty space. Role Library on the left, Role Builder and Assignment & Guardrails
//    stacked on the right (sticky while the library scrolls); guardrails and current assignments are small tables.
// 3. Settings > Design: the live colour swatches. Theme presets show their 8-colour strip and the Light / Dark switch
//    swaps the palette presets; the Colour tab lists all 41 light roles with a swatch, value and contrast.
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="st-ez"')) { console.log('fix146 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix146: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const esc = s => String(s).replace(/\s*—\s*/g, ', ').replace(/–/g, '-').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SAY = 'data-say="This saves on live, so it is not done in the mockup."';
const RUN = 'data-say="This runs on live, so it is not done in the mockup."';
const chip = (t, c) => `<span class="chip ${c} nodot">${esc(t)}</span>`;
const card = (inner, cls) => `      <section class="card panel${cls ? ' ' + cls : ''}">\n${inner}      </section>\n`;
const viewRange = id => { const a = h.indexOf(`id="view-${id}"`); must(a > 0, id); const s = h.lastIndexOf('<main', a); const e = h.indexOf('    </main>\n', a); return [s, e]; };

// ---------- 1. Ezee ----------
// [property, sync enabled, pilot, optimus, hotel code end, last synced, restaurant]
const EZ = [['Bhimtal Select', 1, 0, 0, '14'], ['Bir Hostel', 1, 0, 0, '83'], ['Daman Hostel', 1, 0, 0, '02'], ['Delhi Hostel', 1, 0, 0, '86'], ['Gangtok Hostel', 1, 0, 0, '28'], ['Goa Luxuria', 1, 0, 1, '73'], ['Gokarna Luxuria', 1, 0, 0, '48'], ['Jaipur Hostel', 1, 0, 1, '72'], ['Jaisalmer Hostel', 1, 0, 0, '20'], ['Jawai Luxuria', 1, 0, 1, '20'], ['Jodhpur Hostel', 1, 0, 0, '19'], ['Khajuraho Hostel', 1, 0, 0, '80'], ['Kings Abode Ranakpur', 1, 0, 1, '86'], ['Koksar Luxuria', 1, 0, 1, '15'], ['Lonavala Hostel', 1, 0, 0, '29'], ['Manali Hostel', 1, 0, 0, '78'], ['Manali Select', 1, 0, 0, '59'], ['Mcleodganj Select', 1, 0, 1, '90'], ['Moustache Camps Jaisalmer', 1, 0, 0, '84'], ['Moustache Hostel Palolem', 1, 0, 0, '06'], ['Moustache Hostel Tapovan, Rishikesh', 0, 0, 1, 'IH'], ['Moustache Luxuria Jim Corbett', 1, 0, 1, '46', 'Bayleaf Corbett'], ['Mukteshwar Select', 1, 0, 0, '31'], ['Mussoorie Select', 1, 0, 1, '88'], ['Nainital Hostel', 0, 0, 0, '36'], ['Nainital Select', 1, 0, 1, '63'], ['Naukuchiatal Select', 1, 0, 0, '46'], ['Pahalgam Hostel', 1, 0, 0, '93'], ['Pushkar Hostel', 1, 0, 0, '04'], ['Ranthambore', 1, 0, 1, '99'], ['Rishikesh Luxuria', 0, 0, 1, '94'], ['Rishikesh Riverside', 1, 0, 1, '17'], ['Rishikesh Select', 1, 0, 1, '43'], ['Rishikesh Select Mohanchatti', 1, 0, 1, '11'], ['Sales B2C', 0, 0, 0, ''], ['Shoja Hostel', 1, 0, 0, '68'], ['Sisodia Bagh', 1, 0, 1, '43'], ['Srinagar Hostel', 1, 0, 0, '01'], ['Srinagar Houseboat Select', 1, 0, 0, '55'], ['Udaipur Hostel', 1, 0, 0, '67'], ['Udaipur Luxuria', 1, 1, 1, '48'], ['Udaipur Select Haridasji', 1, 0, 1, '29'], ['Udaipur Verandah', 1, 0, 1, '42'], ['Varanasi Hostel', 1, 0, 0, '85'], ['Varanasi Luxuria', 1, 0, 0, '69']];
// last synced, from the earlier capture (fix144-data)
const D = require('./fix144-data.js');
const LS = Object.fromEntries(D.ezee.map(r => [r[0], r[2]]));
const URL = 'https://live.ipms247.com/pmsinterface/pms_connectivity.php';
const fld = (l, v, ph, cls) => `<label class="fld${cls ? ' ' + cls : ''}"><span>${l}</span><input type="text" aria-label="${l}"${v ? ` value="${esc(v)}"` : ''}${ph ? ` placeholder="${esc(ph)}"` : ''}></label>`;
const DOTS = '••••••••';
const ezCard = ([p, on, pilot, opt, code, rest]) => {
  const blank = p === 'Sales B2C', tap = p.startsWith('Moustache Hostel Tapovan');
  const ls = LS[p] || 'Not synced yet.';
  const last = ls.startsWith('Not') ? '<span class="mt-note">Not synced yet.</span>' : ls.includes('error') ? `<span class="mt-note">Last synced: <b>${esc(ls.split(' error')[0])}</b></span> ${chip('error', 'act')} <span class="it-warn">${esc(ls.split('error: ')[1])}</span>` : `<span class="mt-note">Last synced: <b>${esc(ls.replace(' ok', ''))}</b></span> ${chip('ok', 'good')}`;
  const mcode = code ? '••••' + code : '';
  return `      <section class="card panel st-ez">
        <div class="st-ezh"><div><small>Property</small><b>${esc(p)}</b></div><div class="st-ezc"><label class="it-chk"><input type="checkbox"${on ? ' checked' : ''} ${SAY}> Sync enabled</label><label class="it-chk"><input type="checkbox"${pilot ? ' checked' : ''} ${SAY}> Pilot</label>${blank ? '' : `<button type="button" class="btn-ghost sm" ${RUN}><svg class="i ic-s"><use href="#refresh"/></svg>Sync now</button><button type="button" class="btn-ghost sm" ${RUN}>Probe API</button><button type="button" class="btn-ghost sm" data-say="Shows the raw eZee response on live.">Show raw</button>`}</div></div>
        <div class="st-ezg">${fld('Hotel code', mcode)}${fld(blank ? 'Auth code *' : 'Auth code (leave blank to keep)', '', blank ? '' : DOTS)}${fld('API base URL', blank ? '' : URL)}${fld(blank || tap ? 'API key (optional), for capacity sync' : 'API key (leave blank to keep), for capacity sync', '', blank || tap ? '' : DOTS + ' (set)')}</div>
        <p class="mt-note">Generated in eZee admin, Settings, API Partners. Only needed if you want room-type capacity to auto-sync. Bookings sync works without it.</p>
        <div class="it-panel st-opt-box"><label class="it-chk"><input type="checkbox"${opt ? ' checked' : ''} ${SAY}> <b>Built-in restaurant (Optimus)</b></label>
          <p class="mt-note">Optimus authenticates with HTTP Basic auth: <b>Username + API key</b>, and sends the <b>Optimus hotel code</b> (this can differ from the eZee code above) to identify the property. Endpoint: <code>https://api.ipos247.com/v1</code>. Tick this if the property has a built-in restaurant whose F&amp;B revenue should sync, then enter its three Optimus credentials below.</p>${opt ? `
          <div class="st-ezg">${fld('Optimus hotel code', tap ? '' : mcode)}${fld('Optimus username', tap ? '' : '••••PI', 'e.g. OptimusAPI')}${fld(tap ? 'Optimus API key' : 'Optimus API key (leave blank to keep)', '', tap ? '' : DOTS + ' (set)')}${fld('Restaurant name (optional)', tap ? '' : rest || p + ' Restaurant')}</div>` : ''}
        </div>
        <div class="ab-tools st-ezf"><div>${last}</div><button type="button" class="btn-solid" ${SAY}>${blank ? 'Save' : 'Update'}</button></div>
      </section>\n`;
};
{
  const [s, e] = viewRange('set-ezee');
  const old = h.slice(s, e);
  const headEnd = old.indexOf('      </section>\n') + '      </section>\n'.length; // f-head
  const head = old.slice(0, headEnd).replace(/\n        <div class="hlp-ctl">.*?<\/div>/, '');
  must(EZ.length === 45, 'ezee 45');
  h = h.slice(0, s) + head + card(`        <button type="button" class="btn-solid" ${RUN}><svg class="i ic-s"><use href="#refresh"/></svg>Sync all enabled properties now</button>\n`, 'st-ez0') + EZ.map(ezCard).join('') + h.slice(e);
}

// ---------- 2. Access: Roles pane ----------
{
  const a = h.indexOf('<div class="st-pane" id="set-acc-r">'); must(a > 0, 'acc-r');
  const s = h.lastIndexOf('      <div', a);
  const e = h.indexOf('      <div class="st-pane" id="set-acc-p"', a); must(e > a, 'acc-p');
  let pane = h.slice(s, e);
  const lib = pane.match(/      <section class="card panel">\n        <div class="ab-tools it-f"><div><h3 class="ab-h">Role Library[\s\S]*?      <\/section>\n/); must(lib, 'library');
  const log = pane.match(/      <section class="card panel">\n        <h3 class="ab-h">Recent access changes[\s\S]*?      <\/section>\n/); must(log, 'log');
  const t = (cls, hd, rows) => `        <div class="tbl-wrap"><table class="compact fn-t it-t ${cls}"><thead><tr>${hd.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>\n`;
  const builder = card(`        <h3 class="ab-h">Role Builder · Airpay recon, Allocator (Finance)</h3>
        <p class="mt-note">Allocate eZee bookings to an Airpay payment by hand on the reconciliation daily view. Nothing else.</p>
        <div class="it-form st-bt"><label class="fld bc-nolbl ab-q"><input type="search" placeholder="Search permissions..." aria-label="Search permissions"></label><div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Areas shown" data-it-seg="x"><button type="button" class="on" aria-pressed="true">Granted 1</button><button type="button" aria-pressed="false">All areas 53</button></div></div>
` + t('st-bldt', ['Area', 'Permissions', 'Level'], [`<tr><td><b>Finance Operations</b></td><td>${chip('1 / 27', 'blue')}</td><td>${chip('P', 'na')}</td></tr>`]) + `        <div class="ab-tools"><span class="mt-note">52 areas with no permissions hidden</span><button type="button" class="btn-ghost sm" data-say="Shows every area on live.">Show all areas</button></div>\n`);
  const guard = card(`        <h3 class="ab-h">Assignment &amp; Guardrails</h3>
        <p class="mt-note">Who can hold this role and at what scope.</p>
` + t('st-gdt', ['Rule', 'What it means'], [
    '<tr><td><b>Property scope</b></td><td class="wrap">Chosen per person when you assign this role: all properties, or a specific list. Set it on the People tab.</td></tr>',
    `<tr><td><b>Full Access Admin</b><br>${chip('Guardrail', 'blue')}</td><td class="wrap">Create roles, edit any role, assign any role across all properties.</td></tr>`,
    `<tr><td><b>Scoped Access Admin</b><br>${chip('Guardrail', 'na')}</td><td class="wrap">Assign approved roles only at their own properties.</td></tr>`])
    + `        <h4 class="it-gh st-gap">Current assignments (2)</h4>\n` + t('st-ast', ['Person', 'Scope'], ['<tr><td><span class="st-av">PY</span><b>Person Y</b></td><td>All properties</td></tr>', '<tr><td><span class="st-av">PZ</span><b>Person Z</b></td><td>All properties</td></tr>']));
  pane = `      <div class="st-pane" id="set-acc-r">\n      <div class="st-acc">\n        <div class="st-accl">\n${lib[0]}        </div>\n        <div class="st-accr">\n${builder}${guard}        </div>\n      </div>\n${log[0]}      </div>\n`;
  h = h.slice(0, s) + pane + h.slice(e);
}

// ---------- 3. Design: swatches ----------
const strip = a => `<span class="st-sw" aria-hidden="true">${a.split(' ').map(c => `<i style="--sw:${c}"></i>`).join('')}</span>`;
const preset = (n, sub, d, cols, on) => `<div class="st-opt${on ? ' on' : ''}">${strip(cols)}<b>${on ? '&#10003; ' : ''}${esc(n)}${sub ? ` <span class="mt-note">${esc(sub)}</span>` : ''}</b>${d ? `<span>${esc(d)}</span>` : ''}</div>`;
const SH_L = '#f8fafc #ffffff #f1f5f9 #e2e8f0 #64748b #1f2937 #2563eb #0b7a52', BR = '#fcf8ec #ffffff #f1f5f9 #d2c7c1 #64748b #000000 #2563eb #0b7a52', SH_D = '#050c1c #0e1d39 #162b50 #24406f #a3b3ce #eef3fb #60a5fa #5cc07c';
const themePane = `      <div class="st-pane" id="set-des-t">
` + card(`        <h3 class="ab-h">Whole look <span class="mt-note">Palette and fonts in one click. Layout and the dark theme are never changed.</span></h3>
        <div class="st-opts st-o2">${preset('Udaipur Luxuria', 'Inter headings · Inter body', 'Current look. What is live now. It is kept as the base automatically the first time you save a change.', SH_L, 1)}${preset('Udaipur Luxuria', 'Outfit headings · Kumbh Sans body', 'Moustache brand. Cream #FCF8EC ground, black ink, ink-soft #1F0802 body, taupe #D2C7C1 rules, Kumbh Sans body, Outfit headings. Segment colours are on in every look. Layout and the dark theme are left exactly as they are.', BR)}</div>
`) + card(`        <div data-st-th="light">
        <h3 class="ab-h">Palette only · light</h3>
        <p class="mt-note">Editing the <b>light</b> theme. A preset replaces this theme's colours only; the other theme, geometry and motion stay as they are. Nothing is live until Save.</p>
        <div class="st-opts st-o3">${preset('Moustache Blue', '· shipped', 'The shipped light theme: light-grey page, white cards, navy frame, electric blue accent', SH_L)}${preset('Moustache brand', '', 'moustachescapes.com: cream #FCF8EC, black ink, ink-soft #1F0802 body, taupe #D2C7C1 rules', BR)}${preset('High contrast', '', 'Near-black ink on white; every edge and label clears AA', '#f4f4f2 #ffffff #ededeb #bdbdbd #3f3f46 #0b0d12 #0033a0 #00663a')}${preset('Custom', '', 'Your own edits are in play. Open the Colour tab to change them.', SH_L, 1)}</div>
        </div>
        <div data-st-th="dark" hidden>
        <h3 class="ab-h">Palette only · dark</h3>
        <p class="mt-note">Editing the <b>dark</b> theme. A preset replaces this theme's colours only; the other theme, geometry and motion stay as they are. Nothing is live until Save.</p>
        <div class="st-opts st-o3">${preset('Dark, deeper', '· shipped', 'The shipped dark theme: navy page, card and raised surface three clear steps apart', SH_D, 1)}${preset('Midnight Luxuria', '', 'Saturated navy field, the same hue as shipped dark, twice the saturation', '#0a1428 #132038 #1b2c4a #22355a #8fa2c0 #e8eef9 #5b96ff #5cc07c')}${preset('High contrast', '', 'Near-white ink on near-black; every edge and label clears AA', '#07090d #0e1117 #1c2029 #3a3f4b #d0d4dc #ffffff #7cc0ff #7ee2a0')}${preset('Custom', '', 'Start from the current colours and edit any role.', SH_D)}</div>
        </div>
`) + '      </div>\n';
// Colour tab (light): [group, note, roles: [role, var, used for, contrast, needs, hex]]
const G = [
  ['Top bar &amp; side panel', 'The navy frame around every page: the bar across the top and the module list', [['top bar', '--c-topbar', 'Background of the bar across the top of every page', '', '', '#0b1f3a'], ['top bar text', '--c-topbar-ink', 'Page title, icons and your name on the top bar', '16.52', '4.5', '#ffffff'], ['property chip', '--c-topbar-chip', 'Background of the property picker on the top bar', '', '', '#ffffff'], ['property chip text', '--c-topbar-chip-ink', 'The property name inside that picker', '17.85', '4.5', '#0f172a'], ['side panel', '--c-sidepanel', 'Background of the module list on the left. Its text stays light, so keep this dark', '', '', '#0b1f3a']]],
  ['Surfaces', 'Backgrounds, from the page canvas forward to a card inside a card', [['canvas', '--c-cream', 'Page background behind the cards', '', '', '#f8fafc'], ['surface', '--c-paper', 'Sidebar and every card', '', '', '#ffffff'], ['raised', '--c-sand', 'Table headers, inset panels, list rows', '', '', '#f1f5f9'], ['panel shell', '--c-shell', 'Outer shell of a panel that contains its own cards', '', '', '#ffffff'], ['recessed body', '--c-well', 'Sunk behind the cards that sit on it', '', '', '#f1f5f9'], ['inner card', '--c-card2', 'A card inside another card', '', '', '#ffffff']]],
  ['Text', 'The ink ladder: titles down to column labels, and the nav', [['text primary', '--c-ink', 'Titles and figures', '14.68', '4.5', '#1f2937'], ['text secondary', '--c-muted', 'Descriptions and labels', '4.76', '4.5', '#64748b'], ['text tertiary', '--c-ink3', 'Table cells and body copy', '7.39', '4.5', '#16192e'], ['text label', '--c-ink5', 'Column headers and small caps', '4.57', '4.5', '#16192e'], ['nav ink 2', '--c-ink-alt', 'Secondary text in the shell', '10.35', '4.5', '#334155'], ['nav faint ink', '--c-faint', 'Section labels in the sidebar', '2.56', '4.5', '#94a3b8']]],
  ['Borders', 'Control edges and dividers', [['control edge', '--c-dust', 'Borders that ARE the boundary of a control, must clear 3:1', '1.48', '3', '#cbd5e1'], ['divider', '--c-line', 'Decorative rules only, never a control boundary', '', '', '#e2e8f0'], ['inner card edge', '--c-card2-br', 'Its border. Must stay visible or the card melts into the well', '1.48', '1.5', '#cbd5e1']]],
  ['Accent', 'The one brand colour: as text, as a fill, and in the nav', [['accent text', '--c-accent', 'The accent where it is TEXT or a border', '5.17', '4.5', '#2563eb'], ['accent fill', '--c-accent-fill', 'The accent as a filled button', '', '', '#2563eb'], ['nav brand fill', '--c-brand', 'Nav accent: selected row border and ink', '16.52', '4.5', '#0b1f3a'], ['nav brand text', '--c-brand2', 'Nav links, icons and the selected label', '5.17', '4.5', '#2563eb'], ['brand fill', '--c-brand-deep', 'Primary CTA fill', '', '', '#0f172a']]],
  ['Status', 'Success, error and warning', [['ok text', '--c-ok-flat', 'Success text and borders', '2.54', '4.5', '#10b981'], ['bad text', '--c-bad-flat', 'Error text and borders', '3.76', '4.5', '#ef4444'], ['warn text', '--c-warn-flat', 'Warning text: neutral in dark, amber in light', '2.80', '4.5', '#f97316']]],
  ['Data &amp; charts', 'One meaning each, applied to DATA, never to chrome', [['data money', '--c-t-money', 'Amounts and revenue', '5.36', '4.5', '#0b7a52'], ['data counts', '--c-t-count', 'Quantities and totals', '10.36', '4.5', '#1e3a8a'], ['data loss', '--c-t-loss', 'Zero, lost, missed target', '5.44', '4.5', '#c0392b']]],
  ['Segments', 'Hostel · Select · Luxuria: brand identity, the same in both themes', [['Hostel', '--c-seg-hostel', 'Moustache Hostel, Persian red. Fills, rules, accents', '', '', '#ca2f21'], ['Select', '--c-seg-select', 'Moustache Select, Majestic Mountain. Fills, rules, accents', '', '', '#89967d'], ['Luxuria', '--c-seg-luxuria', 'Luxuria by Moustache, deep navy. Fills, rules, accents', '', '', '#2c4a87'], ['Luxuria alt', '--c-seg-luxuria-alt', 'The lighter navy: gradient end and a second accent', '', '', '#3a5da3'], ['text on Hostel', '--c-seg-hostel-on', 'Label on a Hostel fill', '5.33', '4.5', '#ffffff'], ['text on Select', '--c-seg-select-on', 'Label on a Select fill: ink-soft, because white does not clear', '6.15', '4.5', '#1f0802'], ['text on Luxuria', '--c-seg-luxuria-on', 'Label on a Luxuria fill', '8.62', '4.5', '#ffffff'], ['Hostel as text', '--c-seg-hostel-ink', 'A segment name or figure written in Hostel colour', '5.33', '4.5', '#ca2f21'], ['Select as text', '--c-seg-select-ink', 'Darkened Select: the brand #89967D is 3.1:1', '4.99', '4.5', '#66745a'], ['Luxuria as text', '--c-seg-luxuria-ink', 'A segment name or figure written in Luxuria colour', '18.10', '4.5', '#011535']]]];
must(G.reduce((a, g) => a + g[2].length, 0) === 41, '41 roles');
const ctr = (c, n) => c ? (+c >= +n ? chip(`${c}:1 (needs ${n}:1)`, 'good') : chip(`${c}:1 (needs ${n}:1, below)`, 'act')) : '<span class="mt-note">-</span>';
const colourPane = `      <div class="st-pane" id="set-des-c" hidden>\n` + card(`        <div class="ab-tools"><span class="mt-note">41 roles in light · 2 changed</span><button type="button" class="btn-ghost sm" data-st-exp>Collapse all</button></div>\n`
  + G.map(([g, note, rows]) => { const below = rows.filter(r => r[3] && +r[3] < +r[4]).length; return `        <details class="it-acc" open><summary><b>${g}</b><span>${esc(note)}</span>${below ? chip(below + ' below bar', 'act') : ''}<span>${rows.length}</span></summary>
        <div class="st-pal">${rows.map(r => `<span class="st-chip" title="${r[0]}: ${r[5]}"><i style="--sw:${r[5]}"></i></span>`).join('')}</div>
` + `        <div class="tbl-wrap"><table class="compact fn-t it-t st-colt"><thead><tr><th>Value</th><th>Role</th><th>Used for</th><th>Contrast</th></tr></thead><tbody>${rows.map(r => `<tr><td><span class="st-val"><i class="st-dot" style="--sw:${r[5]}"></i><code>${r[5]}</code></span></td><td><b>${esc(r[0])}</b><br><code>${r[1]}</code></td><td class="wrap">${esc(r[2])}</td><td>${ctr(r[3], r[4])}</td></tr>`).join('')}</tbody></table></div>
        </details>\n`; }).join('')) + '      </div>\n';
{
  const rp = (id, html) => { const a = h.indexOf(`      <div class="st-pane" id="${id}"`); must(a > 0, id); const e = h.indexOf('      <div class="st-pane" id="', a + 10); must(e > a, id + ' end'); h = h.slice(0, a) + html + h.slice(e); };
  rp('set-des-t', themePane);
  rp('set-des-c', colourPane);
  // Light / Dark switch drives the palette block
  rep1(`<div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Theme" data-it-seg="x"><button type="button" class="on" aria-pressed="true" >Light</button><button type="button" aria-pressed="false" >Dark</button></div>`,
    `<div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Theme" data-it-seg="x"><button type="button" class="on" aria-pressed="true" data-st-mode="light">Light</button><button type="button" aria-pressed="false" data-st-mode="dark">Dark</button></div>`, 'theme seg');
}

// ---------- CSS / JS ----------
const css = `.setv .st-ez0{display:flex;align-items:flex-start}
.setv .st-ez{margin-bottom:12px}
.setv .st-ezh{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:10px}
.setv .st-ezh small{display:block;font-size:var(--fs-12);color:var(--muted)}
.setv .st-ezh b{font-size:var(--fs-15);color:var(--ink)}
.setv .st-ezc{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px}
.setv .st-ezg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 12px;margin-bottom:6px}
.setv .st-ezg .fld{min-width:0}
.setv .st-ezg .fld span{text-transform:uppercase;font-size:var(--fs-11-5);letter-spacing:.03em}
.setv .st-opt-box{margin:10px 0 8px}
.setv .st-opt-box .mt-note{margin:6px 0 0}
.setv .st-opt-box .st-ezg{margin-top:10px}
.setv .st-ezf{margin:0;align-items:center}
.setv .st-ezf>div{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.setv .st-acc{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:12px;align-items:start;margin-bottom:12px}
.setv .st-accl>.card,.setv .st-accr>.card{margin:0}
.setv .st-accr{display:flex;flex-direction:column;gap:12px;position:sticky;top:112px}
.setv .st-rolet td.wrap{font-size:var(--fs-12)}
.setv .st-bt{margin:8px 0}
.setv .st-bt .ab-q{flex:1 1 160px;min-width:0}
.setv .st-gap{margin-top:12px}
.setv .st-av{display:inline-grid;place-items:center;width:24px;height:24px;margin-right:8px;border-radius:var(--r-pill);background:var(--surface-2);font-size:var(--fs-11-5);color:var(--muted);vertical-align:middle}
.setv .st-sw{display:flex;height:28px;border-radius:var(--r-8);overflow:hidden;border:1px solid var(--border);margin-bottom:8px}
.setv .st-sw i,.setv .st-chip i,.setv .st-dot{background:var(--sw)}
.setv .st-sw i{flex:1}
.setv .st-o2{grid-template-columns:repeat(2,minmax(0,1fr))}
.setv .st-o3{grid-template-columns:repeat(4,minmax(0,1fr))}
.setv .st-opt b .mt-note{font-weight:var(--fw-regular);margin:0}
.setv .st-pal{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}
.setv .st-chip{display:inline-flex;width:32px;height:32px;border-radius:var(--r-8);border:1px solid var(--border);overflow:hidden}
.setv .st-chip i{flex:1}
.setv .st-val{display:inline-flex;align-items:center;gap:8px}
.setv .st-dot{display:inline-block;width:22px;height:22px;flex:none;border-radius:var(--r-6);border:1px solid var(--border)}
`;
const cols = (cls, w) => w.map((x, i) => `.setv .${cls}>thead>tr>th:nth-child(${i + 1}){width:${x}%}\n`).join('');
rep1('.setv .it-f>div{flex-wrap:wrap}\n', '.setv .it-f>div{flex-wrap:wrap}\n' + css + cols('st-bldt', [56, 26, 18]) + cols('st-gdt', [38, 62]) + cols('st-ast', [60, 40]));
// the library table is narrower now: give the description more room
h = h.replace(/\.setv \.st-rolet>thead>tr>th:nth-child\(1\)\{width:26%\}\n\.setv \.st-rolet>thead>tr>th:nth-child\(2\)\{width:58%\}\n\.setv \.st-rolet>thead>tr>th:nth-child\(3\)\{width:7%\}\n\.setv \.st-rolet>thead>tr>th:nth-child\(4\)\{width:9%\}\n/,
  '.setv .st-rolet>thead>tr>th:nth-child(1){width:30%}\n.setv .st-rolet>thead>tr>th:nth-child(2){width:46%}\n.setv .st-rolet>thead>tr>th:nth-child(3){width:10%}\n.setv .st-rolet>thead>tr>th:nth-child(4){width:14%}\n');
h = h.replace(/\.setv \.st-colt>thead>tr>th:nth-child\(1\)\{width:18%\}\n\.setv \.st-colt>thead>tr>th:nth-child\(2\)\{width:18%\}\n\.setv \.st-colt>thead>tr>th:nth-child\(3\)\{width:38%\}\n\.setv \.st-colt>thead>tr>th:nth-child\(4\)\{width:26%\}\n/,
  '.setv .st-colt>thead>tr>th:nth-child(1){width:14%}\n.setv .st-colt>thead>tr>th:nth-child(2){width:24%}\n.setv .st-colt>thead>tr>th:nth-child(3){width:36%}\n.setv .st-colt>thead>tr>th:nth-child(4){width:26%}\n');
rep1('/* ---------- v2-01 + v2-04:', `/* ---------- fix146: Settings Design: Light / Dark palette switch, collapse all ---------- */
document.addEventListener('click', e => {
  const m = e.target.closest('[data-st-mode]');
  if (m) { const v = m.closest('main'); v.querySelectorAll('[data-st-th]').forEach(b => { b.hidden = b.dataset.stTh !== m.dataset.stMode; }); return; }
  const x = e.target.closest('[data-st-exp]');
  if (x) { const ds = x.closest('section').querySelectorAll('details'), open = x.textContent.trim() === 'Expand all'; ds.forEach(d => { d.open = open; }); x.textContent = open ? 'Collapse all' : 'Expand all'; }
});

/* ---------- v2-01 + v2-04:`, 'JS anchor');
fs.writeFileSync(F, h);
console.log('fix146 done on ' + F);
