#!/usr/bin/perl
# Add the Revenue module: sidebar parent + sub-items (live in-page tabs and group pages as sub-groups), 33 views, routing, CSS and JS.
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
sub rep1 { my ($s, $old, $new, $what) = @_; my $i = index($$s, $old); die "$what not found" if $i < 0;
  die "$what not unique" if index($$s, $old, $i + 1) >= 0; substr($$s, $i, length $old) = $new; }
my $s = slurp($html);
die "already applied" if index($s, 'id="view-rv-overview"') >= 0;

# 1. sidebar: dead Revenue link -> parent + subnav
rep1(\$s, qq{      <a href="#"><svg class="i"><use href="#trend"/></svg>Revenue</a>\n}, slurp("$dir/revenue-nav.html"), 'Revenue link');

# 2. views after the last OKR view
my $a = index($s, '    <main class="content view mtv" id="view-ok-ws" hidden>'); die "ok-ws view" if $a < 0;
my $b = index($s, "    </main>\n", $a); die "ok-ws end" if $b < 0; $b += length("    </main>\n");
substr($s, $b, 0) = "\n" . slurp("$dir/revenue-views.html");

# 3. routing
my @v = qw(overview portfolio gmv mtd monthly qtr year chcomp varch contrib extra comp compset unsold pricing pr-month pr-comp pr-ready pr-log fpricing shopper fnb units fnbbud items rest bkaudit budget actuals sync team auditlog settings);
my $rv = 'const RVVIEWS = {' . join(', ', map { "'rv-$_':'view-rv-$_'" } @v) . '};';
rep1(\$s, q{const SECTIONS = [}, "$rv\nconst SECTIONS = [", 'SECTIONS');
rep1(\$s, q{['okr','okr-sub',OKVIEWS]];}, q{['okr','okr-sub',OKVIEWS], ['revenue','revenue-sub',RVVIEWS]];}, 'SECTIONS list');
rep1(\$s, q{['tktk-sub','[data-tktk]',h => ['tk-my','tk-raised','tk-itq','tk-prop','tk-all','tk-new','tk-its'].includes(h)]];},
  q{['tktk-sub','[data-tktk]',h => ['tk-my','tk-raised','tk-itq','tk-prop','tk-all','tk-new','tk-its'].includes(h)], ['rvrep-sub','[data-rvrep]',h => ['rv-portfolio','rv-gmv','rv-mtd','rv-monthly','rv-qtr','rv-year','rv-chcomp','rv-varch'].includes(h)], ['rvcon-sub','[data-rvcon]',h => ['rv-contrib','rv-extra','rv-comp','rv-compset'].includes(h)], ['rvpri-sub','[data-rvpri]',h => ['rv-unsold','rv-pricing','rv-pr-month','rv-pr-comp','rv-pr-ready','rv-pr-log','rv-fpricing','rv-shopper'].includes(h)], ['rvfnb-sub','[data-rvfnb]',h => ['rv-fnb','rv-units','rv-fnbbud','rv-items','rv-rest'].includes(h)], ['rvset-sub','[data-rvset]',h => ['rv-budget','rv-actuals','rv-sync','rv-team','rv-auditlog','rv-settings'].includes(h)]];}, 'SUBS list');
rep1(\$s, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS, TRVVIEWS, TKVIEWS, OKVIEWS)}, q{Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS, TRVVIEWS, TKVIEWS, OKVIEWS, RVVIEWS)}, 'route all');
my %t = ('overview'=>'Overview','portfolio'=>'Portfolio','gmv'=>'Moustache GMV','mtd'=>'MTD','monthly'=>'Monthly','qtr'=>'Quarterly','year'=>'Yearly','chcomp'=>'Channel Comparison','varch'=>'Variance - Channel',
  'contrib'=>'Contribution','extra'=>'Extra Revenue','comp'=>'Complimentary','compset'=>'Complimentary Settings','unsold'=>'Future Unsold','pricing'=>'Pricing','pr-month'=>'Month View','pr-comp'=>'Competitors',
  'pr-ready'=>'Push Readiness','pr-log'=>'Push log','fpricing'=>'Future Pricing','shopper'=>'Rate Shopper','fnb'=>'F&B Revenue','units'=>'Unit Sales','fnbbud'=>'Daily Budget','items'=>'Item Sub-categories',
  'rest'=>'Restaurants','bkaudit'=>'Booking Audit','budget'=>'Budget','actuals'=>'Historical Actuals','sync'=>'Sync Status','team'=>'Revenue Team','auditlog'=>'Audit Log','settings'=>'Property Settings');
my $titles = join(', ', map { "'rv-$_':'MMS Revenue $t{$_}'" } @v);
rep1(\$s, q~'ok-ws':'MMS OKR Workspace'})[h]~, qq~'ok-ws':'MMS OKR Workspace', $titles})[h]~, 'titles');

# 4. CSS and JS
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/revenue-css.css");
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp("$dir/revenue-js.js");

open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
