#!/usr/bin/perl
# HR / People / Employees: show all 30 rows of the Gokarna Luxuria directory (was 8).
# The first 8 rows are the ones captured from the live app; the other 22 are sample rows that match the page's
# own totals (30 active, 28 on probation, 2 permanent) and the property's position designations. Placeholder names.
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, "['IHPL9801',") >= 0;
my @rows = (
 ['Employee 115','Assistant General Manager','Property Management','Permanent',''],
 ['Employee 116','Executive','Front Desk','Probation','9d left · Review not raised yet'],
 ['Employee 117','Associate','Front Desk','Probation','12d left · Review not raised yet'],
 ['Employee 118','Head Chef','Kitchen - Production','Probation','14d left · Review not raised yet'],
 ['Employee 119','Commi I','Kitchen - Production','Probation','15d left · Review not raised yet'],
 ['Employee 120','Commi III','Kitchen - Production','Probation','18d left · Review not raised yet'],
 ['Employee 121','Commi III','Kitchen - Production','Probation','18d left · Review not raised yet'],
 ['Employee 122','KST','Kitchen - Others','Probation','21d left · Review not raised yet'],
 ['Employee 123','Steward','F&B - Service','Probation','23d left · Review not raised yet'],
 ['Employee 124','Steward','F&B - Service','Probation','25d left · Review not raised yet'],
 ['Employee 125','Senior Steward','F&B - Service','Probation','28d left · Review not raised yet'],
 ['Employee 126','Associate','Housekeeping','Probation','30d left · Review not raised yet'],
 ['Employee 127','Associate','Housekeeping','Probation','33d left · Review not raised yet'],
 ['Employee 128','Senior Associate','Housekeeping','Probation','36d left · Review not raised yet'],
 ['Employee 129','Executive','Housekeeping','Probation','40d left · Review not raised yet'],
 ['Employee 130','Executive','Maintenance','Probation','44d left · Review not raised yet'],
 ['Employee 131','Security Guard','Security','Probation','47d left · Review not raised yet'],
 ['Employee 132','Security Guard','Security','Probation','51d left · Review not raised yet'],
 ['Employee 133','Gardener','Gardening','Probation','55d left · Review not raised yet'],
 ['Employee 134','Manager','Community Development','Probation','60d left · Review not raised yet'],
 ['Employee 135','Associate','Front Desk','Probation','66d left · Review not raised yet'],
 ['Employee 136','Intern','F&B - Service','Probation','72d left · Review not raised yet'],
);
my $i = 0;
my $add = join '', map { my $r = $_; ++$i; sprintf(",\n    ['IHPL98%02d','%s','%s','%s','%s'%s]", $i, $r->[0], $r->[1], $r->[2], $r->[3], $r->[4] ne '' ? ",'$r->[4]'" : '') } @rows;
my $anchor = q{    ['IHPL9010','Employee 28','Associate','Housekeeping','Probation','5d left · Review not raised yet']];};
my $a = index($s, $anchor); die "EMP anchor not found" if $a < 0; die "EMP anchor not unique" if index($s, $anchor, $a + 1) >= 0;
(my $new = $anchor) =~ s/\]\];$/]$add];/;
substr($s, $a, length $anchor) = $new;
my $note = '<p class="mt-note">8 of the 30 rows, as captured from the live app.</p>';
my $n = index($s, $note); die "note not found" if $n < 0;
substr($s, $n, length $note) = '<p class="mt-note">All 30 rows. The first 8 were captured from the live app; the other 22 are sample rows that match the totals above (28 on probation, 2 permanent).</p>';
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
