#!/usr/bin/perl
# Replace each placeholder view (Founder approvals + My Portal) with its built version; add CSS and JS.
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
my $s = slurp($html);
my $new = slurp("$dir/pp-views.html");
my %blk;
while ($new =~ m{(    <main class="content view[^"]*" id="view-([a-z0-9-]+)" hidden>.*?</main>\n)}sg) { $blk{$2} = $1; }
die "expected 14 blocks, got " . scalar(keys %blk) unless keys %blk == 14;
for my $id (sort keys %blk) {
  my $a = index($s, qq{    <main class="content view" id="view-$id" hidden>});
  die "no view $id" if $a < 0;
  my $b = index($s, "</main>\n", $a) + length("</main>\n");
  my $old = substr($s, $a, $b - $a);
  die "$id is not a placeholder" unless $old =~ /hasn't been designed yet/;
  substr($s, $a, $b - $a) = $blk{$id};
}
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/pp-css.css");
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp("$dir/pp-js.js");
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
