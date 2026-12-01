#!/usr/bin/perl
# Add the BD Control Center module: sidebar parent + sub-items (one per live leaf page, live group pages as sub-groups),
# 23 views, routing (BDVIEWS), sub-groups, titles, CSS and JS.
# Usage: perl tools/fix53.pl mms-home.html tools
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
sub rep1 { my ($s, $old, $new, $what) = @_; my $i = index($$s, $old); die "$what not found" if $i < 0;
  die "$what not unique" if index($$s, $old, $i + 1) >= 0; substr($$s, $i, length $old) = $new; }
my $s = slurp($html);
die "already applied" if index($s, 'id="view-bd-overview"') >= 0;

# 1. sidebar: dead BD Control Center link -> parent + subnav
rep1(\$s, qq{      <a href="#"><svg class="i"><use href="#radar"/></svg>BD Control Center</a>\n}, slurp("$dir/bd-nav.html"), 'BD link');

# 2. views after the last Revenue view
my $a = index($s, '    <main class="content view mtv" id="view-rv-settings" hidden>'); die "rv-settings view" if $a < 0;
my $b = index($s, "    </main>\n", $a); die "rv-settings end" if $b < 0; $b += length("    </main>\n");
substr($s, $b, 0) = "\n" . slurp("$dir/bd-views.html");

# 3. routing
my @P = (['overview','Overview'],
  ['pipeline','Pipeline Kanban'],['newlead','New Lead'],['idle','Stale Leads'],
  ['qa','Quality Analytics'],['qadmin','Quality Scoring Setup'],
  ['brokers','Brokers'],['brlb','Broker Leaderboard'],
  ['an','Analytics'],['src','Source Analytics'],['prod','Product Analytics'],['team','Team Performance'],
  ['tasks','Tasks'],['travel','Travel & Visits'],['travelnew','New Travel Plan'],
  ['settings','BD Settings'],['admin','BD Admin'],['stages','Stage Templates'],['dues','Stage Due Defaults'],['meta','Meta Lead Filters'],['deptap','Department Approvers'],['salrole','Salary Role Defaults'],['inspq','Inspection Questions']);
for (@P) { die "view-bd-$_->[0] missing" if index($s, qq{id="view-bd-$_->[0]"}) < 0; }
my $bv = 'const BDVIEWS = {' . join(', ', map { "'bd-$_->[0]':'view-bd-$_->[0]'" } @P) . '};';
rep1(\$s, q{const SECTIONS = [}, "$bv\nconst SECTIONS = [", 'SECTIONS');
rep1(\$s, q{['revenue','revenue-sub',RVVIEWS]];}, q{['revenue','revenue-sub',RVVIEWS], ['bd','bd-sub',BDVIEWS]];}, 'SECTIONS list');
my $q = sub { '[' . join(',', map { "'bd-$_'" } @_) . ']' };
my $subs = join(', ',
  "['bdpip-sub','[data-bdpip]',h => " . $q->(qw(pipeline newlead idle)) . ".includes(h)]",
  "['bdq-sub','[data-bdq]',h => " . $q->(qw(qa qadmin)) . ".includes(h)]",
  "['bdbr-sub','[data-bdbr]',h => " . $q->(qw(brokers brlb)) . ".includes(h)]",
  "['bdan-sub','[data-bdan]',h => " . $q->(qw(an src prod team)) . ".includes(h)]",
  "['bdtt-sub','[data-bdtt]',h => " . $q->(qw(tasks travel travelnew)) . ".includes(h)]",
  "['bdset-sub','[data-bdset]',h => " . $q->(qw(settings admin stages dues meta deptap salrole inspq)) . ".includes(h)]");
my $rs = q{['rvset-sub','[data-rvset]',h => ['rv-budget','rv-actuals','rv-sync','rv-team','rv-auditlog','rv-settings'].includes(h)]];};
rep1(\$s, $rs, substr($rs, 0, -2) . ", $subs];", 'SUBS list');
rep1(\$s, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS, TRVVIEWS, TKVIEWS, OKVIEWS, RVVIEWS)}, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS, TRVVIEWS, TKVIEWS, OKVIEWS, RVVIEWS, BDVIEWS)}, 'route all');
my $titles = join(', ', map { "'bd-$_->[0]':'MMS BD $_->[1]'" } @P);
rep1(\$s, q~'rv-settings':'MMS Revenue Property Settings'})[h]~, qq~'rv-settings':'MMS Revenue Property Settings', $titles})[h]~, 'titles');

# 4. CSS and JS
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/bd-css.css");
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp("$dir/bd-js.js");

# 5. every #bd- link must resolve to a view
my %v = map { ("bd-$_->[0]" => 1) } @P;
my @bad = grep { !$v{$_} } ($s =~ /href="#(bd-[a-z0-9-]+)"/g);
die "unresolved BD links: @bad" if @bad;

open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
