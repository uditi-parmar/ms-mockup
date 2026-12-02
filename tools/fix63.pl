#!/usr/bin/perl
# HR / Hiring & onboarding / Offer Letter & Templates: every section matched to the live page (read 2 Dec 2026, view only):
# Generate from template / Upload a letter / Offer Letter Acknowledged switch, template choice, inline upload fields,
# experience picker filters, employee search, form with personal-detail / choose-one dots and a letterhead preview.
# Keeps the fix62 side list. Code in fix63.js / fix63.css (replaces the fix62 script).
use strict; use warnings; use FindBin;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* fix63:') >= 0;
sub slurp { open my $h, '<:raw', "$FindBin::Bin/$_[0]" or die "$_[0]: $!"; local $/; my $c = <$h>; close $h; $c }
my $a = index($s, '/* ---------- fix62: HR / Hiring / Offer Letter'); die "fix62 js" if $a < 0;
my $b = index($s, '/* ---------- Founder area tabs ---------- */', $a); die "js end" if $b < 0;
substr($s, $a, $b - $a) = slurp('fix63.js');
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp('fix63.css');
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
