#!/usr/bin/perl
# Add the Travel module: sidebar parent + sub-items (Requests sub-group), 6 views, routing, CSS and JS.
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
sub rep1 { my ($s, $old, $new, $what) = @_; my $i = index($$s, $old); die "$what not found" if $i < 0;
  die "$what not unique" if index($$s, $old, $i + 1) >= 0; substr($$s, $i, length $old) = $new; }
my $s = slurp($html);
die "already applied" if index($s, 'id="view-tv-overview"') >= 0;

# 1. sidebar: dead Travel link -> parent + subnav
rep1(\$s, qq{      <a href="#"><svg class="i"><use href="#plane"/></svg>Travel</a>\n}, slurp("$dir/travel-nav.html"), 'Travel link');

# 2. views after the last Team view
my $a = index($s, '    <main class="content view mtv" id="view-tm-hire" hidden>'); die "tm-hire view" if $a < 0;
my $b = index($s, "    </main>\n", $a); die "tm-hire end" if $b < 0; $b += length("    </main>\n");
substr($s, $b, 0) = "\n" . slurp("$dir/travel-views.html");

# 3. routing
my $tv = q{const TRVVIEWS = {'tv-overview':'view-tv-overview', 'tv-my':'view-tv-my', 'tv-on':'view-tv-on', 'tv-hist':'view-tv-hist', 'tv-new':'view-tv-new', 'tv-admin':'view-tv-admin'};};
rep1(\$s, q{const SECTIONS = [}, "$tv\nconst SECTIONS = [", 'SECTIONS');
rep1(\$s, q{['team','team-sub',TMVIEWS]];}, q{['team','team-sub',TMVIEWS], ['travel','travel-sub',TRVVIEWS]];}, 'SECTIONS list');
rep1(\$s, q{['hrset-sub','[data-hrset]',h => h==='hr-settings'||h.startsWith('hr-set-')]];},
  q{['hrset-sub','[data-hrset]',h => h==='hr-settings'||h.startsWith('hr-set-')], ['trvreq-sub','[data-trvreq]',h => ['tv-my','tv-on','tv-hist','tv-new'].includes(h)]];}, 'SUBS list');
rep1(\$s, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS)}, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS, TRVVIEWS)}, 'route all');
rep1(\$s, q~'tm-hire':'MMS Team Hiring'})[h]~,
  q~'tm-hire':'MMS Team Hiring', 'tv-overview':'MMS Travel Overview', 'tv-my':'MMS Travel My requests', 'tv-on':'MMS Travel On travel', 'tv-hist':'MMS Travel History', 'tv-new':'MMS Travel New request', 'tv-admin':'MMS Travel Booking queue'})[h]~, 'titles');

# 4. CSS and JS
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/travel-css.css");
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp("$dir/travel-js.js");

open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
