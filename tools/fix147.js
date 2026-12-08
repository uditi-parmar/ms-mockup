// fix147 (user request 8 Dec 2026), from a read-only look at live MS > Settings > Design:
// 1. Preview & Audit as on live: every primitive shown twice, Light (165 variables) and Dark (197 variables) side by
//    side (button variants x 2 sizes, card, table, field, dropdown, badges, modal, empty state, loading skeleton,
//    toast), then the Drift audit card (What / Now / Target table and the "values MS Config cannot reach yet" bars).
//    The two sides use the real theme tokens: .st-lt carries the light tokens and .st-dk the dark tokens
//    (the existing :root and :root[data-theme="dark"] token blocks gain these selectors; no new colours).
// 2. Festive dates: the "From the Indian calendar" table as on live (Festival, Date, Look from, Greeting, On) and
//    "Dates of our own: None." The page is view-only on live, so inputs are read-only.
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="st-pv')) { console.log('fix147 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix147: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const rp = (id, html) => { const a = h.indexOf(`      <div class="st-pane" id="${id}"`); must(a > 0, id); let e = h.indexOf('      <div class="st-pane" id="', a + 10); const m = h.indexOf('    </main>', a); if (e < 0 || e > m) e = m; h = h.slice(0, a) + html + h.slice(e); };
const chip = (t, c) => `<span class="chip ${c} nodot">${t}</span>`;

// ---------- 1. Preview & Audit ----------
const lab = t => `<h5 class="st-pl">${t}</h5>`;
const side = (name, n, cls) => `<div class="st-pv ${cls}">
          <div class="st-pvh"><span>${name}</span><span>${n} variables</span></div>
          ${lab('Button · 4 variants × 2 sizes')}
          <div class="st-prev"><button type="button" class="btn-solid sm">Primary</button><button type="button" class="btn-ghost sm">Secondary</button><button type="button" class="st-gh sm">Ghost</button><button type="button" class="btn-soft-danger sm">Danger</button><button type="button" class="btn-ghost sm" disabled>Disabled</button></div>
          <div class="st-prev"><button type="button" class="btn-solid">Primary</button><button type="button" class="btn-ghost">Secondary</button><button type="button" class="st-gh">Ghost</button><button type="button" class="btn-soft-danger">Danger</button><button type="button" class="btn-ghost" disabled>Disabled</button><button type="button" class="btn-ghost" disabled>Saving...</button></div>
          <p class="mt-note">Press Tab to see the focus ring.</p>
          ${lab('Card')}
          <div class="card st-pcard"><div class="ab-tools"><div><b>Revenue · this month</b><br><span class="mt-note">43 properties</span></div><button type="button" class="btn-ghost sm">Details</button></div>
            <div class="st-big">₹42,18,300</div><span class="st-up">▲ 8.2% vs last month</span>
            <div class="st-inset">A card inside a card uses the inset surface.</div></div>
          ${lab('Table')}
          <div class="tbl-wrap"><table class="compact fn-t it-t st-pvt"><thead><tr><th>Property</th><th>Period</th><th class="num">Rooms</th><th class="num">Revenue</th><th class="num">Gap</th><th>Remark</th></tr></thead><tbody>
            <tr><td><b>Udaipur Luxuria</b><br><span class="mt-note">Luxuria</span></td><td>1-30 Nov</td><td class="num">22</td><td class="num">₹6,80,000</td><td class="num">₹42,300</td><td><span class="st-bad">✕ Receipts missing</span><br><a class="link" href="#">Fix: Daily Receipts</a></td></tr>
            <tr><td><b>Jaipur Hostel</b><br><span class="mt-note">Hostel</span></td><td>1-30 Nov</td><td class="num">38</td><td class="num">₹12,40,000</td><td class="num">₹0</td><td>OK</td></tr>
            <tr><td><b>Rishikesh Select</b><br><span class="mt-note">Select</span></td><td>1-30 Nov</td><td class="num">30</td><td class="num">₹2,15,000</td><td class="num">Missing</td><td>OK</td></tr>
            <tr class="st-tot"><td><b>Total</b></td><td></td><td class="num"><b>90</b></td><td class="num"><b>₹21,35,000</b></td><td class="num"><b>₹42,300*</b></td><td><b>1 to fix</b></td></tr></tbody></table></div>
          <div class="st-p2"><div>${lab('Field')}<label class="fld"><span>Guest name</span><input type="text" aria-label="Guest name"></label><p class="mt-note">As on the ID proof.</p>
              <label class="fld st-err"><span>Mobile</span><input type="text" value="98290" aria-label="Mobile"></label><p class="st-bad">✕ Needs 10 digits.</p></div>
            <div>${lab('Dropdown')}<label class="fld"><span>Property</span><select class="opx-in" aria-label="Property"><option>Jaipur Hostel</option></select></label>
              ${lab('Badge · chip')}<div class="st-prev">${chip('✓ Paid', 'good')}${chip('✕ Failed', 'act')}${chip('● Pending', 'watch')}${chip('◆ New', 'blue')}${chip('· Draft', 'na')}</div>
              <div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Sample filter" data-it-seg="x"><button type="button" class="on" aria-pressed="true">all</button><button type="button" aria-pressed="false">arrivals</button><button type="button" aria-pressed="false">in-house</button></div></div></div>
          <div class="st-p2"><div>${lab('Modal')}<div class="st-scrim"><div class="card st-modal"><b>Cancel this booking?</b><p class="mt-note">The guest is refunded ₹4,200. This cannot be undone.</p><div class="st-mf"><button type="button" class="btn-ghost sm">Keep it</button><button type="button" class="btn-soft-danger sm">Cancel booking</button></div></div></div></div>
            <div>${lab('Empty state')}<div class="card st-empty"><span>☐</span><b>No arrivals today</b><p class="mt-note">New bookings for today appear here. Check tomorrow's list instead.</p><button type="button" class="btn-ghost sm">Open tomorrow</button></div></div></div>
          ${lab('Loading, the real page skeleton')}
          <div class="card st-skel" aria-label="Loading page..."><i class="st-sk1"></i><div><i class="st-sk2"></i><i class="st-sk3"></i><i class="st-sk3"></i></div></div>
          ${lab('Toast')}
          <div class="st-toast">✓ Booking saved · Jaipur Hostel</div>
        </div>`;
const DRIFT = [['rounded-* wired to MS Config', '6,451', '-'], ['Distinct &lt;button&gt; class strings', '562', '8'], ['Distinct card / panel class strings', '934', '3'], ['Files using components/ui', '1', '-'], ['Unwired: rounded-[...]', '73', '0'], ['Unwired: shadow / -md / -lg / -2xl / -inner', '153', '0'], ['Unwired: shadow-[...]', '43', '0'], ['Unwired: duration-* / ease-*', '54', '0'], ['Unwired: literal control height (h-7...h-10)', '40', '0'], ['Unwired: radius / shadow in style or CSS string', '328', '0'], ['app/**/page.tsx', '541', '-'], ['loading.tsx files', '40', '-'], ['error.tsx files (root one covers every page)', '2', '-'], ['Spinners (animate-spin)', '10', '0'], ['Skeletons (animate-pulse / PageSkeleton)', '81', '-']];
const AREAS = [['app/hr', 82], ['app/revenue', 71], ['app/crm', 59], ['app/DashboardClient.tsx', 37], ['app/manager', 32], ['app/dashboards', 28], ['app/finance', 26], ['app/bd', 25], ['app/homeV2Theme.ts', 25], ['app/pms-issues', 25], ['app/projects', 24], ['app/home-preview', 20]];
const previewPane = `      <div class="st-pane" id="set-des-p" hidden>
      <p class="mt-note">Every primitive in both themes, from the unsaved draft. Anything that looks right on one side and wrong on the other is using a colour instead of a role.</p>
      <div class="st-pvg">
        ${side('Light', 165, 'st-lt')}
        ${side('Dark', 197, 'st-dk')}
      </div>
      <section class="card panel">
        <h3 class="ab-h">Drift audit <span class="mt-note">Measured 2026-09-20 at e5b27b2 + ms-config 1-5 by scripts/audit-drift.mjs. Snapshot, not live: re-run it with --write after each area lands.</span></h3>
        <div class="st-dg">
          <div class="tbl-wrap"><table class="compact fn-t it-t st-drt"><thead><tr><th>What</th><th class="num">Now</th><th class="num">Target</th></tr></thead><tbody>${DRIFT.map(r => `<tr><td><b>${r[0]}</b></td><td class="num">${r[1]}</td><td class="num">${r[2]}</td></tr>`).join('')}</tbody></table></div>
          <div><h4 class="it-gh">Values MS Config cannot reach yet, by area · conversion order</h4>
            <div class="st-bars">${AREAS.map(([a, n]) => `<span>${a}</span><span class="st-bar"><i style="width:${Math.round(n / 82 * 100)}%"></i></span><b class="num">${n}</b>`).join('')}</div></div>
        </div>
      </section>
      </div>
`;
rp('set-des-p', previewPane);

// ---------- 2. Festive dates ----------
const FEST = [['Christmas', '25 Dec 2026', '23 Dec 2026'], ['Republic Day', '26 Jan 2027', '24 Jan 2027'], ['Ramzan Id (tentative)', '10 Mar 2027', '08 Mar 2027'], ['Holi', '22 Mar 2027', '20 Mar 2027'], ['Good Friday', '26 Mar 2027', '24 Mar 2027'], ['Rama Navami', '15 Apr 2027', '13 Apr 2027'], ['Mahavir Jayanti', '19 Apr 2027', '17 Apr 2027'], ['Bakrid (tentative)', '17 May 2027', '15 May 2027'], ['Buddha Purnima', '20 May 2027', '18 May 2027'], ['Muharram/Ashura (tentative)', '16 Jun 2027', '14 Jun 2027'], ['Independence Day', '15 Aug 2027', '13 Aug 2027'], ['Milad un-Nabi (tentative)', '15 Aug 2027', '13 Aug 2027']];
const festPane = `      <div class="st-pane" id="set-des-f" hidden>
      <section class="card panel">
        <h3 class="ab-h">Festive look in the app <span class="ab-i" title="Festive dates switch on a festive look and greeting in the app." aria-label="Festive dates switch on a festive look and greeting in the app." tabindex="0"><svg class="i"><use href="#info"/></svg></span></h3>
        <h4 class="it-gh">From the Indian calendar</h4>
        <div class="tbl-wrap"><table class="compact fn-t it-t st-fest"><thead><tr><th>Festival</th><th class="num">Date</th><th class="num">Look from</th><th>Greeting in the app</th><th>On</th></tr></thead>
          <tbody>${FEST.map(([n, d, f]) => `<tr><td><b>${n}</b></td><td class="num">${d}</td><td class="num">${f}</td><td><input class="opx-in st-gin" type="text" placeholder="Happy ${n}" aria-label="Greeting for ${n}" readonly></td><td><span class="st-on" role="switch" aria-checked="true" aria-label="${n} on"></span></td></tr>`).join('')}</tbody></table></div>
      </section>
      <section class="card panel">
        <h4 class="it-gh">Dates of our own</h4>
        <p class="mt-note">None. Add one for a property anniversary or a sale.</p>
      </section>
      </div>
`;
rp('set-des-f', festPane);
must(!/[—–]/.test(previewPane + festPane), 'dash');

// ---------- tokens: scope the light / dark token blocks to the two preview sides ----------
rep1(':root{\n  --bg:#ffffff;', ':root,.st-lt{\n  --bg:#ffffff;', 'light tokens');
rep1(':root[data-theme="dark"]{\n  --bg:', ':root[data-theme="dark"],.st-dk{\n  --bg:', 'dark tokens');
// component tokens (table, control, button) are worked out from the theme tokens: re-work them inside each side
rep1(':root{\n  /* type scale (px) */', ':root,.st-lt,.st-dk{\n  /* type scale (px) */', 'component tokens');

// ---------- CSS ----------
const cols = (cls, w) => w.map((x, i) => `.setv .${cls}>thead>tr>th:nth-child(${i + 1}){width:${x}%}\n`).join('');
const css = `.setv .st-pvg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:10px 0 12px}
.setv .st-pv{background:var(--surface);color:var(--text);border:1px solid var(--border);border-radius:var(--r-12);padding:14px;min-width:0}
.setv .st-pvh{display:flex;justify-content:space-between;font-size:var(--fs-11-5);text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}
.setv .st-pl{margin:14px 0 6px;font-size:var(--fs-11);text-transform:uppercase;letter-spacing:.05em;color:var(--muted);font-weight:var(--fw-semibold)}
.setv .st-pv .st-prev{margin:6px 0}
.setv .st-gh{background:none;border:0;color:var(--ink);font-weight:var(--fw-semibold);padding:0 10px;font-size:var(--fs-13)}
.setv .st-pcard,.setv .st-empty,.setv .st-skel{background:var(--surface);border:1px solid var(--border);padding:12px;margin:0;box-shadow:none}
.setv .st-pcard .ab-tools{margin:0}
.setv .st-big{font-size:var(--fs-24);font-weight:var(--fw-bold);color:var(--heading);margin-top:6px}
.setv .st-up{font-size:var(--fs-12);color:var(--good-fg)}
.setv .st-inset{margin-top:10px;padding:10px;border:1px solid var(--border);border-radius:var(--r-8);background:var(--surface-2);font-size:var(--fs-12);color:var(--muted)}
.setv .st-pv .tbl-wrap{background:var(--surface)}
.setv .st-pv .st-tot td{background:var(--surface-2)}
.setv .st-bad{color:var(--act-fg);font-size:var(--fs-12);margin:2px 0 0}
.setv .st-err input{border-color:var(--act-fg)}
.setv .st-p2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.setv .st-p2 .fld{margin-top:6px}
.setv .st-scrim{background:var(--surface-2);border:1px solid var(--border);border-radius:var(--r-8);padding:12px}
.setv .st-modal{margin:0;padding:12px;background:var(--surface);border:1px solid var(--border)}
.setv .st-modal .mt-note{margin:6px 0 10px}
.setv .st-mf{display:flex;justify-content:flex-end;gap:6px;flex-wrap:wrap}
.setv .st-mf button,.setv .st-pv .st-prev button{white-space:nowrap}
.setv .st-pvt td{overflow-wrap:break-word}
.setv .st-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;min-height:100%}
.setv .st-empty .mt-note{margin:0 0 6px}
.setv .st-skel{display:grid;grid-template-columns:1fr 2.2fr;gap:10px;height:120px}
.setv .st-skel i{display:block;border-radius:var(--r-8);background:var(--surface-2);border:1px solid var(--border)}
.setv .st-sk1{height:100%}
.setv .st-skel>div{display:flex;flex-direction:column;gap:8px}
.setv .st-sk2{height:28px}
.setv .st-sk3{height:14px;width:70%}
.setv .st-toast{display:inline-flex;gap:6px;align-items:center;padding:8px 12px;border-radius:var(--r-8);background:var(--heading);color:var(--surface);font-size:var(--fs-12);font-weight:var(--fw-semibold)}
.setv .st-dg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
.setv .st-bars{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:6px 10px;align-items:center;font-size:var(--fs-12)}
.setv .st-bar{height:6px;border-radius:var(--r-pill);background:var(--surface-2);overflow:hidden}
.setv .st-bar i{display:block;height:100%;background:var(--muted)}
.setv .st-gin{width:100%}
.setv .st-on{display:inline-block;width:32px;height:18px;border-radius:var(--r-pill);background:var(--good-fg);position:relative;vertical-align:middle}
.setv .st-on::after{content:"";position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:var(--r-pill);background:var(--surface)}
`;
rep1('.setv .st-ez0{display:flex;align-items:flex-start}\n', '.setv .st-ez0{display:flex;align-items:flex-start}\n' + css + cols('st-pvt', [22, 13, 9, 17, 13, 26]) + cols('st-drt', [64, 18, 18]) + cols('st-fest', [24, 14, 14, 38, 10]));
// fix144 column widths for the old 6-column festive table go
h = h.replace(/(\.setv \.st-fest>thead>tr>th:nth-child\(\d\)\{width:\d+%\}\n){6}/, m => '');
fs.writeFileSync(F, h);
console.log('fix147 done on ' + F);
