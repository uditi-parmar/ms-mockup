#!/usr/bin/perl
# Add the Tasks & Projects module: sidebar parent + sub-items (Tickets sub-group), 9 views, routing, CSS and JS.
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
sub rep1 { my ($s, $old, $new, $what) = @_; my $i = index($$s, $old); die "$what not found" if $i < 0;
  die "$what not unique" if index($$s, $old, $i + 1) >= 0; substr($$s, $i, length $old) = $new; }
my $s = slurp($html);
die "already applied" if index($s, 'id="view-tk-overview"') >= 0;

# 1. sidebar: dead Tasks & Projects link -> parent + subnav
rep1(\$s, qq{      <a href="#"><svg class="i"><use href="#task"/></svg>Tasks &amp; Projects</a>\n}, slurp("$dir/tasks-nav.html"), 'Tasks link');

# 2. views after the last Travel view
my $a = index($s, '    <main class="content view mtv" id="view-tv-admin" hidden>'); die "tv-admin view" if $a < 0;
my $b = index($s, "    </main>\n", $a); die "tv-admin end" if $b < 0; $b += length("    </main>\n");
substr($s, $b, 0) = "\n" . slurp("$dir/tasks-views.html");

# 3. routing
my $tk = q{const TKVIEWS = {'tk-overview':'view-tk-overview', 'tk-my':'view-tk-my', 'tk-raised':'view-tk-raised', 'tk-itq':'view-tk-itq', 'tk-prop':'view-tk-prop', 'tk-all':'view-tk-all', 'tk-new':'view-tk-new', 'tk-its':'view-tk-its', 'tk-proj':'view-tk-proj'};};
rep1(\$s, q{const SECTIONS = [}, "$tk\nconst SECTIONS = [", 'SECTIONS');
rep1(\$s, q{['travel','travel-sub',TRVVIEWS]];}, q{['travel','travel-sub',TRVVIEWS], ['tasks','tasks-sub',TKVIEWS]];}, 'SECTIONS list');
rep1(\$s, q{['trvreq-sub','[data-trvreq]',h => ['tv-my','tv-on','tv-hist','tv-new'].includes(h)]];},
  q{['trvreq-sub','[data-trvreq]',h => ['tv-my','tv-on','tv-hist','tv-new'].includes(h)], ['tktk-sub','[data-tktk]',h => ['tk-my','tk-raised','tk-itq','tk-prop','tk-all','tk-new','tk-its'].includes(h)]];}, 'SUBS list');
rep1(\$s, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS, TRVVIEWS)}, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS, TRVVIEWS, TKVIEWS)}, 'route all');
rep1(\$s, q~'tv-admin':'MMS Travel Booking queue'})[h]~,
  q~'tv-admin':'MMS Travel Booking queue', 'tk-overview':'MMS Tasks Overview', 'tk-my':'MMS Tasks My tickets', 'tk-raised':'MMS Tasks Raised by me', 'tk-itq':'MMS Tasks IT', 'tk-prop':'MMS Tasks My property', 'tk-all':'MMS Tasks All', 'tk-new':'MMS Tasks New ticket', 'tk-its':'MMS Tasks IT Support', 'tk-proj':'MMS Tasks Projects'})[h]~, 'titles');

# 4. CSS and JS
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/tasks-css.css");
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp("$dir/tasks-js.js");

open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
