#!/usr/bin/perl
# 1. Exit Report / Exits by month: headings read horizontally. 23 columns can't fit side by side with horizontal headings,
#    so the table is turned: one row per property, the 12 months + Total across. Same figures as live.
# 2. Attendance & leave / Attendance: all 30 rows (was 8). The first 8 are the live capture; the other 22 are sample rows
#    for the same people as the Employees directory sample rows (Employee 115-136, IHPL9801-9822), with the page's own
#    arithmetic (Paydays = P + PL + WO + HO + CO, Req hrs = 9 h per present day, +/- = Work - Req).
use strict; use warnings;
my ($html, $rows) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
open my $r, '<:raw', $rows or die "$rows: $!"; my $add = <$r>; close $r;
die "already applied\n" if index($s, '/* fix66 */') >= 0;
sub rep { my ($old, $new, $what) = @_; my $i = index($s, $old); die "$what not found" if $i < 0; die "$what not unique" if index($s, $old, $i + 1) >= 0; substr($s, $i, length $old) = $new; }
rep(q~  $('#xr-mh').innerHTML = `<th scope="col">Month</th>${PROPS.map(p => `<th scope="col" class="r xr-v"><span>${esc(p)}</span></th>`).join('')}<th scope="col" class="r xr-v xr-t"><span>Total</span></th>`;
  $('#xr-mb').innerHTML = MONTHS.map(m => `<tr><th scope="row">${m}</th>${PROPS.map((p, i) => c(M[m] ? M[m][i] : 0)).join('')}${c(rowTot(m)).replace('r num', 'r num xr-t')}</tr>`).join('');
  $('#xr-mf').innerHTML = `<th scope="row">Total</th>${PROPS.map((p, i) => c(colTot(i))).join('')}<td class="r num xr-t">${GRAND}</td>`;~,
q~  /* fix66 */ $('#xr-mh').innerHTML = `<th scope="col">Property</th>${MONTHS.map(m => `<th scope="col" class="r">${m}</th>`).join('')}<th scope="col" class="r xr-t">Total</th>`;
  $('#xr-mb').innerHTML = PROPS.map((p, i) => `<tr><th scope="row">${esc(p)}</th>${MONTHS.map(m => c(M[m] ? M[m][i] : 0)).join('')}${c(colTot(i)).replace('r num', 'r num xr-t')}</tr>`).join('');
  $('#xr-mf').innerHTML = `<th scope="row">Total</th>${MONTHS.map(m => c(rowTot(m))).join('')}<td class="r num xr-t">${GRAND}</td>`;~, 'exits by month table');
my $last = q~['INT088','Employee 17','F&B - Service','25.50',26,'0.0','0.0','0.0','0.0',0,0,'2.0',1,'275:42','234:00','+41:42']];~;
rep($last, substr($last, 0, -2) . ",\n    $add];", 'attendance rows');
rep('<p class="mt-note">8 of the 30 rows, as captured from the live app.</p>', '<p class="mt-note">All 30 rows. The first 8 were captured from the live app; the other 22 are sample rows for the rest of the property\'s staff, worked out the same way (Paydays = P + PL + WO + HO + CO).</p>', 'attendance note');
my $css = "/* fix66 */\n.xr-m th,.xr-m td{padding-left:8px !important;padding-right:8px !important}\n.xr-m thead th{white-space:nowrap}\n.xr-m tbody th,.xr-m tfoot th{text-transform:none;letter-spacing:0;font-size:12.5px;color:var(--ink);background:none;font-weight:600;text-align:left;white-space:nowrap}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
