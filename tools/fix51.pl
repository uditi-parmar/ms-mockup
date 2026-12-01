#!/usr/bin/perl
# Fix overlapping text.
# 1. The attendance-calendar legend rule `.k{width:9px;height:9px}` also hit every KPI label using class "k"
#    (Founder, Home, Performance, My Portal), squeezing the label into a 9px box so it ran over the number.
#    Scope it to the legend dots (<i class="k ...">).
# 2. The HLP readings tables use a fixed layout with no-wrap cells; on narrower screens the 18 columns
#    are too thin and the numbers spill into the next cell. Below 1500px use automatic layout, allow wrapping
#    and tighten the text so each cell is as wide as its content.
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* fix51 */') >= 0;
$s =~ s/\n\.k\{width:9px;height:9px;border-radius:3px;display:inline-block\}/\ni.k{width:9px;height:9px;border-radius:3px;display:inline-block}/ or die "legend .k rule not found";
my $css = "/* fix51 */\n\@media (max-width:1500px){.hlp-tbl{table-layout:auto}.hlp-tbl td{white-space:normal}.hlp-tbl td.num,.hlp-tbl td:first-child{white-space:nowrap}.hlp-tbl th{white-space:normal}.hlp-tbl th,.hlp-tbl td{padding-left:6px;padding-right:6px;font-size:11.5px}.hlp-tbl th:first-child,.hlp-tbl td:first-child{padding-left:12px}}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
