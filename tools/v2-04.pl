#!/usr/bin/perl
# v2 pattern for every module (was HR and Team Hiring only): each sidebar dropdown group becomes one item, and the
# group's pages show as tabs under the page title (More menu for overflow). Items that are links to another module
# (e.g. My Portal > Expenses & travel > New travel request) stay as tabs that open that page.
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* v2-04 */') >= 0;
sub rep { my ($old, $new, $what) = @_; my $i = index($s, $old); die "$what not found" if $i < 0; die "$what not unique" if index($s, $old, $i + 1) >= 0; substr($s, $i, length $old) = $new; }
rep(q~/* ---------- v2-01: HR area pages as tabs (second version) ---------- */~, q~/* ---------- v2-01 + v2-04: every sidebar dropdown group as one item, its pages as tabs ---------- */~, 'js title');
rep(q~const side = document.getElementById('hr-sub'); if(!side) return; const sideTm = document.getElementById('tmhir-sub');~, q~const side = document.querySelector('.nav'); if(!side) return;~, 'nav root');
rep(q~a = side.querySelector(`.sub2 a[data-fv="${CSS.escape(h)}"]`) || (sideTm && sideTm.querySelector(`a[data-fv="${CSS.escape(h)}"]`));~, q~a = side.querySelector(`.subnav .sub2 a[data-fv="${CSS.escape(h)}"]`);~, 'lookup');
rep(q~items = [...sub.querySelectorAll('a[data-fv]')];~, q~items = [...sub.querySelectorAll('a')];~, 'items');
rep(q~${items.map(i => { const on = i.dataset.fv === h; return `<a href="#${i.dataset.fv}"${on ? ' class="on" aria-current="page"' : ''}>${i.innerHTML}</a>`; }).join('')}~,
    q~${items.map(i => { const on = !!i.dataset.fv && i.dataset.fv === h; return `<a href="${i.getAttribute('href')}"${on ? ' class="on" aria-current="page"' : ''}>${i.innerHTML}</a>`; }).join('')}~, 'tab links');
my $css = "/* v2-04 */\n.subnav .sub2{display:none !important}\n.subnav a.has-dd .dd{display:none}\n.subnav a.has-dd.pg-open{background:var(--side-active);color:#fff;font-weight:600}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
