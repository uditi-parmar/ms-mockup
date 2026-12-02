#!/usr/bin/perl
# HR / Exits & F&F / Exit Report matched to live (read 2 Dec 2026, view only): All properties scope, Month + Department filters,
# "Joiners & exits" list with Notify, and "Exits by month" with one column per property (336 total) and a working CSV download.
use strict; use warnings; use FindBin;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* fix65:') >= 0;
sub slurp { open my $h, '<:raw', "$FindBin::Bin/$_[0]" or die "$_[0]: $!"; local $/; my $c = <$h>; close $h; $c }
my $open = qq{    <main class="content view mtv hr2v" id="view-hr-exitrep" hidden>\n};
my $a = index($s, $open); die "view" if $a < 0; $a += length $open;
my $b = index($s, "    </main>\n", $a); die "view end" if $b < 0;
my $mon = join '', map { "<option>$_</option>" } ('December 2026','November 2026','October 2026','September 2026','August 2026','July 2026','June 2026','May 2026','April 2026');
substr($s, $a, $b - $a) = qq{      <section class="f-head">
        <div><div class="crumb">HR <span>/</span> Exits &amp; F&amp;F <span>/</span> Exit Report</div><h1>Monthly Exits</h1><p class="mt-note">FY 2026-27 · Location: <b>All properties</b> (set via the top-bar Location) · internal transfers excluded</p></div>
      </section>
      <section class="card panel xr-f" aria-label="Filters">
        <label class="fld"><span>Month (joiners &amp; exits table)</span><select id="xr-mon">$mon</select></label>
        <label class="fld"><span>Department</span><select id="hrx-dept"></select></label>
      </section>
      <section class="card panel" aria-labelledby="xr-je-h">
        <div class="mod-h"><h3 id="xr-je-h"><svg class="i"><use href="#users"/></svg>Joiners &amp; exits · <span id="xr-jm">December 2026</span> · All properties <span class="muted" id="xr-jc"></span></h3><button class="btn-solid" type="button" id="xr-notify"><svg class="i ic-s"><use href="#bell"/></svg>Notify</button></div>
        <div class="tbl-wrap"><table class="compact xr-je"><thead><tr><th>Type</th><th>Code</th><th>First name</th><th>Last name</th><th>Department</th><th>Designation</th><th>Property</th><th class="r">Date</th><th>Status</th><th>Exit reason</th></tr></thead><tbody id="xr-jb"></tbody></table></div>
        <p class="mt-note" id="xr-jn"></p>
      </section>
      <section class="card panel" aria-labelledby="hrx-rp-h">
        <div class="mod-h"><h3 id="hrx-rp-h"><svg class="i"><use href="#chart"/></svg>Exits by month <span class="muted" id="xr-mt"></span></h3><button class="btn-solid" type="button" id="xr-csv"><svg class="i ic-s"><use href="#down"/></svg>Download CSV</button></div>
        <div class="tbl-wrap"><table class="compact xr-m"><thead><tr id="xr-mh"></tr></thead><tbody id="xr-mb"></tbody><tfoot><tr id="xr-mf"></tr></tfoot></table></div>
        <p class="mt-note">Counts an employee in the month of their date of exit. Internal transfers are not counted as exits. Use the top-bar Location to filter to one property, and the Department dropdown to narrow further. Download CSV to open in Excel.</p>
      </section>
};
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = slurp('fix65.css');
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp('fix65.js');
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
