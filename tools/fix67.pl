#!/usr/bin/perl
# HR / Attendance & leave / Leave Balance: the "Edit" text button in each row becomes a small pencil icon button.
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
my $old = q~<td><button class="btn-ghost sm" type="button" data-nd="Leave balance editor">Edit</button></td~;
my $new = q~<td class="hr2-ic"><button class="hr2-ico" type="button" data-nd="Leave balance editor" aria-label="Edit leave balance for ${r[0]}" title="Edit"><svg class="i"><use href="#pen"/></svg></button></td~;
my $i = index($s, $old); die "already applied or not found\n" if $i < 0; die "not unique" if index($s, $old, $i + 1) >= 0;
substr($s, $i, length $old) = $new;
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = "/* fix67 */\n#hrl-lb td.hr2-ic{width:1%;white-space:nowrap;padding-top:2px !important;padding-bottom:2px !important}\n";
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
