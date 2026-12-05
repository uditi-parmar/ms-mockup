// fix105: Budgets > Salary Budget tab. On live (/budget/salary) this page is founder-only: the capture
// account sees the access screen, so the mockup shows that screen, not invented salary data.
const fs = require('fs'); const F = 'mms-home.html'; let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-bp-sal"')) { console.log('fix105 already applied'); process.exit(1); }
const rep1 = (a, b, l) => { if (!h.includes(a)) { console.error('fix105: missing ' + l); process.exit(2); } h = h.replace(a, b); };
const V = `    <main class="content view mtv fnv bpv" id="view-bp-sal" hidden>
      <section class="f-head">
        <div><div class="crumb">Budget and P&amp;L <span>/</span> Budgets</div><h1>Salary Budget</h1><p class="mt-note">Founder access only</p></div>
      </section>
      <section class="card panel">
        <div class="mt-empty pp-big"><svg class="i"><use href="#lock"/></svg><b>You currently don't have access to this screen</b><span>If you need this screen for your work, report it and the MS team will look at it.</span>
          <div class="hlp-ctl"><a class="btn-ghost sm" href="#mp-overview">Open My Portal</a><button class="btn-ghost sm" type="button" data-rvm-x="Report a problem">Report a problem</button><a class="btn-solid" href="#home">Go to Home</a></div></div>
      </section>
    </main>
`;
{ const s = h.indexOf('id="view-bp-rev"'); const e = h.indexOf('\n    </main>', s) + '\n    </main>\n'.length; h = h.slice(0, e) + V + h.slice(e); }
rep1('          <a href="#bp-rev" data-fv="bp-rev">Revenue Budget</a>\n', '          <a href="#bp-rev" data-fv="bp-rev">Revenue Budget</a>\n          <a href="#bp-sal" data-fv="bp-sal">Salary Budget</a>\n', 'nav');
rep1("'bp-rev':'view-bp-rev',", "'bp-rev':'view-bp-rev', 'bp-sal':'view-bp-sal',", 'views');
rep1("['bpbud-sub','[data-bpbud]',h => h==='bp-rev']", "['bpbud-sub','[data-bpbud]',h => h==='bp-rev'||h==='bp-sal']", 'subs');
rep1(`'bp-rev':"MMS Budget and P&L Revenue Budget",`, `'bp-rev':"MMS Budget and P&L Revenue Budget", 'bp-sal':"MMS Budget and P&L Salary Budget",`, 'titles');
fs.writeFileSync(F, h); console.log('fix105 done');
