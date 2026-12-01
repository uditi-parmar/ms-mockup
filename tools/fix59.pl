#!/usr/bin/perl
# HR / Hiring & onboarding / Onboarding Request - Requests table:
#  - even spacing: every column except Actions takes only its content width, so the gap between columns is the
#    same everywhere and the spare width ends up in the last column;
#  - headers on one line;
#  - the edit action becomes a small icon button placed last, after "Joined".
use strict; use warnings;
my ($html) = @ARGV;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* fix59 */') >= 0;
my $old = q{<span class="hlp-ctl"><button class="btn-ghost sm" type="button" data-nd="Onboarding edit form" aria-label="Edit"><svg class="i ic-s"><use href="#pen"/></svg></button><button class="btn-ghost sm hr-dj" type="button">Didn't join</button><button class="btn-solid sm hr-jn" type="button"><svg class="i ic-s"><use href="#check"/></svg>Joined</button></span>};
my $new = q{<span class="hlp-ctl"><button class="btn-ghost sm hr-dj" type="button">Didn't join</button><button class="btn-solid sm hr-jn" type="button"><svg class="i ic-s"><use href="#check"/></svg>Joined</button><button class="hr2-ico" type="button" data-nd="Onboarding edit form" aria-label="Edit request" title="Edit"><svg class="i"><use href="#pen"/></svg></button></span>};
my $i = index($s, $old); die "action buttons not found" if $i < 0; die "not unique" if index($s, $old, $i + 1) >= 0;
substr($s, $i, length $old) = $new;
my $css = "/* fix59 */\n"
  . "main#view-hr-onb table th{white-space:nowrap!important}\n"
  . "main#view-hr-onb table th:not(:last-child),main#view-hr-onb table td:not(:last-child){width:1%}\n"
  . "\@media (min-width:1600px){main#view-hr-onb table th,main#view-hr-onb table td{padding-left:12px!important;padding-right:12px!important}main#view-hr-onb table th:first-child,main#view-hr-onb table td:first-child{padding-left:16px!important}}\n"
  . "\@media (max-width:1400px){main#view-hr-onb table th{letter-spacing:0}main#view-hr-onb .hr-dj,main#view-hr-onb .hr-jn{padding:0 9px;font-size:11.5px}main#view-hr-onb tbody td:last-child > *{gap:4px}}\n"
  . ".hr2-ico{width:28px;height:28px;border:0;border-radius:7px;background:none;color:var(--muted);display:inline-grid;place-items:center;cursor:pointer;flex:none}\n"
  . ".hr2-ico:hover{background:var(--surface-2);color:var(--accent-ink)}\n.hr2-ico .i{width:15px;height:15px}\n";
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
