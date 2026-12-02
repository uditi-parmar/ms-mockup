#!/usr/bin/perl
# Sidebar sub-items: a label that wraps (e.g. "Employees & positions") no longer squeezes into a fixed 30px row.
# Top-level sub-items grow with their text, with the same padding and line height everywhere; the chevron never shrinks.
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* fix74 */') >= 0;
my $css = "/* fix74 */\n.subnav > a{height:auto;min-height:32px;padding:7px 10px;line-height:1.3;align-items:center}\n.subnav > a .dd{flex:none}\n.subnav{gap:3px}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
