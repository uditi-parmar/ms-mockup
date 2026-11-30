#!/usr/bin/perl
# HR module: one sidebar item and one view per live page (People, Hiring, Exits, Attendance, Payroll, Assets,
# Analytics, Settings groups, plus Uniforms and Location HR). Replaces the fix43 sidebar block, views, routing,
# titles and JS; the fix43 CSS stays (the new views reuse it) and new CSS is added before .chip.band-top{.
# Usage: perl tools/fix49.pl mms-home.html tools
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
sub rep1 { my ($s, $old, $new, $what) = @_; my $i = index($$s, $old); die "$what not found" if $i < 0;
  die "$what not unique" if index($$s, $old, $i + 1) >= 0; substr($$s, $i, length $old) = $new; }
my $s = slurp($html);
die "already applied" if index($s, 'id="view-hr-emp"') >= 0;

# 1. sidebar block (fix43 nav, verbatim)
rep1(\$s, slurp("$dir/hr-nav.html"), slurp("$dir/hr2-nav.html"), 'HR sidebar block');

# 2. views: drop every old view-hr-* main (they sit together, overview first, Team overview after) and insert the new ones there
my $a = index($s, '    <main class="content view mtv" id="view-hr-overview" hidden>'); die "old hr views start" if $a < 0;
my $b = index($s, '    <main class="content view mtv" id="view-tm-overview" hidden>', $a); die "old hr views end" if $b < 0;
my $old = substr($s, $a, $b - $a);
my $cnt = () = $old =~ /id="view-hr-/g; die "expected 15 old HR views, found $cnt" if $cnt != 15;
die "non-HR view inside the old HR block" if $old =~ /<main [^>]*id="view-(?!hr-)/;
substr($s, $a, $b - $a) = slurp("$dir/hr2-views.html") . "\n";
die "old HR view left" if $s =~ /id="view-hr-(people|hiring|att-q|att-leave|payroll|analytics|an-head|an-perf|set-time|set-pay)"/;

# 3. links elsewhere that pointed at renamed HR pages
my %ren = ('hr-people' => 'hr-emp', 'hr-hiring' => 'hr-openpos', 'hr-att-q' => 'hr-punchap', 'hr-att-leave' => 'hr-lbal', 'hr-payroll' => 'hr-tds',
  'hr-analytics' => 'hr-wf', 'hr-an-head' => 'hr-head', 'hr-an-perf' => 'hr-perf', 'hr-set-time' => 'hr-hol', 'hr-set-pay' => 'hr-salc');
my $nl = 0; for my $k (keys %ren) { $nl += ($s =~ s/href="#\Q$k\E"/href="#$ren{$k}"/g); }
print "renamed links: $nl\n";

# 4. routing map, sub-groups, titles
my @P = (['overview','Overview'],
  ['emp','Employees'],['pos','Positions'],
  ['onb','Onboarding Request'],['forms','Forms Received'],['openreq','Opening requests'],['openpos','Open Positions'],['recruit','Recruitment Assignment'],['letters','Offer Letter & Templates'],
  ['resig','Resignation Requests'],['exits','Exit Requests'],['exitrep','Exit Report'],
  ['att','Attendance'],['punch','Punch Data'],['punchap','Punch Approvals'],['leave','Leave Requests'],['compoff','Comp-off Claims'],['reg','Regularization'],['lbal','Leave Balance'],['ledger','Comp Off Ledger'],['rules','Attendance Rules'],['matt','Monthly Attendance'],
  ['tds','TDS Dashboard'],['tds-classic','TDS: full page'],
  ['assets','Assets'],['itreq','Request IT Asset'],
  ['wf','Workforce & Attrition'],['wf-classic','Workforce & Attrition: full page'],['head','Headcount Analytics'],['perf','Performance Analytics'],['gaps','Tracking Gaps'],['reports','Reports'],
  ['settings','Settings'],['import','Bulk Import'],['fix','Data fix'],['hol','Holidays'],['shifts','Shifts'],['lf','Leave Formations'],['salc','Salary Components'],['doct','Document Templates'],
  ['uniform','Uniforms'],['lochr','Location HR']);
my $hv = 'const HVIEWS = {' . join(', ', map { "'hr-$_->[0]':'view-hr-$_->[0]'" } @P) . '};';
$s =~ s/const HVIEWS = \{[^\n]*\};/$hv/ or die "HVIEWS";
for (@P) { die "view-hr-$_->[0] missing" if index($s, qq{id="view-hr-$_->[0]"}) < 0; }

my $q = sub { '[' . join(',', map { "'hr-$_'" } @_) . ']' };
my $subs = join(', ',
  "['hrppl-sub','[data-hrppl]',h => " . $q->(qw(emp pos)) . ".includes(h)]",
  "['hrhir-sub','[data-hrhir]',h => " . $q->(qw(onb forms openreq openpos recruit letters)) . ".includes(h)]",
  "['hrexi-sub','[data-hrexi]',h => " . $q->(qw(resig exits exitrep)) . ".includes(h)]",
  "['hratt-sub','[data-hratt]',h => " . $q->(qw(att punch punchap leave compoff reg lbal ledger rules matt)) . ".includes(h)]",
  "['hrpay-sub','[data-hrpay]',h => " . $q->(qw(tds tds-classic)) . ".includes(h)]",
  "['hrast-sub','[data-hrast]',h => " . $q->(qw(assets itreq)) . ".includes(h)]",
  "['hran-sub','[data-hran]',h => " . $q->(qw(wf wf-classic head perf gaps reports)) . ".includes(h)]",
  "['hrset-sub','[data-hrset]',h => " . $q->(qw(settings import fix hol shifts lf salc doct)) . ".includes(h)]");
rep1(\$s, q{['hratt-sub','[data-hratt]',h => h.startsWith('hr-att')], ['hran-sub','[data-hran]',h => h==='hr-analytics'||h.startsWith('hr-an-')], ['hrset-sub','[data-hrset]',h => h==='hr-settings'||h.startsWith('hr-set-')]}, $subs, 'HR SUBS');

my $tq = sub { (my $t = shift) =~ s/'/\\'/g; $t };
my $titles = join(', ', map { "'hr-$_->[0]':'MMS HR " . $tq->($_->[1]) . "'" } @P);
$titles =~ s/MMS HR Overview/MMS HR Overview/;
rep1(\$s, q{'hr-overview':'MMS HR Overview', 'hr-people':'MMS HR People', 'hr-hiring':'MMS HR Hiring & onboarding', 'hr-exits':'MMS HR Exits & F&F', 'hr-att':'MMS HR Attendance', 'hr-att-q':'MMS HR Attendance approvals', 'hr-att-leave':'MMS HR Leave & rules', 'hr-payroll':'MMS HR Payroll', 'hr-assets':'MMS HR Assets', 'hr-analytics':'MMS HR Workforce & attrition', 'hr-an-head':'MMS HR Headcount', 'hr-an-perf':'MMS HR Performance & reports', 'hr-settings':'MMS HR Settings', 'hr-set-time':'MMS HR Holidays, shifts & leave', 'hr-set-pay':'MMS HR Pay & letters'}, $titles, 'HR titles');

# 5. JS: remove the fix43 HR script (it looks up element ids that no longer exist), add the new one before the same anchor
rep1(\$s, slurp("$dir/hr-js.js"), '', 'old HR script');
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp("$dir/hr2-js.js");

# 6. CSS before the same anchor as fix43
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/hr2-css.css");

# 7. every #hr- link must resolve to a view
my %v = map { ("hr-$_->[0]" => 1) } @P;
my @bad = grep { !$v{$_} } ($s =~ /href="#(hr-[a-z0-9-]+)"/g);
die "unresolved HR links: @bad" if @bad;

open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
