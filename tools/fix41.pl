#!/usr/bin/perl
# Splice the Dashboards views (My dashboards, Feeds, Feed builder), CSS and JS into mms-home.html.
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
my $s = slurp($html);
my $a = index($s, '    <main class="content view" id="view-db-mine" hidden>');
my $b = index($s, '    <main class="content view" id="view-db-depts" hidden>');
die "views not found" if $a < 0 || $b < $a;
my $old = substr($s, $a, $b - $a);
die "unexpected content" unless ($old =~ s/hasn't been designed yet//g) == 3;
substr($s, $a, $b - $a) = slurp("$dir/db-views.html");
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/db-css.css");
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp("$dir/db-js.js");
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
