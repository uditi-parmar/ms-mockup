#!/usr/bin/perl
# HR sidebar: remove items that only repeat something already on a page.
#  - the 7 letter items under Hiring & onboarding and Assets & documents (the Offer Letter & Templates page lists them
#    in its own side list) -> one "Offer Letter & Templates" item under Hiring & onboarding, as before;
#  - Workforce analytics and the three Workforce section items (same Workforce & Attrition page).
# Old links (#hr-l-*, #hr-d-*, #hr-wf-*) still open the right page.
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, 'data-fv="hr-l-offer"') < 0;
my $a = index($s, '<div class="subnav" id="hr-sub"'); my $b = index($s, '</div>', index($s, 'data-fv="hr-lochr"', $a)); die "hr-sub" if $a < 0 || $b < 0;
my $nav = substr($s, $a, $b - $a);
my $n = 0;
$n++ while $nav =~ s{          <a href="#hr-d-\w+" data-fv="hr-d-\w+">[^<]*</a>\n}{};
$nav =~ s{          <a href="#hr-l-offer" data-fv="hr-l-offer">[^<]*</a>\n}{          <a href="#hr-letters" data-fv="hr-letters">Offer Letter &amp; Templates</a>\n} or die "hr-l-offer";
$n++ while $nav =~ s{          <a href="#hr-l-\w+" data-fv="hr-l-\w+">[^<]*</a>\n}{};
$n++ while $nav =~ s{          <a href="#hr-wf-(?:emp|prop|hire|ins)" data-fv="hr-wf-\w+">[^<]*</a>\n}{};
die "expected 17 removals, got $n" unless $n == 17;
substr($s, $a, $b - $a) = $nav;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok ($n items removed)\n";
