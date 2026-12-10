// fix165 (user request 10 Dec 2026): My requests and History used the same table. My requests now answers "where is my
// request" (Waiting for, Bookings); History answers "where did I go and what did it cost" (Nights, Cost) and lists finished
// trips only, so no trip is in both.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes("['Waiting for', 16")) { console.log('fix165 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix165: ' + m); process.exit(2); } };
const rep1 = (a, b) => { must(h.split(a).length === 2, 'expected once: ' + a.slice(0, 80)); h = h.replace(a, () => b); };
const cut = (a, b, t) => { const s = h.indexOf(a), e = h.indexOf(b, s); must(s > 0 && e > s, a); h = h.slice(0, s) + t + h.slice(e); };

cut("  const cols = [['Request', 16, 'id'], ['Destination'", "  const myL = list(", `  const waits = r => r.status === 'Pending' ? (r.l1[0] === 'Pending' ? 'Reporting manager' : 'Department head') : r.status === 'Approved' && queue(r) && !done(r) ? 'Booking desk' : '-';
  const open2 = r => /Approved|Pending/.test(r.status), nights = r => Math.round((Date.parse(back(r)) - Date.parse(r.dep)) / DAY), cost = r => r.status === 'Approved' ? r.budget : null;
  const dest = r => \`<td>\${el(r.dest, 'nm')}\${el(r.purpose, 'muted')}</td><td class="num">\${span(r)}</td>\`;
  /* My requests: pending, upcoming and current. History: finished. A trip is never in both. */
  const past = r => r.status !== 'Pending' && !cur(r);
`);
rep1("list('#tvm-l', {ph:'Request, city or purpose', cols, filters:[STAT], rows: () => mine().filter(r => cur(r) || r.submitted === TODAY)", `list('#tvm-l', {ph:'Request, city or purpose', cols:[['Request', 14, 'id'], ['Destination', 20, 'dest'], ['Dates', 18, 'dep'], ['Waiting for', 16, waits], ['Bookings', 13, r => open2(r) && r.items && r.items.length ? r.items.filter(i => i.done).length / r.items.length : -1], ['Status', 11, 'status'], ['', 8, null, 'r']],
    filters:[{key:'wt', label:'Waiting for', all:'Anyone', opts: () => ['Reporting manager','Department head','Booking desk'], test: (r, v) => waits(r) === v}, STAT], rows: () => mine().filter(r => !past(r))`);
rep1("    row: r => line(r) + `<td class=\"r\">${open(r)}</td>`, empty:'No travel requests yet.", "    row: r => `<td><a class=\"link num\" href=\"#tv-req-${r.id}\">${r.id}</a><span class=\"muted trv-el\">Sent ${fmtD(r.submitted)}</span></td>${dest(r)}<td>${el(waits(r))}</td><td>${open2(r) ? prog(r) : '-'}</td><td>${chip(r.status)}</td><td class=\"r\">${open(r)}</td>`, empty:'No travel requests yet.");
rep1("list('#tvh-l', {ph:'Request, city or purpose', cols, filters:[", "list('#tvh-l', {ph:'City, purpose or request', cols:[['Destination', 24, 'dest'], ['Dates', 20, 'dep'], ['Nights', 9, nights, 'r'], ['Transport', 14, 'mode'], ['Cost (est.)', 13, r => cost(r) ?? -1, 'r'], ['Status', 12, 'status'], ['', 8, null, 'r']], filters:[");
rep1("[['3','Last 3 months'],['12','Last 12 months']], test: () => true}, STAT],", "[['3','Last 3 months'],['12','Last 12 months']], test: () => true}, {...STAT, opts: () => ['Approved','Rejected','Cancelled']}],");
rep1("mine().filter(r => r.dep <= TODAY && r.dep >= from)", "mine().filter(r => past(r) && r.dep >= from)");
rep1("    row: r => line(r) + `<td class=\"r\">${open(r)}</td>`, empty:'No trips in this period.'", "    row: r => `${dest(r)}<td class=\"r num\">${nights(r)}</td><td>${el(r.mode || '-')}</td><td class=\"r num\">${cost(r) == null ? '-' : inr(cost(r))}</td><td>${chip(r.status)}</td><td class=\"r\">${open(r)}</td>`, empty:'No finished trips in this period.'");
rep1("['Request','Destination','Departure','Return','Transport','Budget','Status','Purpose'], ...rows.map(r => [r.id, r.dest, r.dep, r.ret, r.mode, r.budget, r.status, r.purpose])", "['Destination','Departure','Return','Nights','Transport','Cost (est.)','Status','Purpose','Request'], ...rows.map(r => [r.dest, r.dep, r.ret, nights(r), r.mode, cost(r), r.status, r.purpose, r.id])");
rep1('Your own travel · trips whose departure falls in the selected period</p>', 'Your finished trips · where you went and what it cost</p>');
rep1('Newest first · older trips live in History', 'Pending, upcoming and current trips · newest first · finished trips move to History');
rep1('.trv-l .trv-t th.r:not(:last-child){padding-right:24px}', '.mtv .trv-l .trv-t th.r:not(:last-child){padding-right:24px !important}');
rep1('.trv-l .trv-t td.r.num,', '.mtv .trv-l .trv-t td.r.num,');
fs.writeFileSync(F, h); console.log('fix165 ok', F);
