#!/usr/bin/perl
# Make every table fit the page width on screens narrower than 1600px: insert tools/fix52-css.css.
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
my $s = slurp($html);
die "already applied\n" if index($s, '/* fix52:') >= 0;
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/fix52-css.css");
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
