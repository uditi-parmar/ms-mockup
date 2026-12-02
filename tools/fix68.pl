#!/usr/bin/perl
# HR / Assets / Assets: Assignments and Inventory become two tabs of one card (as on live), each with sample data;
# KPIs, filters and the Return action work. Code in fix68.js.
use strict; use warnings; use FindBin;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* fix68') >= 0;
sub slurp { open my $h, '<:raw', "$FindBin::Bin/$_[0]" or die "$_[0]: $!"; local $/; my $c = <$h>; close $h; $c }
my $a = index($s, '      <div class="hlp-kpis card"><div><small>In inventory</small>'); die "kpis" if $a < 0;
my $open = index($s, 'id="view-hr-assets"'); die "view" if $open < 0 || $open > $a;
my $b = index($s, "    </main>\n", $a); die "end" if $b < 0;
substr($s, $a, $b - $a) = q{      <div class="hlp-kpis card"><div><small>In inventory</small><b class="num" id="as-k-inv">13</b></div><div><small>Available</small><b class="num ok" id="as-k-av">3</b></div><div><small>Issued</small><b class="num" id="as-k-is">8</b></div><div><small>Lost / damaged</small><b class="num bad" id="as-k-ld">2</b></div><div><small>Open assignments</small><b class="num" id="as-k-open">8</b></div></div>
      <section class="card panel as-card" aria-label="Assets">
        <div class="as-tabs" role="tablist" aria-label="Assets view">
          <button type="button" role="tab" id="as-t-asg" data-astab="asg" aria-controls="as-p-asg" aria-selected="true" class="on">Assignments <span class="as-n" id="as-n-asg"></span></button>
          <button type="button" role="tab" id="as-t-inv" data-astab="inv" aria-controls="as-p-inv" aria-selected="false" tabindex="-1">Inventory <span class="as-n" id="as-n-inv"></span></button>
        </div>
        <div id="as-p-asg" role="tabpanel" aria-labelledby="as-t-asg">
          <form class="hlp-ctl hr-f" novalidate><label class="fld"><span>Category</span><select id="as-cat"></select></label><label class="fld"><span>Employee</span><select id="as-emp"></select></label><label class="fld"><span>Show</span><select id="as-show"><option>Currently issued</option><option>Returned</option><option>All</option></select></label></form>
          <div class="tbl-wrap"><table class="compact"><thead><tr><th>Employee</th><th>Employee ID</th><th>Location</th><th>Category</th><th>Item</th><th class="r">Qty</th><th>Issued</th><th>Returned</th><th>Action</th></tr></thead><tbody id="as-ab"></tbody></table></div>
        </div>
        <div id="as-p-inv" role="tabpanel" aria-labelledby="as-t-inv" hidden>
          <form class="hlp-ctl hr-f" novalidate><label class="fld"><span>Category</span><select id="as-icat"></select></label><span class="muted as-ic" id="as-ic"></span></form>
          <div class="tbl-wrap"><table class="compact"><thead><tr><th>Tag</th><th>Category</th><th>Brand / model</th><th>Serial</th><th>Property</th><th>Status</th><th class="r">Value</th><th><span class="vh">Actions</span></th></tr></thead><tbody id="as-ib"></tbody></table></div>
        </div>
        <p class="mt-note">Sample data. On live, Gokarna Luxuria has the first two inventory items (IHPL-MOB-24, IHPL-SIM-42) and no assignments yet. Names and employee IDs are made up.</p>
      </section>
};
my $css = "/* fix68 */\n.as-tabs{display:flex;gap:4px;margin:-4px 0 14px;border-bottom:1px solid var(--border)}\n.as-tabs button{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px;margin-bottom:-1px;border-bottom:2px solid transparent;font-size:13.5px;font-weight:600;color:var(--muted);cursor:pointer}\n.as-tabs button:hover{color:var(--ink)}\n.as-tabs button.on{color:var(--accent-ink);border-bottom-color:var(--accent)}\n.as-tabs button:focus-visible{outline:2px solid var(--icon-blue);outline-offset:-2px}\n.as-n{min-width:22px;height:20px;padding:0 7px;border-radius:999px;background:var(--surface-2);font:700 11px/20px var(--font);text-align:center;color:var(--muted)}\n.as-tabs button.on .as-n{background:var(--pale);color:var(--accent-ink)}\n.as-ic{align-self:flex-end;padding-bottom:9px;font-size:12.5px}\n#as-ib td.hr2-ic{width:1%;padding-top:2px !important;padding-bottom:2px !important}\n#as-ib .hr2-ico{font-size:18px;line-height:1}\n.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp('fix68.js');
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
