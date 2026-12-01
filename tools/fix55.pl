#!/usr/bin/perl
# HR Overview "Headcount and exits" chart: show the month's attrition % (exits / active headcount) on each exits bar.
# Adds an optional barLabel(d) to the shared combo() chart, used only by the HR Overview chart.
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, 'cfg.barLabel') >= 0;
sub rep { my ($old, $new, $what) = @_; my $i = index($s, $old); die "$what not found" if $i < 0; die "$what not unique" if index($s, $old, $i + 1) >= 0; substr($s, $i, length $old) = $new; }

# 1. combo(): optional label above each bar
rep(q~        s += `<rect x="${cx-bw/2}" y="${t}" width="${bw}" height="${base-t}" rx="5" class="${cfg.bar.cls}" data-i="${i}"/>`; }~,
    q~        s += `<rect x="${cx-bw/2}" y="${t}" width="${bw}" height="${base-t}" rx="5" class="${cfg.bar.cls}" data-i="${i}"/>`;
        if(cfg.barLabel) s += `<text x="${cx}" y="${t-6}" text-anchor="middle" class="bar-lbl" data-i="${i}">${cfg.barLabel(d)}</text>`; }~,
    'combo bar');

# 2. HR Overview chart: attrition label, tooltip line, legend and aria text
rep(q~    line: {key:'hc', axis:'left', cls:'ln2'},
    tip: d => `<b>${d.m}</b><span class="tr">Active headcount : ${d.hc}${d.m === 'Nov 26' ? '' : ' (estimated)'}</span><span class="tx">Exits : ${d.ex}${d.m === 'Nov 26' || d.m === 'Oct 26' ? '' : ' (estimated)'}</span>`,~,
    q~    line: {key:'hc', axis:'left', cls:'ln2'},
    barLabel: d => (d.ex / d.hc * 100).toFixed(1) + '%',
    tip: d => `<b>${d.m}</b><span class="tr">Active headcount : ${d.hc}${d.m === 'Nov 26' ? '' : ' (estimated)'}</span><span class="tx">Exits : ${d.ex}${d.m === 'Nov 26' || d.m === 'Oct 26' ? '' : ' (estimated)'}</span><span class="ta">Attrition : ${(d.ex / d.hc * 100).toFixed(1)}% (exits / active headcount)</span>`,~,
    'HR overview chart config');
rep(q~<div class="ck-legend"><span><i class="sw exit-sw"></i>Exits</span><span><i class="sw bar-sw"></i>Active headcount</span></div></div>
          <div class="chart-wrap" id="hro-wrap"><svg id="hro-chart" role="img" aria-label="Active headcount and exits, Jun 26 to Nov 26. Hover a month for details."></svg>~,
    q~<div class="ck-legend"><span><i class="sw exit-sw"></i>Exits <span class="muted">(label: attrition %)</span></span><span><i class="sw bar-sw"></i>Active headcount</span></div></div>
          <div class="chart-wrap" id="hro-wrap"><svg id="hro-chart" role="img" aria-label="Active headcount, exits and monthly attrition percentage, Jun 26 to Nov 26. Hover a month for details."></svg>~,
    'HR overview legend');

# 3. Incomplete profiles table (a design addition: live MS has no such list yet; sample data, placeholder names)
rep(q~      <section class="card panel" aria-labelledby="hro-os-h">~,
    q~      <section class="card panel" aria-labelledby="hro-ip-h">
        <div class="mod-h"><h3 id="hro-ip-h">Incomplete profiles <span class="muted" id="hro-ip-n"></span></h3><div class="hro-ip-act"><div class="seg sm" id="hro-ip-f" role="group" aria-label="Filter by what is missing"><button type="button" aria-pressed="true" data-f="">All</button><button type="button" aria-pressed="false" data-f="KYC">KYC</button><button type="button" aria-pressed="false" data-f="Bank">Bank</button><button type="button" aria-pressed="false" data-f="Docs">Documents</button><button type="button" aria-pressed="false" data-f="Contact">Contact</button></div><button class="btn-ghost sm" type="button" id="hro-ip-all">Remind all</button></div></div>
        <div class="tbl-wrap"><table class="compact hr2-rows hro-ip"><thead><tr><th>Employee</th><th>Property</th><th>Department</th><th>Missing</th><th>Profile</th><th>Joined</th><th></th></tr></thead><tbody id="hro-ip"></tbody></table></div>
        <p class="mt-note">Least complete first. A profile is complete when photo, KYC (Aadhaar, PAN), bank details, emergency contact and joining documents are all in. Design addition: this list is not on live MS yet, so the rows are sample data.</p>
      </section>
      <section class="card panel" aria-labelledby="hro-os-h">~,
    'open seats section');
rep(q~  const SEATS = [['Udaipur Verandah'~,
    q~  /* Incomplete profiles (sample data) */
  const IPG = {'Photo':'Docs','Aadhaar':'KYC','PAN':'KYC','Bank details':'Bank','Emergency contact':'Contact','Address proof':'Docs','Joining documents':'Docs'};
  const IP = [['IHPL9006','Employee 23','Steward','Goa Luxuria','F&B - Service','18 Nov 26',['Aadhaar','PAN','Bank details','Emergency contact','Joining documents']],
    ['IHPL9008','Employee 24','Steward','Goa Luxuria','F&B - Service','17 Nov 26',['PAN','Bank details','Address proof','Joining documents']],
    ['IHPL9009','Employee 27','Associate','Kings Abode Ranakpur','Front Desk','12 Nov 26',['Photo','Bank details','Emergency contact']],
    ['IHPL9010','Employee 28','Associate','Gokarna Luxuria','Housekeeping','9 Nov 26',['PAN','Address proof','Joining documents']],
    ['IHPL9005','Employee 30','Supervisor','Udaipur Verandah','Housekeeping','3 Nov 26',['Bank details','Emergency contact']],
    ['IHPL9001','Employee 31','Associate','Mussoorie Select','Housekeeping','28 Oct 26',['Photo','Address proof']],
    ['IHPL9007','Employee 25','Manager','Jaipur Hostel','F&B - Service','21 Oct 26',['Emergency contact']],
    ['IHPL9004','Employee 40','Commi II','Head Office','Kitchen - Production','2 Sep 26',['Joining documents']]];
  const IPTOTAL = 7, ipSent = new Set();
  let ipF = '';
  const drawIP = () => {
    const rows = IP.filter(r => !ipF || r[6].some(m => IPG[m] === ipF));
    $('#hro-ip-n').textContent = `${rows.length} of ${IP.length} shown`;
    $('#hro-ip').innerHTML = rows.map(r => { const pct = Math.round((IPTOTAL - r[6].length) / IPTOTAL * 100);
      return `<tr data-go="hr-emp">${td(`<a class="hr2-a" href="#hr-emp">${r[1]}</a><small class="hr-s">${r[0]} · ${r[2]}</small>`)}${td(r[3])}${td(r[4])}`
        + `<td class="hro-ip-m">${r[6].map(m => `<span class="chip ${IPG[m] === 'KYC' || IPG[m] === 'Bank' ? 'act' : 'watch'} nodot">${m}</span>`).join('')}</td>`
        + `<td class="hro-ip-p"><span class="hro-bar"><i style="width:${pct}%" class="${pct < 50 ? 'lo' : pct < 80 ? 'mid' : ''}"></i></span><b class="num">${pct}%</b></td>`
        + td(r[5], 'num')
        + `<td class="r">${ipSent.has(r[0]) ? '<span class="chip good">Reminded</span>' : `<button class="btn-ghost sm hro-ip-r" type="button" data-c="${r[0]}">Remind</button>`}</td></tr>`; }).join('')
      || `<tr><td colspan="7"><span class="mt-note">No profile is missing that.</span></td></tr>`; };
  on('#hro-ip-f', 'click', e => { const b = e.target.closest('button'); if(!b) return; ipF = b.dataset.f; $('#hro-ip-f').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawIP(); });
  on('#hro-ip', 'click', e => { const b = e.target.closest('.hro-ip-r'); if(!b) return; e.stopPropagation(); ipSent.add(b.dataset.c); drawIP();
    const r = IP.find(x => x[0] === b.dataset.c); say(`Reminder sent to ${r[1]} to add: ${r[6].join(', ')}.`); });
  on('#hro-ip-all', 'click', () => { IP.forEach(r => ipSent.add(r[0])); drawIP(); say(`Reminders sent to ${IP.length} people with incomplete profiles.`); });
  if($('#hro-ip')) drawIP();
  const SEATS = [['Udaipur Verandah'~,
    'seats data');

# 4. CSS
my $css = "/* fix55: attrition % above the exits bars; incomplete profiles table */\n.chart-wrap svg .bar-lbl{font:600 10.5px var(--font);fill:var(--act-fg)}\n.tip .ta{display:block;color:var(--ink-2)}\n"
  . ".hro-ip-act{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n"
  . ".tbl-wrap:has(> .hro-ip){max-height:none}\n.hro-ip td{vertical-align:middle}\n.hro-ip .hr-s{display:block}\n"
  . ".hro-ip-m{white-space:normal!important}\n.hro-ip-m .chip{margin:2px 4px 2px 0;white-space:nowrap}\n"
  . "main.view table td.hro-ip-p{white-space:nowrap!important}\n.hro-bar{display:inline-block;width:72px;height:6px;border-radius:4px;background:var(--line);vertical-align:middle;margin-right:8px;overflow:hidden}\n"
  . ".hro-bar i{display:block;height:100%;border-radius:4px;background:var(--good-fg)}\n.hro-bar i.mid{background:var(--watch-fg)}\n.hro-bar i.lo{background:var(--act-fg)}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
