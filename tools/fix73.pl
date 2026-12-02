#!/usr/bin/perl
# HR sidebar: the remaining live lower-tab cards become dropdown items too.
#  - Employees & positions: + Workforce analytics
#  - Hiring & onboarding and Assets & documents: the 7 letter cards (each opens its letter type on Offer Letter & Templates)
#  - Analytics & reports: + Workforce Property detail / Hiring & retention / Insights (each jumps to that section)
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, 'data-fv="hr-l-offer"') >= 0;
sub rep { my ($old, $new, $what) = @_; my $i = index($s, $old); die "$what not found" if $i < 0; die "$what not unique" if index($s, $old, $i + 1) >= 0; substr($s, $i, length $old) = $new; }
my @L = (['offer','Offer of Employment'],['appoint','Appointment'],['intern','Internship'],['exp','Experience'],['transfer','Transfer &amp; Designation'],['custom','Custom Letters'],['templates','Letter Templates']);
my $it = sub { my ($h, $t) = @_; qq{          <a href="#$h" data-fv="$h">$t</a>\n} };
# sidebar items
rep($it->('hr-emp', 'Employees'), $it->('hr-wf-emp', 'Workforce analytics') . $it->('hr-emp', 'Employees'), 'workforce item');
rep($it->('hr-letters', 'Offer Letter &amp; Templates'), join('', map { $it->("hr-l-$_->[0]", $_->[1]) } @L), 'hiring letters');
rep($it->('hr-itacc', 'IT Access'), $it->('hr-itacc', 'IT Access') . join('', map { $it->("hr-d-$_->[0]", $_->[1]) } @L), 'documents letters');
rep($it->('hr-wf', 'Workforce &amp; Attrition'), $it->('hr-wf', 'Workforce &amp; Attrition') . $it->('hr-wf-prop', 'Workforce: Property detail') . $it->('hr-wf-hire', 'Workforce: Hiring &amp; retention') . $it->('hr-wf-ins', 'Workforce: Insights'), 'workforce sections');
# routes (aliases of existing pages)
my %A = ('hr-wf-emp'=>'hr-wf', 'hr-wf-prop'=>'hr-wf', 'hr-wf-hire'=>'hr-wf', 'hr-wf-ins'=>'hr-wf', map { ("hr-l-$_->[0]"=>'hr-letters', "hr-d-$_->[0]"=>'hr-letters') } @L);
rep(q~'hr-addemp':'view-tm-addemp', ~, q~'hr-addemp':'view-tm-addemp', ~ . join('', map { "'$_':'view-$A{$_}', " } sort keys %A), 'HVIEWS aliases');
my %T = ('hr-wf-emp'=>'Workforce analytics', 'hr-wf-prop'=>'Workforce Property detail', 'hr-wf-hire'=>'Workforce Hiring & retention', 'hr-wf-ins'=>'Workforce Insights', map { my $t = $_->[1]; $t =~ s/&amp;/&/; ("hr-l-$_->[0]"=>$t, "hr-d-$_->[0]"=>$t) } @L);
rep(q{'hr-emp':'MMS HR Employees', }, q{'hr-emp':'MMS HR Employees', } . join('', map { "'$_':'MMS HR $T{$_}', " } sort keys %T), 'titles');
# dropdown groups
my $q = sub { join(',', map { "'$_'" } @_) };
rep(q{['hrppl-sub','[data-hrppl]',h => ['hr-emp','hr-pos','hr-import'].includes(h)]}, q{['hrppl-sub','[data-hrppl]',h => [} . $q->('hr-wf-emp','hr-emp','hr-pos','hr-import') . q{].includes(h)]}, 'ppl group');
rep(q{'hr-hiran','hr-letters'].includes(h)]}, q{'hr-hiran','hr-letters',} . $q->(map { "hr-l-$_->[0]" } @L) . q{].includes(h)]}, 'hiring group');
rep(q{['hrast-sub','[data-hrast]',h => ['hr-assets','hr-itreq','hr-itacc'].includes(h)]}, q{['hrast-sub','[data-hrast]',h => [} . $q->('hr-assets','hr-itreq','hr-itacc', map { "hr-d-$_->[0]" } @L) . q{].includes(h)]}, 'assets group');
rep(q{['hran-sub','[data-hran]',h => ['hr-wf',}, q{['hran-sub','[data-hran]',h => ['hr-wf','hr-wf-prop','hr-wf-hire','hr-wf-ins',}, 'analytics group');
# open the right letter / section after routing
my $js = q~/* ---------- fix73: sidebar items that open part of a page (a letter type, a Workforce section) ---------- */
(() => {
  const LT = {offer:'offer', appoint:'appoint', intern:'intern', exp:'exp', transfer:'transfer', custom:'custom', templates:'templates'};
  const WF = {'hr-wf-prop':'hrw-pd-h', 'hr-wf-hire':'hrw-hr-h', 'hr-wf-ins':'hrw-in-h'};
  const go = () => { const h = location.hash.slice(1); const m = h.match(/^hr-[ld]-(\w+)$/);
    if(m && LT[m[1]]){ const b = document.querySelector(`#ol-nav [data-olt="${LT[m[1]]}"]`); if(b) b.click(); return; }
    if(WF[h]){ const t = document.getElementById(WF[h]); if(t) setTimeout(() => t.closest('section').scrollIntoView({block:'start'}), 30); } };
  addEventListener('hashchange', () => setTimeout(go, 0)); setTimeout(go, 0);
})();

~;
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = $js;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
