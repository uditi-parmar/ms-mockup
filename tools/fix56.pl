#!/usr/bin/perl
# Tables no longer scroll inside their own box: drop every max-height on table containers so all rows show
# and the page scrolls instead. (Sideways fit is handled by fix52.)
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* fix56 */') >= 0;
my $css = "/* fix56 */\nmain.view .tbl-wrap{max-height:none !important;overflow-y:visible !important}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
