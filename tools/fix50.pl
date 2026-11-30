#!/usr/bin/perl
# One view per live page for Maintenance, My Portal and Team (rule: never merge pages that are separate on MS), plus
# table compaction so every table fits its card at 1600px (no sideways scroll) in Maintenance, Revenue and the new pages.
#  - Maintenance: Requests group (Requests, Approvals, My Requests), Preventive & compliance split into AMCs / Statutory licences /
#    Preventive, Spend & stock split into Spend vs Budget / Spend vs Budget: full page / Inventory / Reports.
#  - My Portal: Expenses & travel -> Expense claims + Department travel limit (+ link to Travel > New), Assets & IT -> My assets +
#    IT requests, Referrals & exit -> Referrals + Resign.
#  - Team: My team, Attendance, Requests and Hiring each split into their live leaf pages (15 views in all).
# Existing sections are kept in place where possible (new <main> boundaries are inserted between them).
# Usage: perl tools/fix50.pl mms-home.html tools
use strict; use warnings;
my ($html, $dir) = @ARGV;
sub slurp { local $/; open my $f, '<:raw', $_[0] or die "$_[0]: $!"; my $s = <$f>; close $f; $s }
sub rep1 { my ($s, $old, $new, $what) = @_; my $i = index($$s, $old); die "$what not found" if $i < 0;
  die "$what not unique" if index($$s, $old, $i + 1) >= 0; substr($$s, $i, length $old) = $new; }
my $s = slurp($html);
die "already applied" if index($s, 'id="view-mt-approvals"') >= 0;

# view block helpers
sub vrange { my ($s, $id) = @_; my $a = index($$s, qq{<main class="content view mtv" id="view-$id" hidden>}); die "view $id" if $a < 0;
  my $b = index($$s, "</main>\n", $a); die "view $id end" if $b < 0; return ($a, $b + length("</main>\n")); }
sub vrep { my ($s, $id, $old, $new) = @_; my ($a, $b) = vrange($s, $id); my $v = substr($$s, $a, $b - $a);
  rep1(\$v, $old, $new, "$id: " . substr($old, 0, 60)); substr($$s, $a, $b - $a) = $v; }
sub fhead { my ($id, $crumb, $h1, $note) = @_;
  my $c = join(' <span>/</span> ', @$crumb);
  return qq{    </main>\n    <main class="content view mtv" id="view-$id" hidden>\n      <section class="f-head">\n        <div><div class="crumb">$c</div><h1>$h1</h1>}
    . ($note ? qq{<p class="mt-note">$note</p>} : '') . qq{</div>\n      </section>\n}; }
# split view $id: insert a new view boundary before the line holding $anchor
sub split_before { my ($s, $id, $anchor, $new) = @_; vrep($s, $id, "      $anchor", "$new      $anchor"); }

# ---------- Maintenance ----------
# views
{ my ($a, $b) = vrange(\$s, 'mt-requests'); substr($s, $b, 0) = slurp("$dir/fix50-mt-req.html"); }
{ my ($a, $b) = vrange(\$s, 'mt-prev'); my $old = substr($s, $a, $b - $a); die "mt-prev content" if $old !~ /mtp-lic-h/;
  substr($s, $a, $b - $a) = slurp("$dir/fix50-mt-prev.html"); }
{ my ($a, $b) = vrange(\$s, 'mt-spend'); my $old = substr($s, $a, $b - $a); die "mt-spend content" if $old !~ /mts-sl-h/;
  substr($s, $a, $b - $a) = slurp("$dir/fix50-mt-spend.html"); }
# overview links that pointed at merged pages
rep1(\$s, q{<a class="link" href="#mt-spend">Open inventory}, q{<a class="link" href="#mt-inv">Open inventory}, 'mt overview inventory link');
# sidebar
rep1(\$s, qq{        <a href="#mt-requests" data-fv="mt-requests">Requests</a>\n},
  qq{        <a href="#mt-requests" data-mtreq="1" class="has-dd">Requests<svg class="i dd"><use href="#chevd"/></svg></a>\n        <div class="sub2" id="mtreq-sub" hidden>\n          <a href="#mt-requests" data-fv="mt-requests">Requests</a>\n          <a href="#mt-approvals" data-fv="mt-approvals">Approvals</a>\n          <a href="#mt-myreq" data-fv="mt-myreq">My Requests</a>\n        </div>\n}, 'mt nav requests');
rep1(\$s, qq{        <a href="#mt-prev" data-fv="mt-prev">Preventive &amp; compliance</a>\n        <a href="#mt-spend" data-fv="mt-spend">Spend &amp; stock</a>\n},
  qq{        <a href="#mt-amcs" data-mtprv="1" class="has-dd">Preventive &amp; compliance<svg class="i dd"><use href="#chevd"/></svg></a>\n        <div class="sub2" id="mtprv-sub" hidden>\n          <a href="#mt-amcs" data-fv="mt-amcs">AMCs</a>\n          <a href="#mt-lic" data-fv="mt-lic">Statutory licences</a>\n          <a href="#mt-prev" data-fv="mt-prev">Preventive</a>\n        </div>\n}
  . qq{        <a href="#mt-spend" data-mtspd="1" class="has-dd">Spend &amp; stock<svg class="i dd"><use href="#chevd"/></svg></a>\n        <div class="sub2" id="mtspd-sub" hidden>\n          <a href="#mt-spend" data-fv="mt-spend">Spend vs Budget</a>\n          <a href="#mt-spend-full" data-fv="mt-spend-full">Spend vs Budget: full page</a>\n          <a href="#mt-inv" data-fv="mt-inv">Inventory</a>\n          <a href="#mt-reports" data-fv="mt-reports">Reports</a>\n        </div>\n}, 'mt nav prev/spend');

# ---------- My Portal ----------
vrep(\$s, 'mp-exp', q{<div class="crumb">My Portal <span>/</span> Expenses &amp; travel</div><h1>Expenses &amp; travel</h1>},
  q{<div class="crumb">My Portal <span>/</span> Expenses &amp; travel <span>/</span> Expense Claims</div><h1>Expense claims</h1>});
split_before(\$s, 'mp-exp', q{<div class="pp-g12">}, fhead('mp-trlimit', ['My Portal', 'Expenses &amp; travel', 'Department Travel Limit'], 'Travel request',
  'Raise a travel request for any trip. Tickets, hotels and cabs are booked by the Admin team once approved.'));
vrep(\$s, 'mp-assets', q{<div class="crumb">My Portal <span>/</span> Assets &amp; IT</div><h1>Assets &amp; IT</h1></div>},
  q{<div class="crumb">My Portal <span>/</span> Assets &amp; IT <span>/</span> My Assets</div><h1>My assets &amp; access</h1><p class="mt-note">Everything currently issued to you - hardware, software licences, IT access and uniforms. To return or query an item, contact IT/HR.</p></div>});
split_before(\$s, 'mp-assets', q{<div class="pp-g2">}, fhead('mp-itreq', ['My Portal', 'Assets &amp; IT', 'IT Requests'], 'My IT approvals',
  'Requests routed to you for approval or provisioning. Configure who handles each access type in IT Access Categories.'));
vrep(\$s, 'mp-ref', q{<div class="crumb">My Portal <span>/</span> Referrals &amp; exit</div><h1>Referrals &amp; exit</h1>},
  q{<div class="crumb">My Portal <span>/</span> Referrals &amp; exit <span>/</span> Referrals</div><h1>Refer a friend</h1>});
# the two cards sat side by side in .pp-g2; each now fills its own page
vrep(\$s, 'mp-ref', qq{      <div class="pp-g2">\n}, '');
vrep(\$s, 'mp-ref', qq{      </div>\n    </main>\n}, qq{    </main>\n});
split_before(\$s, 'mp-ref', q{  <section class="card panel"><div class="mod-h"><div><h3>Submit resignation</h3>}, fhead('mp-resign', ['My Portal', 'Referrals &amp; exit', 'Resign'], 'Resign'));
# sidebar
rep1(\$s, qq{        <a href="#mp-exp" data-fv="mp-exp" class="has-dd">Expenses &amp; travel<svg class="i dd"><use href="#chevd"/></svg></a>\n        <a href="#mp-assets" data-fv="mp-assets" class="has-dd">Assets &amp; IT<svg class="i dd"><use href="#chevd"/></svg></a>\n        <a href="#mp-ref" data-fv="mp-ref" class="has-dd">Referrals &amp; exit<svg class="i dd"><use href="#chevd"/></svg></a>\n},
  qq{        <a href="#mp-exp" data-mpexp="1" class="has-dd">Expenses &amp; travel<svg class="i dd"><use href="#chevd"/></svg></a>\n        <div class="sub2" id="mpexp-sub" hidden>\n          <a href="#mp-exp" data-fv="mp-exp">Expense claims</a>\n          <a href="#tv-new">New travel request</a>\n          <a href="#mp-trlimit" data-fv="mp-trlimit">Department travel limit</a>\n        </div>\n}
  . qq{        <a href="#mp-assets" data-mpast="1" class="has-dd">Assets &amp; IT<svg class="i dd"><use href="#chevd"/></svg></a>\n        <div class="sub2" id="mpast-sub" hidden>\n          <a href="#mp-assets" data-fv="mp-assets">My assets</a>\n          <a href="#mp-itreq" data-fv="mp-itreq">IT requests</a>\n        </div>\n}
  . qq{        <a href="#mp-ref" data-mpref="1" class="has-dd">Referrals &amp; exit<svg class="i dd"><use href="#chevd"/></svg></a>\n        <div class="sub2" id="mpref-sub" hidden>\n          <a href="#mp-ref" data-fv="mp-ref">Referrals</a>\n          <a href="#mp-resign" data-fv="mp-resign">Resign</a>\n        </div>\n}, 'mp nav');

# ---------- Team ----------
my $T = 'Team';
# My team
{ my ($a, $b) = vrange(\$s, 'tm-my'); my $v = substr($s, $a, $b - $a);
  $v =~ s{      <section class="f-head">\n        <div><div class="crumb">Team <span>/</span> My team</div><h1>My team</h1>.*?</section>\n}
         {      <section class="f-head">\n        <div><div class="crumb">Team <span>/</span> My team <span>/</span> Direct Reports</div><h1>Direct reports</h1></div>\n      </section>\n}s or die "tm-my f-head";
  substr($s, $a, $b - $a) = $v; }
split_before(\$s, 'tm-my', q{<section class="card panel" aria-labelledby="tmm-rt-h">}, fhead('tm-tree', [$T, 'My team', 'Reporting Tree'], 'Reporting tree'));
split_before(\$s, 'tm-tree', q{<section class="card panel" aria-labelledby="tmm-ot-h">}, fhead('tm-org', [$T, 'My team', 'Org Tree'], 'Org tree'));
split_before(\$s, 'tm-org', q{<section class="card panel" aria-labelledby="tmm-an-h">}, fhead('tm-an', [$T, 'My team', 'Team Analytics'], 'Team analytics'));
# Attendance
vrep(\$s, 'tm-att', q{<div class="crumb">Team <span>/</span> Attendance</div><h1>Attendance approvals</h1>}, q{<div class="crumb">Team <span>/</span> Attendance <span>/</span> Team Attendance</div><h1>Team attendance</h1>});
split_before(\$s, 'tm-att', q{<section class="card panel" aria-labelledby="tma-lv-h">}, fhead('tm-leaves', [$T, 'Attendance', 'Team Leaves'], 'Team leaves'));
split_before(\$s, 'tm-leaves', q{<section class="card panel" aria-labelledby="tma-pu-h">}, fhead('tm-punch', [$T, 'Attendance', 'Punch Approvals'], 'Punch approvals'));
split_before(\$s, 'tm-punch', q{<section class="card panel" aria-labelledby="tma-rg-h">}, fhead('tm-reg', [$T, 'Attendance', 'Regularization'], 'Regularization approvals'));
# Requests
{ my ($a, $b) = vrange(\$s, 'tm-req'); my $v = substr($s, $a, $b - $a);
  $v =~ s{      <section class="f-head">\n        <div><div class="crumb">Team <span>/</span> Requests</div><h1>Team requests &amp; approvals</h1>.*?</section>\n}
         {      <section class="f-head">\n        <div><div class="crumb">Team <span>/</span> Requests <span>/</span> My approvals</div><h1>My approvals</h1></div>\n      </section>\n}s or die "tm-req f-head";
  substr($s, $a, $b - $a) = $v; }
split_before(\$s, 'tm-req', q{<section class="card panel" aria-labelledby="tmr-ex-h">}, fhead('tm-exit', [$T, 'Requests', 'Employee Exit'], 'Employee exit', 'Submitting as You.'));
split_before(\$s, 'tm-exit', q{<section class="card panel" aria-labelledby="tmr-pa-h">}, fhead('tm-payadj', [$T, 'Requests', 'Payroll Adjustments'], 'Payroll adjustments'));
split_before(\$s, 'tm-payadj', q{<section class="card panel" aria-labelledby="tmr-it-h">}, fhead('tm-itacc', [$T, 'Requests', 'IT Access'], 'IT access'));
# Hiring: the onboarding form moves to its own page (Add New Employee)
{ my ($a, $b) = vrange(\$s, 'tm-hire'); my $v = substr($s, $a, $b - $a);
  my $p = index($v, qq{      <section class="card panel" aria-labelledby="tmh-ob-h">}); die "tmh-ob" if $p < 0;
  my $q = index($v, qq{      </section>\n}, $p); die "tmh-ob end" if $q < 0; $q += length(qq{      </section>\n});
  my $ob = substr($v, $p, $q - $p); substr($v, $p, $q - $p) = '';
  rep1(\$v, q{<div class="crumb">Team <span>/</span> Hiring</div>}, q{<div class="crumb">Team <span>/</span> Hiring <span>/</span> Hiring</div>}, 'tm-hire crumb');
  rep1(\$v, q{<button class="btn-solid" type="button" data-tmgo="tmh-ob-h"><svg class="i ic-s"><use href="#plus"/></svg>Add new employee</button>},
    q{<a class="btn-solid" href="#tm-addemp"><svg class="i ic-s"><use href="#plus"/></svg>Add new employee</a>}, 'tm-hire add button');
  my $new = fhead('tm-addemp', [$T, 'Hiring', 'Add New Employee'], 'Add new employee', 'Hiring, opened on the new-onboarding form: add a direct hire against an open position.');
  $new =~ s/^    <\/main>\n//;
  $v .= $new . $ob . "    </main>\n";
  substr($s, $a, $b - $a) = $v; }
# Team overview cards -> their own pages
my %tl = ('tm-my' => [['Reporting Tree','tm-tree'],['Org Tree','tm-org'],['Team Analytics','tm-an']], 'tm-att' => [['Team Leaves','tm-leaves'],['Punch Approvals','tm-punch'],['Regularization','tm-reg']],
  'tm-req' => [['Employee Exit','tm-exit'],['Payroll Adjustments','tm-payadj'],['IT Access','tm-itacc']]);
for my $k (keys %tl) { for (@{$tl{$k}}) { rep1(\$s, qq{<a href="#$k"><span><b>$_->[0]</b>}, qq{<a href="#$_->[1]"><span><b>$_->[0]</b>}, "tm overview $_->[0]"); } }
rep1(\$s, q{<a href="#tm-hire" data-tmgo="tmh-ob-h"><span><b>Add New Employee</b>}, q{<a href="#tm-addemp"><span><b>Add New Employee</b>}, 'tm overview add employee');
# sidebar
rep1(\$s, qq{        <a href="#tm-my" data-fv="tm-my">My team</a>\n        <a href="#tm-att" data-fv="tm-att">Attendance</a>\n        <a href="#tm-req" data-fv="tm-req">Requests</a>\n        <a href="#tm-hire" data-fv="tm-hire">Hiring</a>\n},
  join('', map { my ($lbl, $key, $items) = @$_; qq{        <a href="#$items->[0][0]" data-$key="1" class="has-dd">$lbl<svg class="i dd"><use href="#chevd"/></svg></a>\n        <div class="sub2" id="$key-sub" hidden>\n}
      . join('', map { qq{          <a href="#$_->[0]" data-fv="$_->[0]">$_->[1]</a>\n} } @$items) . qq{        </div>\n} }
    (['My team', 'tmmy', [['tm-my','Direct Reports'],['tm-tree','Reporting Tree'],['tm-org','Org Tree'],['tm-an','Team Analytics']]],
     ['Attendance', 'tmatt', [['tm-att','Team Attendance'],['tm-leaves','Team Leaves'],['tm-punch','Punch Approvals'],['tm-reg','Regularization']]],
     ['Requests', 'tmreq', [['tm-req','My approvals'],['tm-exit','Employee Exit'],['tm-payadj','Payroll Adjustments'],['tm-itacc','IT Access']]],
     ['Hiring', 'tmhir', [['tm-hire','Hiring'],['tm-addemp','Add New Employee']]])), 'tm nav');

# ---------- routing, sub-groups, titles ----------
sub addmap { my ($name, $after, $new) = @_; my $re = qr/(const \Q$name\E = \{[^\n]*?'\Q$after\E':'view-\Q$after\E')/;
  $s =~ s/$re/$1 . join('', map { ", '$_':'view-$_'" } @$new)/e or die "map $name after $after"; }
addmap('TVIEWS', 'mt-requests', [qw(mt-approvals mt-myreq)]);
addmap('TVIEWS', 'mt-prev', [qw(mt-amcs mt-lic)]);
addmap('TVIEWS', 'mt-spend', [qw(mt-spend-full mt-inv mt-reports)]);
addmap('MVIEWS', 'mp-exp', [qw(mp-trlimit)]);
addmap('MVIEWS', 'mp-assets', [qw(mp-itreq)]);
addmap('MVIEWS', 'mp-ref', [qw(mp-resign)]);
addmap('TMVIEWS', 'tm-my', [qw(tm-tree tm-org tm-an)]);
addmap('TMVIEWS', 'tm-att', [qw(tm-leaves tm-punch tm-reg)]);
addmap('TMVIEWS', 'tm-req', [qw(tm-exit tm-payadj tm-itacc)]);
addmap('TMVIEWS', 'tm-hire', [qw(tm-addemp)]);
my $q = sub { '[' . join(',', map { "'$_'" } @_) . ']' };
my $subs = join(', ',
  "['mtreq-sub','[data-mtreq]',h => " . $q->(qw(mt-requests mt-approvals mt-myreq)) . ".includes(h)]",
  "['mtprv-sub','[data-mtprv]',h => " . $q->(qw(mt-amcs mt-lic mt-prev)) . ".includes(h)]",
  "['mtspd-sub','[data-mtspd]',h => " . $q->(qw(mt-spend mt-spend-full mt-inv mt-reports)) . ".includes(h)]",
  "['mpexp-sub','[data-mpexp]',h => " . $q->(qw(mp-exp mp-trlimit)) . ".includes(h)]",
  "['mpast-sub','[data-mpast]',h => " . $q->(qw(mp-assets mp-itreq)) . ".includes(h)]",
  "['mpref-sub','[data-mpref]',h => " . $q->(qw(mp-ref mp-resign)) . ".includes(h)]",
  "['tmmy-sub','[data-tmmy]',h => " . $q->(qw(tm-my tm-tree tm-org tm-an)) . ".includes(h)]",
  "['tmatt-sub','[data-tmatt]',h => " . $q->(qw(tm-att tm-leaves tm-punch tm-reg)) . ".includes(h)]",
  "['tmreq-sub','[data-tmreq]',h => " . $q->(qw(tm-req tm-exit tm-payadj tm-itacc)) . ".includes(h)]",
  "['tmhir-sub','[data-tmhir]',h => " . $q->(qw(tm-hire tm-addemp)) . ".includes(h)]");
rep1(\$s, q{['hlp-sub','[data-hlpgrp]',h => h.startsWith('mt-hlp')], }, q{['hlp-sub','[data-hlpgrp]',h => h.startsWith('mt-hlp')], } . $subs . ', ', 'SUBS');
my %ti = ('mt-approvals' => 'MMS Maintenance Approvals', 'mt-myreq' => 'MMS Maintenance My Requests', 'mt-amcs' => 'MMS Maintenance AMCs', 'mt-lic' => 'MMS Maintenance Statutory licences',
  'mt-prev' => 'MMS Maintenance Preventive', 'mt-spend' => 'MMS Maintenance Spend vs Budget', 'mt-spend-full' => 'MMS Maintenance Spend vs Budget: full page', 'mt-inv' => 'MMS Maintenance Inventory',
  'mt-reports' => 'MMS Maintenance Reports', 'mp-exp' => 'MMS Expense Claims', 'mp-trlimit' => 'MMS Department Travel Limit', 'mp-assets' => 'MMS My Assets', 'mp-itreq' => 'MMS IT Requests',
  'mp-ref' => 'MMS Referrals', 'mp-resign' => 'MMS Resign', 'tm-my' => 'MMS Team Direct Reports', 'tm-tree' => 'MMS Team Reporting Tree', 'tm-org' => 'MMS Team Org Tree', 'tm-an' => 'MMS Team Analytics',
  'tm-att' => 'MMS Team Attendance', 'tm-leaves' => 'MMS Team Leaves', 'tm-punch' => 'MMS Team Punch Approvals', 'tm-reg' => 'MMS Team Regularization', 'tm-req' => 'MMS Team My approvals',
  'tm-exit' => 'MMS Team Employee Exit', 'tm-payadj' => 'MMS Team Payroll Adjustments', 'tm-itacc' => 'MMS Team IT Access', 'tm-hire' => 'MMS Team Hiring', 'tm-addemp' => 'MMS Team Add New Employee');
for my $k (sort keys %ti) { my $n = ($s =~ s/'\Q$k\E':'MMS [^']*'/'$k':'$ti{$k}'/); if (!$n) { rep1(\$s, q{'rv-overview':'MMS Revenue Overview'}, qq{'$k':'$ti{$k}', 'rv-overview':'MMS Revenue Overview'}, "title $k"); } }

# ---------- JS and CSS ----------
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp("$dir/fix50-js.js");
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp("$dir/fix50-css.css");

# ---------- checks ----------
my %all; for my $m (qw(TVIEWS MVIEWS TMVIEWS)) { $s =~ /const $m = \{([^\n]*)\};/ or die $m; my $body = $1; $all{$_} = 1 for ($body =~ /'([a-z0-9-]+)':/g); }
for (keys %all) { die "view-$_ missing" if index($s, qq{id="view-$_"}) < 0; }
my @bad = grep { !$all{$_} } ($s =~ /href="#((?:mt|mp|tm)-[a-z0-9-]+)"/g); die "unresolved links: @bad" if @bad;
die "data-tmgo left in markup" if $s =~ /<a [^>]*data-tmgo|<button [^>]*data-tmgo/;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
