#!/usr/bin/perl
# HR Overview: one "HR areas" section instead of live's second tab strip. One card per sidebar area with that area's
# headline figures (from the matching live tab) and links to exactly the pages the sidebar lists. Code in fix70.js.
use strict; use warnings; use FindBin;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, 'id="hro-areas"') >= 0;
sub slurp { open my $h, '<:raw', "$FindBin::Bin/$_[0]" or die "$_[0]: $!"; local $/; my $c = <$h>; close $h; $c }
my $anchor = qq{      </div>\n      <section class="card panel" aria-labelledby="hro-ip-h">};
my $i = index($s, $anchor); die "anchor" if $i < 0; die "anchor not unique" if index($s, $anchor, $i + 1) >= 0;
substr($s, $i + length("      </div>\n"), 0) = qq{      <section class="card panel" aria-labelledby="hro-ar-h">
        <div class="mod-h"><h3 id="hro-ar-h"><svg class="i"><use href="#grid"/></svg>HR areas</h3><span class="muted">Every HR page, grouped the same way as the sidebar</span></div>
        <div class="ha-g" id="hro-areas"></div>
        <p class="mt-note">Live MS has a second row of tabs here (Employees &amp; positions, Hiring &amp; onboarding, ...) whose pages differ from the top menus. In this design the sidebar is the only menu, and these cards link to the same pages it lists. Figures are from live, all properties, 2 Dec 2026.</p>
      </section>
};
my $css = "/* fix70: HR areas */\n.ha-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}\n.ha-c{display:flex;flex-direction:column;gap:12px;padding:14px;border:1px solid var(--border);border-radius:12px;min-width:0}\n.ha-h{display:flex;gap:10px;align-items:flex-start}\n.ha-h > .i{flex:none;width:30px;height:30px;padding:7px;border-radius:9px;background:var(--pale);color:var(--accent-ink)}\n.ha-h h4{margin:0;font-size:14.5px}\n.ha-h h4 a{color:var(--ink);text-decoration:none}\n.ha-h h4 a:hover{color:var(--accent-ink);text-decoration:underline}\n.ha-h p{margin:2px 0 0;font-size:12px;line-height:1.45;color:var(--muted)}\n.ha-ss{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n.ha-s{min-width:0}\n.ha-s p{margin:0 0 6px;font-size:11px;font-weight:700;color:var(--muted)}\n.ha-r{display:grid;grid-template-columns:minmax(0,1fr) minmax(40px,90px) auto;align-items:center;gap:6px;font-size:11.5px;margin-bottom:4px}\n.ha-r span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.ha-r i{height:6px;border-radius:3px;background:var(--surface-2);overflow:hidden}\n.ha-r i b{display:block;height:100%;border-radius:3px;background:var(--icon-blue)}\n.ha-r em{font-style:normal;font-weight:600;min-width:30px;text-align:right}\n.ha-note{margin:0;font-size:12px;color:var(--muted)}\n.ha-p{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:10px;border-top:1px solid var(--line)}\n.ha-p small{width:100%;font-size:10.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--muted)}\n.ha-p a{text-decoration:none;padding:3px 9px;border:1px solid var(--border);border-radius:999px;font-size:12px;font-weight:500;color:var(--ink)}\n.ha-p a:hover{background:var(--surface-2);color:var(--accent-ink)}\n\@media (max-width:1400px){.ha-ss{grid-template-columns:1fr}}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = slurp('fix70.js');
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
