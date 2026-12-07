// fix133: Broker Portal section (user request 7 Dec 2026), built as live shows it (looked at, nothing clicked).
// Live sidebar: Overview, My leads (My leads, + Submit lead), Profile. This account is not set up as a broker on
// live, so Overview, My leads and Submit lead show only live's "account isn't fully set up" message, and Profile
// shows its six fields empty with live's note. Page notes for My leads and Submit lead are live's descriptions from
// its My leads group page. Live's empty-field dash is shown as "-" (no em dashes in UI text).
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-bk-ov"')) { console.log('fix133 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix133: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// ---------- sidebar ----------
rep1(`      <a href="#"><svg class="i"><use href="#building"/></svg>Broker Portal</a>\n`,
`      <a href="#bk-ov" class="parent" data-view="bk" aria-expanded="false"><svg class="i"><use href="#building"/></svg>Broker Portal<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="bk-sub" aria-label="Broker Portal sections" hidden>
        <a href="#bk-ov" data-fv="bk-ov">Overview</a>
        <a href="#bk-leads" data-bkld="1" class="has-dd">My leads<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="bkld-sub" hidden>
          <a href="#bk-leads" data-fv="bk-leads">My leads</a>
          <a href="#bk-new" data-fv="bk-new">+ Submit lead</a>
        </div>
        <a href="#bk-prof" data-fv="bk-prof">Profile</a>
      </div>\n`, 'sidebar placeholder');

// ---------- views ----------
const NOT_SET = `      <section class="card panel"><p class="empty-s">Your broker account isn't fully set up yet. Please contact your Moustache BD lead.</p></section>\n`;
const head = (id, crumb, title, note) => `    <main class="content view mtv fnv bpv bcv bkv" id="view-${id}" hidden>
      <section class="f-head">
        <div><div class="crumb">Broker Portal${crumb ? ` <span>/</span> ${crumb}` : ''}</div><h1>${title}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>
      </section>\n`;
const fields = ['Name', 'Email', 'Phone', 'Referral code', 'Status', 'Member since'];
const views = head('bk-ov', '', 'Broker Portal', '') + NOT_SET + '    </main>\n'
  + head('bk-leads', 'My leads', 'My leads', 'Leads you have submitted as a broker, with their current stage and totals open, won and lost.') + NOT_SET + '    </main>\n'
  + head('bk-new', 'My leads', 'Submit lead', 'Short form to submit a new hotel lead: property, location, rooms, owner contact and the product of interest.') + NOT_SET + '    </main>\n'
  + head('bk-prof', 'Profile', 'Profile', '') + `      <section class="card panel">
        <dl class="mp-dl">${fields.map(f => `<div><dt>${f}</dt><dd class="nul">-</dd></div>`).join('')}</dl>
        <p class="mt-note">To update phone or payout details, contact your Moustache BD lead.</p>
      </section>
    </main>\n`;
must(!/[—–]/.test(views), 'dash in UI text');
rep1('    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', views + '    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', 'view anchor');

// ---------- routing ----------
rep1('const SECTIONS = [', `const BKVIEWS = {'bk-ov':'view-bk-ov', 'bk-leads':'view-bk-leads', 'bk-new':'view-bk-new', 'bk-prof':'view-bk-prof'};\nconst SECTIONS = [`, 'SECTIONS start');
rep1(`, ['au','au-sub',AUVIEWS]];`, `, ['au','au-sub',AUVIEWS], ['bk','bk-sub',BKVIEWS]];`, 'SECTIONS end');
rep1('AUVIEWS, PHVIEWS), inSec', 'AUVIEWS, PHVIEWS, BKVIEWS), inSec', 'route list');
rep1('const SUBS = [', `const SUBS = [['bkld-sub','[data-bkld]',h => ["bk-leads","bk-new"].includes(h)], `, 'SUBS');
rep1(`'fn-setup':"MMS Finance Setup", `, `'fn-setup':"MMS Finance Setup", 'bk-ov':"MMS Broker Portal", 'bk-leads':"MMS Broker Portal My leads", 'bk-new':"MMS Broker Portal Submit lead", 'bk-prof':"MMS Broker Portal Profile", `, 'titles');
fs.writeFileSync(F, h);
console.log('fix133 done');
