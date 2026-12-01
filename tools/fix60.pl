#!/usr/bin/perl
# Onboarding Request table:
#  - "Submitted by" shows a person's name and role per request (made-up names: real staff names stay out of the mockup);
#  - "Didn't join" and "Joined" share the same pill shape.
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* fix60 */') >= 0;
sub rep { my ($old, $new, $what) = @_; my $i = index($s, $old); die "$what not found" if $i < 0; die "$what not unique" if index($s, $old, $i + 1) >= 0; substr($s, $i, length $old) = $new; }
rep(q~const OB = [['Employee 26','Steward','15 Oct 2026','Approved'],['Employee 32','Associate','13 Oct 2026','Joined'],['Employee 37','Associate','13 Oct 2026','Joined']];~,
    q~const OB = [['Employee 26','Steward','15 Oct 2026','Approved','Neha Kulkarni','General Manager'],['Employee 32','Associate','13 Oct 2026','Joined','Arjun Mehta','HR Executive'],['Employee 37','Associate','13 Oct 2026','Joined','Kavya Nair','Housekeeping Manager']];~,
    'onboarding rows');
rep(q~${n('₹ ••••••')}${n('₹ ••••••')}${td('Employee 34')}${td(`<span class="chip ${r[3] === 'Joined'~,
    q~${n('₹ ••••••')}${n('₹ ••••••')}${td(`<span class="nm" title="${r[5]}">${r[4]}</span><small class="hr-s">${r[5]}</small>`)}${td(`<span class="chip ${r[3] === 'Joined'~,
    'submitted-by cell');
my $css = "/* fix60 */\nmain#view-hr-onb .hr-dj,main#view-hr-onb .hr-jn{border-radius:999px}\nmain#view-hr-onb tbody td:nth-child(8) .hr-s{display:block}\n\@media (min-width:1500px){main#view-hr-onb tbody td:nth-child(8) .hr-s{white-space:nowrap}}\n\@media (min-width:1600px){main#view-hr-onb table th,main#view-hr-onb table td{padding-left:10px!important;padding-right:10px!important}main#view-hr-onb table th:first-child,main#view-hr-onb table td:first-child{padding-left:16px!important}}\n\@media (max-width:1400px){main#view-hr-onb tbody td:nth-child(8) .nm{white-space:normal}main#view-hr-onb tbody td:nth-child(8) .hr-s{display:none}}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
