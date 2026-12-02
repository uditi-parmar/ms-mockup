#!/usr/bin/perl
# 1. HR sidebar: the "People" dropdown (which held only Employees) becomes one "Employees" link.
# 2. HR / Hiring & onboarding / Offer Letter & Templates: all 10 letter tabs, their steps, template pills and buttons work
#    (content from the live page read on 2 Dec 2026; placeholder names). Code in fix61.js / fix61.css.
use strict; use warnings;
use FindBin;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* fix61:') >= 0;
sub rep { my ($old, $new, $what) = @_; my $i = index($s, $old); die "$what not found" if $i < 0; die "$what not unique" if index($s, $old, $i + 1) >= 0; substr($s, $i, length $old) = $new; }
sub slurp { open my $h, '<:raw', "$FindBin::Bin/$_[0]" or die "$_[0]: $!"; local $/; my $c = <$h>; close $h; $c }

rep(qq{        <a href="#hr-emp" data-hrppl="1" class="has-dd">People<svg class="i dd"><use href="#chevd"/></svg></a>\n        <div class="sub2" id="hrppl-sub" hidden>\n          <a href="#hr-emp" data-fv="hr-emp">Employees</a>\n        </div>\n},
    qq{        <a href="#hr-emp" data-fv="hr-emp">Employees</a>\n}, 'people nav');
rep(q{['hrppl-sub','[data-hrppl]',h => ['hr-emp'].includes(h)], }, '', 'people subnav group');
rep(q{<div class="crumb">HR <span>/</span> People <span>/</span> Employees</div>}, q{<div class="crumb">HR <span>/</span> Employees</div>}, 'employees crumb');

# letters view body
my $a = index($s, '      <section class="card panel" aria-labelledby="hrh-lt-h">'); die "letters section" if $a < 0;
my $b = index($s, "      </section>\n", $a) + length("      </section>\n");
die "letters end" unless substr($s, $a, $b - $a) =~ /No offer of employment sent yet/;
substr($s, $a, $b - $a) = qq{      <section class="card panel" aria-labelledby="hrh-lt-h">\n        <div class="mod-h"><h3 id="hrh-lt-h"><svg class="i"><use href="#file"/></svg><span id="ol-title">Offer Letter</span></h3></div>\n        <div class="ol-tabs" role="tablist" aria-label="Letter type" id="ol-tabs"></div>\n        <div id="ol-body"></div>\n      </section>\n};
rep(q{  on('#hrh-lt', 'change', e => { if(e.target.selectedIndex) say(`The ${e.target.value} tab was not opened in the live capture.`); e.target.selectedIndex = 0; });
  on('#hrh-ls', 'change', e => { if(e.target.selectedIndex) say('The Upload a letter step was not opened in the live capture.'); e.target.selectedIndex = 0; });
}, '', 'old letter select handlers');

my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp('fix61.css');
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp('fix61.js');
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
