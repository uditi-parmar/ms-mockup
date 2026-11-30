#!/usr/bin/perl
# Add the OKR module: sidebar parent + 5 sub-items (live in-page step tabs), 5 views, routing, CSS and JS.
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
sub rep1 { my ($s, $old, $new, $what) = @_; my $i = index($$s, $old); die "$what not found" if $i < 0;
  die "$what not unique" if index($$s, $old, $i + 1) >= 0; substr($$s, $i, length $old) = $new; }
my $s = slurp($html);
die "already applied" if index($s, 'id="view-ok-overview"') >= 0;

# 1. sidebar: dead OKR link -> parent + subnav
rep1(\$s, qq{      <a href="#"><svg class="i"><use href="#play"/></svg>OKR</a>\n}, slurp("$dir/okr-nav.html"), 'OKR link');

# 2. views after the last Tasks view
my $a = index($s, '    <main class="content view mtv" id="view-tk-proj" hidden>'); die "tk-proj view" if $a < 0;
my $b = index($s, "    </main>\n", $a); die "tk-proj end" if $b < 0; $b += length("    </main>\n");
substr($s, $b, 0) = "\n" . slurp("$dir/okr-views.html");

# 3. routing
my $ok = q{const OKVIEWS = {'ok-overview':'view-ok-overview', 'ok-team':'view-ok-team', 'ok-corp':'view-ok-corp', 'ok-loc':'view-ok-loc', 'ok-ws':'view-ok-ws'};};
rep1(\$s, q{const SECTIONS = [}, "$ok\nconst SECTIONS = [", 'SECTIONS');
rep1(\$s, q{['tasks','tasks-sub',TKVIEWS]];}, q{['tasks','tasks-sub',TKVIEWS], ['okr','okr-sub',OKVIEWS]];}, 'SECTIONS list');
rep1(\$s, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS, TRVVIEWS, TKVIEWS)}, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS, TRVVIEWS, TKVIEWS, OKVIEWS)}, 'route all');
rep1(\$s, q~'tk-proj':'MMS Tasks Projects'})[h]~,
  q~'tk-proj':'MMS Tasks Projects', 'ok-overview':'MMS OKR Overview', 'ok-team':'MMS OKR My team', 'ok-corp':'MMS OKR Corporate team', 'ok-loc':'MMS OKR Location team', 'ok-ws':'MMS OKR Workspace'})[h]~, 'titles');

# 4. CSS and JS
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/okr-css.css");
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp("$dir/okr-js.js");

open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
