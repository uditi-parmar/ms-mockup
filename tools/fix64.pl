#!/usr/bin/perl
# Offer Letter & Templates:
#  1. people are shown with (made-up) names instead of "Employee 137" style placeholders;
#  2. Appraisal: Jawai appraisal letter and MVR appraisal letter each have their own draft, fields (as listed on the
#     live Letter Templates cards) and letter preview. Switching template keeps each template's drafts separately.
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* fix64 */') >= 0;
my $a = index($s, '/* ---------- fix63: HR / Hiring / Offer Letter'); die "fix63 block" if $a < 0;
my $b = index($s, '/* ---------- Founder area tabs ---------- */', $a); die "block end" if $b < 0;
my $k = substr($s, $a, $b - $a);
sub rep { my ($old, $new, $what) = @_; my $i = index($k, $old); die "$what not found" if $i < 0; die "$what not unique" if index($k, $old, $i + 1) >= 0; substr($k, $i, length $old) = $new; }

# 1. names
rep('Name this letter (e.g. Offer: Employee 152)', 'Name this letter (e.g. Offer: Riya Kapoor)', 'upload placeholder');
my %N = (137 => 'Rakesh Choudhary', 138 => 'Ankita Saxena', 139 => 'Manoj Yadav', 140 => 'Deepak Rawat', 141 => 'Sunita Meena', 142 => 'Faizan Shaikh',
  143 => 'Lokesh Bishnoi', 144 => 'Pankaj Bisht', 145 => 'Shreya Naik', 146 => 'Joel Fernandes', 147 => 'Tanvi Agarwal', 148 => 'Harish Gurjar', 152 => 'Kavita Sharma');
my $n = 0; $n += ($k =~ s/Employee (\d{3})\b/exists $N{$1} ? $N{$1} : "Employee $1"/ge);
die "no names replaced" unless $n > 10;
die "placeholder left" if $k =~ /Employee 1[3-5]\d/;

# 2. Jawai / MVR appraisal fields
rep(q~    promotion: [['EMPLOYEE'~, q~    appraisalJ: [['LETTER', [['date','Letter date','d',1,'',today], ['ref','Ref. no.','t',1]]],
      ['EMPLOYEE', [['name','Employee name','t',1], ['des','Current designation','t',1], ['first','First name (for "Dear ...")','t',0,'Leave blank to use the first word of the name.']]],
      ['APPRAISAL', [['ctc','Revised CTC (INR)','n',1], ['wef','With effect from','d',1], ['next','Next appraisal in','m',1,'Month and year. Filled as the coming April, as in HR\'s template.','2027-04']]]],
    appraisalM: [['EMPLOYEE', [['name','Employee name','t',1], ['des','Current designation','t',1], ['first','First name (for "Dear ...")','t',0,'Leave blank to use the first word of the name.']]],
      ['APPRAISAL', [['ctc','Revised CTC (INR)','n',1], ['wef','With effect from','d',1], ['next','Next appraisal in','m',1,'Month and year. Filled as the coming April, as in HR\'s template.','2027-04']]],
      ['MANAGER', [['mname','Manager\'s name','t',1], ['mdes','Manager\'s designation','t',1]]],
      ['SIGNED BY', [['sign','Signed by',SIGN,1,'HR\'s template: HR Head, or the manager\'s name and designation.','HR Head: Kavita Sharma']]]],
    promotion: [['EMPLOYEE'~, 'F entries');
# previews (sample wording: these two templates were not opened on live)
my $body = q~<p>To,</p><p>${B(nm)},</p><p>${x(v.des)},</p><p>Sub: ${B('Appraisal Letter')}</p><p>Dear ${B(first)},</p><p class="ol-j">We are pleased to inform you that after reviewing your performance over the year, your salary has been revised to ${B(rs(v.ctc))} CTC with effect from ${B(dmy(v.wef))}. The revised salary structure is attached. All other terms and conditions of your letter of appointment remain unchanged. The next appraisal shall be done in ${B(mon(v.next))}.</p><p>Once again, congratulations on your success, and cheers to more good work in the future.</p><p>Please sign and return the duplicate copy as a token of your acceptance.</p><p>Wish you all the best.</p>~;
rep(q~      custom: `<p>${esc(dmy(v.date))}</p>~, qq~      appraisalJ: `<p class="ol-rr"><span>Ref. No.: \${x(v.ref)}</span><span>Date: \${esc(dmy(v.date))}</span></p>$body<p class="ol-gap">Regards,<br>HR Head<br>Moustache Jawai</p>\${PS}`,
      appraisalM: `$body<p class="ol-gap">Regards,<br>\${x(v.mname)}<br>\${x(v.mdes)}<br>Moustache</p>\${PS}`,
      custom: `<p>\${esc(dmy(v.date))}</p>~, 'previews');
rep(q~${t.pages} page${t.pages > 1 ? 's' : ''}</span>~, q~${t.pages} page${t.pages > 1 ? 's' : ''}</span>${['appraisal','promotion'].includes(k) ? '' : '<span class="ol-smp">sample wording</span>'}~, 'sample note');
rep(q~<p class="ol-edh"><b>${esc(t.doc)}:~, q~<p class="ol-edh"><b>${esc(t.k === 'appraisal' && dr.tpl ? ['', 'Jawai Appraisal Letter', 'MVR Appraisal Letter'][dr.tpl] : t.doc)}:~, 'editor heading');
rep(q~const fkOf = (t, dr) => t.k === 'offer' && dr && dr.tpl === 2 ? 'intern' : t.k;~,
    q~const fkOf = (t, dr) => t.k === 'offer' && dr && dr.tpl === 2 ? 'intern' : t.k === 'appraisal' && dr && dr.tpl ? ['appraisal', 'appraisalJ', 'appraisalM'][dr.tpl] : t.k;~, 'fkOf');
# sample drafts for the two templates, kept per template
my $seed = q~  S.promotion.drafts.push(~; my $i = index($k, $seed); die "seed anchor" if $i < 0;
substr($k, $i, 0) = q~  /* fix64 */ S.appraisal.byTpl = [null,
    {drafts:[{name:'Rohan Mehta', tpl:1, meta:'IHPL9913 · Commi II · Jawai Luxuria', v:blank('appraisalJ', {ref:'JAW/HR/2026/114', name:'Rohan Mehta', des:'Commi II', ctc:'19,450', wef:'2026-10-01'})}], cur:0, sent:[]},
    {drafts:[{name:'Sneha Iyer', tpl:2, meta:'IHPL9914 · Front Office Executive · Goa Luxuria', v:blank('appraisalM', {name:'Sneha Iyer', des:'Front Office Executive', ctc:'27,300', wef:'2026-10-01', mname:'Arvind Nair', mdes:'General Manager'})}], cur:0, sent:[]}];
  const swapTpl = (st, i) => { if(!st.byTpl || i === st.tpl) return; st.byTpl[st.tpl] = {drafts:st.drafts, cur:st.cur, sent:st.sent}; const nx = st.byTpl[i] || {drafts:[], cur:-1, sent:[]}; st.drafts = nx.drafts; st.cur = nx.cur; st.sent = nx.sent; st.adding = false; };
~;
rep(q~if(t.g === 'emp' && dr) dr.tpl = i; else {~, q~if(t.k === 'appraisal'){ swapTpl(st, i); st.tpl = i; } else if(t.g === 'emp' && dr) dr.tpl = i; else {~, 'template click');
rep(q~if(t2.modes) s2.mode = 'gen'; s2.tpl = tp;~, q~if(t2.modes) s2.mode = 'gen'; swapTpl(s2, tp); s2.tpl = tp;~, 'template library open');
rep(q~v:blank(t.k, fromPerson(p, t.k))~, q~v:blank(fkOf(t, {tpl:st.tpl}), fromPerson(p, t.k))~, 'addPerson fields');
rep(q~const n = S[t.k].drafts.length;~, q~const n = S[t.k].drafts.length + (S[t.k].byTpl || []).reduce((a, x, i) => a + (x && i !== S[t.k].tpl ? x.drafts.length : 0), 0);~, 'nav count');
substr($s, $a, $b - $a) = $k;

my $css = "/* fix64 */\n.ol-rr{display:flex;justify-content:space-between;gap:12px}\n.ol-smp{margin-left:auto;padding:1px 8px;border-radius:999px;background:var(--surface-2);border:1px solid var(--border);font-size:11px;font-weight:600;color:var(--muted)}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok ($n names)\n";
