// fix161 (user request 8 Dec 2026): Revenue › Pricing & inventory › Rate Shopper was missing the sections that sit
// under the property table on live MS: "Recent Run-now requests" (table), "Alert emails" and "How it runs" (cards side
// by side) and "Worker log" (table, all properties). Data read from live on 8 Dec 2026 (tools/fix161-data.txt);
// requesters are shown as Person A/B/C and alert addresses are masked. The live log sits in a scroll box; here it shows
// the latest 20 rows and a button opens all 150 (no inner scrolling). Runs on the file given (default mms-home.html).
const fs = require('fs');
const path = require('path');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="rvsh-rq"')) { console.log('fix161 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix161: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// ---------- data ----------
const clean = s => s.replace(/ — /g, ', ').replace(/^—$/, '');
const RQ = [], LOG = []; let cur = null;
for (const l of fs.readFileSync(path.join(__dirname, 'fix161-data.txt'), 'utf8').trim().split('\n')) {
  if (l.startsWith('#RQ')) { cur = RQ; continue; }
  if (l.startsWith('#LOG')) { cur = LOG; continue; }
  cur.push(l.split('~~').map(clean));
}
must(RQ.length === 15 && RQ.every(r => r.length === 8), 'rq ' + RQ.length);
must(LOG.length === 150 && LOG.every(r => r.length === 4), 'log ' + LOG.length);
must(!/—/.test(JSON.stringify([RQ, LOG])), 'dash left');

// ---------- markup ----------
const vs = h.indexOf('id="view-rv-shopper"'); must(vs > 0, 'view');
const ve = h.indexOf('</main>', vs);
const anchor = 'Rishikesh Hostel Tapovan, Sisodia Bagh.</p>\n      </section>\n';
const ai = h.indexOf(anchor, vs); must(ai > vs && ai < ve, 'anchor');
const add = `      <section class="card panel" aria-labelledby="rvsh-rq-h">
        <div class="mod-h"><div><h3 id="rvsh-rq-h"><svg class="i"><use href="#clock"/></svg>Recent Run-now requests</h3><p>The worker's 6 AM and 6 PM runs of every property are not listed here; they show in the worker check-in above.</p></div></div>
        <div class="tbl-wrap rvm-tw"><table class="compact rvsh-rqt"><thead><tr><th>Requested</th><th>Property</th><th>By</th><th>Window</th><th>Status</th><th class="r">Nights priced</th><th>Finished</th><th>Note</th></tr></thead><tbody id="rvsh-rq"></tbody></table></div>
      </section>
      <div class="mt-g2">
        <section class="card panel" aria-labelledby="rvsh-al-h">
          <div class="mod-h"><div><h3 id="rvsh-al-h"><svg class="i"><use href="#bell"/></svg>Alert emails</h3><p>Mailed when the worker is silent 3h, hits a bot check, or a run comes back more than 30% empty.</p></div></div>
          <div class="rvsh-al"><label class="fld"><span>Send alerts to</span><input type="text" value="••••@moustachescapes.com, ••••@moustachescapes.com" placeholder="name@moustachescapes.com, …"></label><button class="btn-solid" type="button" data-rvm-x="Save">Save</button></div>
          <p class="mt-note">Comma-separated. Empty means no alert mails.</p>
        </section>
        <section class="card panel" aria-labelledby="rvsh-hw-h">
          <div class="mod-h"><div><h3 id="rvsh-hw-h"><svg class="i"><use href="#info"/></svg>How it runs</h3></div></div>
          <ul class="rvsh-how">
            <li>Every night it prices the next 14 nights; Mondays and Thursdays, all 30. Run now always does 30.</li>
            <li>One speed limit (about one page every 5 seconds) is shared by all worker tabs, so Booking never sees a burst.</li>
            <li>If Booking shows a bot check, the worker stops for 24 hours and emails the list; it never tries to get past it.</li>
            <li>Dorm competitors are priced per bed (1 adult); private ones per room (2 adults).</li>
            <li>"Not found" means the name + city search had no confident match: paste the hotel's Booking.com link on the competitor.</li>
          </ul>
        </section>
      </div>
      <section class="card panel" aria-labelledby="rvsh-wl-h">
        <div class="mod-h"><div><h3 id="rvsh-wl-h"><svg class="i"><use href="#file"/></svg>Worker log <span class="muted">Updated 5:40 pm IST</span></h3></div><button class="btn-ghost" type="button" data-rvm-x="Refresh">Refresh</button></div>
        <div class="tbl-wrap rvm-tw"><table class="compact rvsh-lg"><thead><tr><th>Time (IST)</th><th>Level</th><th>Property</th><th>What happened</th></tr></thead><tbody id="rvsh-wl"></tbody></table></div>
        <div class="rvsh-more"><button class="btn-ghost" type="button" id="rvsh-wl-more" aria-expanded="false">Show all 150 rows</button></div>
      </section>
`;
h = h.slice(0, ai + anchor.length) + add + h.slice(ai + anchor.length);

// ---------- JS ----------
const js1 = h.indexOf("  fill('rvsh-log'"); must(js1 > 0, 'log js');
const code = `  const SH_RQ = ${JSON.stringify(RQ)};
  fill('rvsh-rq', SH_RQ.map(c => '<tr>' + td(c[0]) + td('<b>' + esc(c[1]) + '</b>') + td(c[2]) + td(c[3] || '-') + td('<span class="chip ' + (c[4] === 'done' ? 'good' : 'act') + ' nodot">' + c[4] + '</span>') + tn(c[5] || '-') + td(c[6]) + td(esc(c[7]) || '', 'wrap') + '</tr>').join(''));
  const SH_LOG = ${JSON.stringify(LOG)};
  const shLog = all => fill('rvsh-wl', (all ? SH_LOG : SH_LOG.slice(0, 20)).map(c => '<tr>' + td(c[0]) + td('<span class="chip ' + (c[1] === 'warn' ? 'watch' : 'na') + ' nodot">' + c[1] + '</span>') + td(esc(c[2]), 'wrap') + td(esc(c[3]), 'wrap') + '</tr>').join(''));
  shLog(false);
  $('#rvsh-wl-more').addEventListener('click', e => { const b = e.currentTarget, all = b.getAttribute('aria-expanded') !== 'true'; shLog(all); b.setAttribute('aria-expanded', all); b.textContent = all ? 'Show latest 20 rows' : 'Show all 150 rows'; });
`;
h = h.slice(0, js1) + code + h.slice(js1);

// ---------- CSS ----------
rep1('#view-rv-shopper .rvsh-bk .chip{white-space:normal}', `#view-rv-shopper .rvsh-bk .chip{white-space:normal}
#view-rv-shopper .rvsh-rqt td,#view-rv-shopper .rvsh-lg td{vertical-align:top}
#view-rv-shopper .rvsh-lg{table-layout:fixed;width:100%}
#view-rv-shopper .rvsh-lg th:nth-child(1){width:110px}#view-rv-shopper .rvsh-lg th:nth-child(2){width:80px}#view-rv-shopper .rvsh-lg th:nth-child(3){width:170px}
#view-rv-shopper .rvsh-al{display:flex;align-items:flex-end;gap:10px}
#view-rv-shopper .rvsh-al .fld{flex:1;min-width:0}
#view-rv-shopper .rvsh-how{margin:0;padding-left:18px;display:grid;gap:6px;font-size:var(--fs-13);color:var(--ink)}
#view-rv-shopper .rvsh-more{display:flex;justify-content:center;padding-top:10px}`, 'css');

fs.writeFileSync(F, h);
console.log('fix161 done on ' + F);
