#!/usr/bin/perl
# Add the Team module: sidebar parent + sub-items, 5 views, routing, CSS and JS.
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
sub rep1 { my ($s, $old, $new, $what) = @_; my $i = index($$s, $old); die "$what not found" if $i < 0;
  die "$what not unique" if index($$s, $old, $i + 1) >= 0; substr($$s, $i, length $old) = $new; }
my $s = slurp($html);
die "already applied" if index($s, 'id="view-tm-overview"') >= 0;

# 1. sidebar: dead Team link -> parent + subnav
rep1(\$s, qq{      <a href="#"><svg class="i"><use href="#brief"/></svg>Team</a>\n}, slurp("$dir/team-nav.html"), 'Team link');

# 2. views after the last HR view
my $a = index($s, '    <main class="content view mtv" id="view-hr-set-pay" hidden>'); die "hr-set-pay view" if $a < 0;
my $b = index($s, "    </main>\n", $a); die "hr-set-pay end" if $b < 0; $b += length("    </main>\n");
substr($s, $b, 0) = "\n" . slurp("$dir/team-views.html");

# 3. routing
my $tv = q{const TMVIEWS = {'tm-overview':'view-tm-overview', 'tm-my':'view-tm-my', 'tm-att':'view-tm-att', 'tm-req':'view-tm-req', 'tm-hire':'view-tm-hire'};};
rep1(\$s, q{const SECTIONS = [}, "$tv\nconst SECTIONS = [", 'SECTIONS');
rep1(\$s, q{['hr','hr-sub',HVIEWS]];}, q{['hr','hr-sub',HVIEWS], ['team','team-sub',TMVIEWS]];}, 'SECTIONS list');
rep1(\$s, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS)}, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS)}, 'route all');
rep1(\$s, q~'hr-set-pay':'MMS HR Pay & letters'})[h]~,
  q~'hr-set-pay':'MMS HR Pay & letters', 'tm-overview':'MMS Team Overview', 'tm-my':'MMS Team My team', 'tm-att':'MMS Team Attendance', 'tm-req':'MMS Team Requests', 'tm-hire':'MMS Team Hiring'})[h]~, 'titles');

# 4. CSS and JS
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/team-css.css");
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp("$dir/team-js.js");

open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
