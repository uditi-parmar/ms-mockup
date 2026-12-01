#!/usr/bin/perl
# 1. HR / People: remove the Positions page (sidebar item, view, route, title). People keeps Employees.
# 2. HR / Hiring & onboarding / Onboarding Request: line up the Requests table (status chips stacked the same way
#    in every row, action buttons on one line, short cells on one line, headers centred).
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, 'id="view-hr-pos"') < 0;
sub cut { my ($old, $new, $what) = @_; my $i = index($s, $old); die "$what not found" if $i < 0; die "$what not unique" if index($s, $old, $i + 1) >= 0; substr($s, $i, length $old) = $new; }

cut(qq{          <a href="#hr-pos" data-fv="hr-pos">Positions</a>\n}, '', 'nav link');
my $a = index($s, '    <main class="content view mtv hr2v" id="view-hr-pos" hidden>'); die "view" if $a < 0;
my $b = index($s, "</main>\n", $a) + length("</main>\n");
substr($s, $a, $b - $a) = '';
cut(q{ 'hr-pos':'view-hr-pos',}, '', 'route');
cut(q{['hr-emp','hr-pos'].includes(h)}, q{['hr-emp'].includes(h)}, 'subnav group');
my $t = index($s, q{'hr-pos':'MMS HR Positions'}); die "title" if $t < 0;
# remove the title entry and the comma that joins it to its neighbour
if (substr($s, $t + length(q{'hr-pos':'MMS HR Positions'}), 2) eq ', ') { substr($s, $t, length(q{'hr-pos':'MMS HR Positions'}) + 2) = ''; }
elsif (substr($s, $t - 2, 2) eq ', ') { substr($s, $t - 2, length(q{'hr-pos':'MMS HR Positions'}) + 2) = ''; }
else { die "title separator" }

my $css = "/* fix58: Onboarding Request table lined up */\n"
  . "main#view-hr-onb table th{vertical-align:middle}\nmain#view-hr-onb table td{vertical-align:middle}\n"
  . "\@media (min-width:1600px){main#view-hr-onb table th,main#view-hr-onb table td{white-space:nowrap!important}}\n"
  . "main#view-hr-onb tbody td:nth-child(9),main#view-hr-onb tbody td:last-child,main#view-hr-onb tbody td:nth-child(5){white-space:nowrap!important}\n"
  . "main#view-hr-onb tbody td:nth-child(9) .chip{display:flex;width:max-content;margin:3px 0}\n"
  . "main#view-hr-onb tbody td:last-child > *{display:inline-flex;flex-wrap:nowrap;align-items:center;gap:6px;vertical-align:middle}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
