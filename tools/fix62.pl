#!/usr/bin/perl
# HR / Hiring & onboarding / Offer Letter & Templates: one grouped side list of letter types (New candidates, Employees, Library)
# replaces the stacked tab bars; actions are buttons in the page header, templates are a dropdown inside the letter form,
# and "Acknowledged" is a filter on the letters list. Code in fix62.js / fix62.css (replaces the fix61 script).
use strict; use warnings; use FindBin;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* fix62:') >= 0;
sub slurp { open my $h, '<:raw', "$FindBin::Bin/$_[0]" or die "$_[0]: $!"; local $/; my $c = <$h>; close $h; $c }
my $old = qq{      <section class="card panel" aria-labelledby="hrh-lt-h">\n        <div class="mod-h"><h3 id="hrh-lt-h"><svg class="i"><use href="#file"/></svg><span id="ol-title">Offer Letter</span></h3></div>\n        <div class="ol-tabs" role="tablist" aria-label="Letter type" id="ol-tabs"></div>\n        <div id="ol-body"></div>\n      </section>\n};
my $i = index($s, $old); die "letters section" if $i < 0;
substr($s, $i, length $old) = qq{      <section class="card panel ol-wrap" aria-label="Letters">\n        <nav class="ol-nav" id="ol-nav" aria-label="Letter types"></nav>\n        <div class="ol-main" id="ol-main"></div>\n      </section>\n};
my $a = index($s, '/* ---------- fix61: HR / Hiring / Offer Letter'); die "fix61 js" if $a < 0;
my $b = index($s, '/* ---------- Founder area tabs ---------- */', $a); die "js end" if $b < 0;
substr($s, $a, $b - $a) = slurp('fix62.js');
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp('fix62.css');
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
