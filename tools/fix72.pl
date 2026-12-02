#!/usr/bin/perl
# HR sidebar regrouped like the live Overview's lower tabs, with every card page as a dropdown item.
# New pages built from live (read 2 Dec 2026, view only): Candidate Pipeline, Offers Register, Salary & Offer Calculator,
# Referrals, Background Verification, Hiring Analytics, IT Access, Who is waiting, Purchase Orders, Uniform Masters,
# Internal Audits; Positions restored. Add New Employee opens the existing Team page (same live page).
use strict; use warnings; use FindBin;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, 'id="view-hr-cand"') >= 0;
sub slurp { open my $h, '<:raw', "$FindBin::Bin/$_[0]" or die "$_[0]: $!"; local $/; my $c = <$h>; close $h; $c }
sub rep { my ($old, $new, $what) = @_; my $i = index($s, $old); die "$what not found" if $i < 0; die "$what not unique" if index($s, $old, $i + 1) >= 0; substr($s, $i, length $old) = $new; }

# 1. pages
my $pos = slurp('fix72-pos.html');
$pos =~ s{HR <span>/</span> People <span>/</span> Positions}{HR <span>/</span> Employees &amp; positions <span>/</span> Positions} or die "pos crumb";
my $anchor = qq{    <main class="content view mtv hr2v" id="view-hr-uniform" hidden>};
my $i = index($s, $anchor); die "view anchor" if $i < 0;
substr($s, $i, 0) = $pos . "\n" . slurp('fix72-views.html') . "\n";

# 2. sidebar
my $a = index($s, qq{      <div class="subnav" id="hr-sub" aria-label="HR sections" hidden>\n}); die "hr-sub" if $a < 0;
my $b = index($s, qq{        <a href="#hr-lochr" data-fv="hr-lochr">Location HR</a>\n      </div>\n}, $a); die "hr-sub end" if $b < 0;
$b += length qq{        <a href="#hr-lochr" data-fv="hr-lochr">Location HR</a>\n      </div>\n};
my @G = (
  ['hrppl', 'Employees &amp; positions', [['hr-emp','Employees'],['hr-pos','Positions'],['hr-import','Bulk Import']]],
  ['hrhir', 'Hiring &amp; onboarding', [['hr-addemp','Add New Employee'],['hr-openreq','Opening requests'],['hr-openpos','Open Positions'],['hr-recruit','Recruitment Assignment'],['hr-onb','Onboarding Request'],['hr-forms','Forms Received'],
     ['hr-cand','Candidate Pipeline'],['hr-offers','Offers Register'],['hr-calc','Salary &amp; Offer Calculator'],['hr-refs','Referrals'],['hr-bgv','Background Verification'],['hr-hiran','Hiring Analytics'],['hr-letters','Offer Letter &amp; Templates']]],
  ['hrexi', 'Exits &amp; F&amp;F', [['hr-resig','Resignation Requests'],['hr-exits','Exit Requests'],['hr-exitrep','Exit Report']]],
  ['hratt', 'Attendance &amp; leave', [['hr-att','Attendance'],['hr-punch','Punch Data'],['hr-punchap','Punch Approvals'],['hr-leave','Leave Requests'],['hr-lbal','Leave Balance'],['hr-reg','Regularization'],['hr-compoff','Comp-off Claims'],['hr-ledger','Comp Off Ledger'],['hr-rules','Attendance Rules']]],
  ['hrpay', 'Payroll', [['hr-tds','TDS Dashboard'],['hr-tds-classic','TDS: full page']]],
  ['hruni', 'Uniforms', [['hr-uniform','Uniform Module'],['hr-uwait','Who is waiting'],['hr-upo','Purchase Orders'],['hr-umast','Uniform Masters']]],
  ['hrast', 'Assets &amp; documents', [['hr-assets','Assets'],['hr-itreq','Request IT Asset'],['hr-itacc','IT Access']]],
  ['hran', 'Analytics &amp; reports', [['hr-wf','Workforce &amp; Attrition'],['hr-wf-classic','Workforce &amp; Attrition: full page'],['hr-perf','Performance Analytics'],['hr-gaps','Tracking Gaps'],['hr-head','Headcount Analytics'],['hr-reports','All Reports'],['hr-matt','Monthly Attendance'],['hr-audit','Internal Audits']]],
  ['hrset', 'Settings', [['hr-settings','Settings'],['hr-fix','Data fix'],['hr-hol','Holidays'],['hr-shifts','Shifts'],['hr-lf','Leave Formations'],['hr-salc','Salary Components'],['hr-doct','Document Templates']]]);
my $nav = qq{      <div class="subnav" id="hr-sub" aria-label="HR sections" hidden>\n        <a href="#hr-overview" data-fv="hr-overview">Overview</a>\n};
for my $g (@G) { my ($k, $l, $items) = @$g;
  $nav .= qq{        <a href="#$items->[0][0]" data-$k="1" class="has-dd">$l<svg class="i dd"><use href="#chevd"/></svg></a>\n        <div class="sub2" id="$k-sub" hidden>\n};
  $nav .= qq{          <a href="#$_->[0]" data-fv="$_->[0]">$_->[1]</a>\n} for @$items;
  $nav .= qq{        </div>\n}; }
$nav .= qq{        <a href="#hr-lochr" data-fv="hr-lochr">Location HR</a>\n      </div>\n};
substr($s, $a, $b - $a) = $nav;

# 3. routes, titles, dropdown groups
my @new = qw(hr-pos hr-cand hr-offers hr-calc hr-refs hr-bgv hr-hiran hr-itacc hr-uwait hr-upo hr-umast hr-audit);
rep(q~const HVIEWS = {'hr-overview':'view-hr-overview', ~, q~const HVIEWS = {'hr-overview':'view-hr-overview', ~ . join('', map { "'$_':'view-$_', " } @new) . q~'hr-addemp':'view-tm-addemp', ~, 'HVIEWS');
rep(q~Object.entries(all).forEach(([k,id]) => $('#'+id).hidden = k !== h);~, q~Object.values(all).forEach(id => $('#'+id).hidden = id !== all[h]);~, 'route show/hide');
my %T = ('hr-pos'=>'Positions','hr-cand'=>'Candidate Pipeline','hr-offers'=>'Offers Register','hr-calc'=>'Salary Calculator','hr-refs'=>'Referrals','hr-bgv'=>'Background Verification','hr-hiran'=>'Hiring Analytics',
  'hr-itacc'=>'IT Access Grants','hr-uwait'=>'Uniform Allotment','hr-upo'=>'Uniform Purchase Orders','hr-umast'=>'Uniform Masters','hr-audit'=>'Internal Audits','hr-addemp'=>'Add New Employee');
rep(q{'hr-emp':'MMS HR Employees', }, q{'hr-emp':'MMS HR Employees', } . join('', map { "'$_':'MMS HR $T{$_}', " } sort keys %T), 'titles');
my $old = q{['hrhir-sub','[data-hrhir]',h => ['hr-onb','hr-forms','hr-openreq','hr-openpos','hr-recruit','hr-letters'].includes(h)], ['hrexi-sub','[data-hrexi]',h => ['hr-resig','hr-exits','hr-exitrep'].includes(h)], ['hratt-sub','[data-hratt]',h => ['hr-att','hr-punch','hr-punchap','hr-leave','hr-compoff','hr-reg','hr-lbal','hr-ledger','hr-rules','hr-matt'].includes(h)], ['hrpay-sub','[data-hrpay]',h => ['hr-tds','hr-tds-classic'].includes(h)], ['hrast-sub','[data-hrast]',h => ['hr-assets','hr-itreq'].includes(h)], ['hran-sub','[data-hran]',h => ['hr-wf','hr-wf-classic','hr-head','hr-perf','hr-gaps','hr-reports'].includes(h)], ['hrset-sub','[data-hrset]',h => ['hr-settings','hr-import','hr-fix','hr-hol','hr-shifts','hr-lf','hr-salc','hr-doct'].includes(h)]};
rep($old, join(', ', map { my ($k, undef, $items) = @$_; "['$k-sub','[data-$k]',h => [" . join(',', map { "'$_->[0]'" } @$items) . "].includes(h)]" } @G), 'SUBS');

# 4. styles and script
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp('fix72.css');
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp('fix72.js');
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
