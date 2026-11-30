#!/usr/bin/perl
# Add the HR module: sidebar parent + sub-items, 18 views, routing, CSS and JS.
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
sub rep1 { my ($s, $old, $new, $what) = @_; my $i = index($$s, $old); die "$what not found" if $i < 0;
  die "$what not unique" if index($$s, $old, $i + 1) >= 0; substr($$s, $i, length $old) = $new; }
my $s = slurp($html);
die "already applied" if index($s, 'id="view-hr-overview"') >= 0;

# 1. sidebar: dead HR link -> parent + subnav
rep1(\$s, qq{      <a href="#"><svg class="i"><use href="#users"/></svg>HR</a>\n}, slurp("$dir/hr-nav.html"), 'HR link');

# 2. views after the Daily readings view
my $a = index($s, '    <main class="content view" id="view-mt-hlp-read" hidden>'); die "hlp-read view" if $a < 0;
my $b = index($s, "    </main>\n", $a); die "hlp-read end" if $b < 0; $b += length("    </main>\n");
substr($s, $b, 0) = "\n" . slurp("$dir/hr-views.html");

# 3. routing
my $hv = q{const HVIEWS = {'hr-overview':'view-hr-overview', 'hr-people':'view-hr-people', 'hr-hiring':'view-hr-hiring', 'hr-exits':'view-hr-exits', 'hr-att':'view-hr-att', 'hr-att-q':'view-hr-att-q', 'hr-att-leave':'view-hr-att-leave', 'hr-payroll':'view-hr-payroll', 'hr-assets':'view-hr-assets', 'hr-analytics':'view-hr-analytics', 'hr-an-head':'view-hr-an-head', 'hr-an-perf':'view-hr-an-perf', 'hr-settings':'view-hr-settings', 'hr-set-time':'view-hr-set-time', 'hr-set-pay':'view-hr-set-pay'};};
rep1(\$s, q{const SECTIONS = [}, "$hv\nconst SECTIONS = [", 'SECTIONS');
rep1(\$s, q{['maint','mt-sub',TVIEWS]];}, q{['maint','mt-sub',TVIEWS], ['hr','hr-sub',HVIEWS]];}, 'SECTIONS list');
rep1(\$s, q{['hlp-sub','[data-hlpgrp]',h => h.startsWith('mt-hlp')]];},
  q{['hlp-sub','[data-hlpgrp]',h => h.startsWith('mt-hlp')], ['hratt-sub','[data-hratt]',h => h.startsWith('hr-att')], ['hran-sub','[data-hran]',h => h==='hr-analytics'||h.startsWith('hr-an-')], ['hrset-sub','[data-hrset]',h => h==='hr-settings'||h.startsWith('hr-set-')]];}, 'SUBS');
rep1(\$s, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS)}, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS)}, 'route all');
rep1(\$s, q~'mt-spend':'MMS Spend & stock'})[h]~,
  q~'mt-spend':'MMS Spend & stock', 'hr-overview':'MMS HR Overview', 'hr-people':'MMS HR People', 'hr-hiring':'MMS HR Hiring & onboarding', 'hr-exits':'MMS HR Exits & F&F', 'hr-att':'MMS HR Attendance', 'hr-att-q':'MMS HR Attendance approvals', 'hr-att-leave':'MMS HR Leave & rules', 'hr-payroll':'MMS HR Payroll', 'hr-assets':'MMS HR Assets', 'hr-analytics':'MMS HR Workforce & attrition', 'hr-an-head':'MMS HR Headcount', 'hr-an-perf':'MMS HR Performance & reports', 'hr-settings':'MMS HR Settings', 'hr-set-time':'MMS HR Holidays, shifts & leave', 'hr-set-pay':'MMS HR Pay & letters'})[h]~, 'titles');

# 4. CSS and JS
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/hr-css.css");
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp("$dir/hr-js.js");

open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
