#!/usr/bin/perl
# Splice the Maintenance views, CSS and JS into mms-home.html.
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
my $s = slurp($html);
my $views = slurp("$dir/mt-views.html");
my $css = slurp("$dir/mt-css.css");
my $js = slurp("$dir/mt-js-head.js") . slurp("$dir/mt-js-body.js");

# 1. replace the six placeholder views (overview .. spend), which sit together before view-mt-hlp-read
my $a = index($s, '    <main class="content view" id="view-mt-overview" hidden>');
my $b = index($s, '    <main class="content view" id="view-mt-hlp-read" hidden>');
die "views not found" if $a < 0 || $b < 0 || $b < $a;
my $old = substr($s, $a, $b - $a);
die "unexpected content" unless $old =~ /view-mt-spend/ && ($old =~ s/hasn't been designed yet//g) == 6;
substr($s, $a, $b - $a) = $views . "\n";

# 2. CSS before .chip.band-top{
my $c = index($s, '.chip.band-top{');
die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;

# 3. JS before the Founder area tabs comment
my $j = index($s, '/* ---------- Founder area tabs ---------- */');
die "js anchor" if $j < 0;
substr($s, $j, 0) = $js;

open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
