#!/usr/bin/perl
# HR Overview: remove the HR areas section (fix70) and make "Needs attention" cover every area instead:
# Attendance (+ Comp-off Claims), Onboarding & hiring (+ Seats open), Exit & F&F, Uniform (as on live), Assets.
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, 'id="hro-areas"') < 0;
sub cut_between { my ($from, $to, $what, $keep_to) = @_; my $a = index($s, $from); die "$what start" if $a < 0; my $b = index($s, $to, $a + length $from); die "$what end" if $b < 0; $b += length $to unless $keep_to; substr($s, $a, $b - $a) = ''; }
# 1. section, script and styles of fix70
cut_between(qq{      <section class="card panel" aria-labelledby="hro-ar-h">}, "      </section>\n", 'areas section');
cut_between('/* ---------- fix70: HR Overview', '/* ---------- ', 'areas script', 1);
cut_between('/* fix70: HR areas */', "\@media (max-width:1400px){.ha-ss{grid-template-columns:1fr}}\n", 'areas css');
# 2. Needs attention for every area
sub rep { my ($old, $new, $what) = @_; my $i = index($s, $old); die "$what not found" if $i < 0; die "$what not unique" if index($s, $old, $i + 1) >= 0; substr($s, $i, length $old) = $new; }
my $row = sub { my ($h, $t, $n, $c) = @_; qq{            <a href="#$h"><span>$t</span><b class="num${\($c ? " $c" : '')}">$n</b><svg class="i"><use href="#chev"/></svg></a>\n} };
rep(q{<span class="muted">142 requests awaiting a decision</span>}, q{<span class="muted">176 requests awaiting a decision</span>}, 'header count');
rep($row->('hr-reg', 'Regularization', 32), $row->('hr-reg', 'Regularization', 32) . $row->('hr-compoff', 'Comp-off Claims', 34), 'comp-off row');
rep($row->('hr-onb', 'Onboarding Request', 2), $row->('hr-onb', 'Onboarding Request', 2) . $row->('hr-openpos', 'Seats open', 151), 'seats row');
rep($row->('hr-resig', 'Resignation Requests', 9), $row->('hr-resig', 'Resignation Requests', 9)
  . qq{            <small>Uniform</small>\n} . $row->('hr-uniform', 'Missing measurement', 495) . $row->('hr-uniform', 'Missing orders', 47) . $row->('hr-uniform', 'Not issued', 7)
  . qq{            <small>Assets</small>\n} . $row->('hr-assets', 'Lost or damaged', 2), 'uniform and assets rows');
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
