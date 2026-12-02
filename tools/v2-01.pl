#!/usr/bin/perl
# mms-home-v2.html only (the second version; mms-home.html stays as it is).
# HR sidebar: one item per area, no dropdowns. The area's pages show as tabs at the top of each of its pages;
# tabs that do not fit on one row go into a "More" menu. The page lists are read from the (now hidden) sidebar lists,
# so the tabs always match them.
use strict; use warnings;
my ($html) = @ARGV;
die "v2 only\n" unless $html =~ /v2/;
local $/; open my $f, '<:raw', $html or die "$html: $!"; my $s = <$f>; close $f;
die "already applied\n" if index($s, '/* v2-01 */') >= 0;
my $css = <<'CSS';
/* v2-01: HR areas as single sidebar items, pages as tabs */
#hr-sub .sub2{display:none !important}
#hr-sub a.has-dd .dd{display:none}
#hr-sub a.has-dd.pg-open{background:var(--side-active);color:#fff;font-weight:600}
.v2-tabs{display:flex;align-items:flex-end;gap:4px;margin:0 0 4px;border-bottom:1px solid var(--border);min-width:0;position:relative}
.v2-row{display:flex;flex:1;min-width:0;overflow:hidden}
.v2-row a,.v2-more > button{display:inline-flex;align-items:center;gap:6px;flex:none;height:42px;padding:0 14px;margin-bottom:-1px;border-bottom:2px solid transparent;font-size:13px;font-weight:600;color:var(--muted);white-space:nowrap;text-decoration:none;cursor:pointer;background:none}
.v2-row a:hover,.v2-more > button:hover{color:var(--ink)}
.v2-row a.on,.v2-more > button.on{color:var(--accent-ink);border-bottom-color:var(--accent)}
.v2-row a:focus-visible,.v2-more > button:focus-visible,.v2-menu a:focus-visible{outline:2px solid var(--icon-blue);outline-offset:-2px}
.v2-more{flex:none;position:relative}
.v2-more > button .i{width:14px;height:14px}
.v2-more > button[aria-expanded="true"] .i{transform:rotate(180deg)}
.v2-menu{position:absolute;right:0;top:calc(100% + 6px);z-index:30;min-width:220px;padding:6px;border:1px solid var(--border);border-radius:12px;background:var(--surface);box-shadow:0 12px 28px rgba(15,23,42,.14)}
.v2-menu a{display:block;padding:8px 10px;border-radius:8px;font-size:13px;font-weight:500;color:var(--ink);text-decoration:none;white-space:nowrap}
.v2-menu a:hover{background:var(--surface-2)}
.v2-menu a.on{background:var(--pale);color:var(--accent-ink);font-weight:600}
CSS
my $js = <<'JS';
/* ---------- v2-01: HR area pages as tabs (second version) ---------- */
(() => {
  const side = document.getElementById('hr-sub'); if(!side) return;
  const bar = document.createElement('nav'); bar.className = 'v2-tabs';
  const close = () => { const m = bar.querySelector('.v2-menu'), b = bar.querySelector('.v2-more > button'); if(m) m.hidden = true; if(b) b.setAttribute('aria-expanded', 'false'); };
  const fit = () => { const row = bar.querySelector('.v2-row'); if(!row) return; const more = bar.querySelector('.v2-more'), menu = bar.querySelector('.v2-menu');
    [...menu.children].forEach(a => row.appendChild(a)); more.hidden = true;
    const links = [...row.children]; if(row.scrollWidth <= row.clientWidth + 1) return;
    more.hidden = false; const room = row.clientWidth; let used = 0, cut = links.length;
    for(let i = 0; i < links.length; i++){ used += links[i].offsetWidth + 4; if(used > room){ cut = i; break; } }
    links.slice(cut).forEach(a => menu.appendChild(a));
    const btn = more.querySelector('button'), act = menu.querySelector('a.on');
    btn.classList.toggle('on', !!act); btn.querySelector('span').textContent = act ? act.textContent : 'More'; };
  const render = () => { const h = location.hash.slice(1), a = side.querySelector(`.sub2 a[data-fv="${CSS.escape(h)}"]`);
    if(!a){ bar.remove(); return; }
    const sub = a.closest('.sub2'), head = sub.previousElementSibling, items = [...sub.querySelectorAll('a[data-fv]')];
    const view = document.querySelector('main.view:not([hidden])'); if(!view) return;
    bar.setAttribute('aria-label', `${head.textContent.trim()} pages`);
    bar.innerHTML = `<div class="v2-row">${items.map(i => { const on = i.dataset.fv === h; return `<a href="#${i.dataset.fv}"${on ? ' class="on" aria-current="page"' : ''}>${i.innerHTML}</a>`; }).join('')}</div>`
      + `<div class="v2-more" hidden><button type="button" aria-haspopup="true" aria-expanded="false"><span>More</span><svg class="i"><use href="#chevd"/></svg></button><div class="v2-menu" hidden></div></div>`;
    const fh = view.querySelector(":scope > .f-head"); if(fh) fh.after(bar); else view.prepend(bar); fit(); };
  bar.addEventListener('click', e => { const b = e.target.closest('.v2-more > button'); if(b){ const m = bar.querySelector('.v2-menu'), open = m.hidden; m.hidden = !open; b.setAttribute('aria-expanded', String(open)); if(open){ const f = m.querySelector('a'); if(f) f.focus(); } return; }
    if(e.target.closest('.v2-menu a')) close(); });
  document.addEventListener('click', e => { if(!e.target.closest('.v2-more')) close(); });
  bar.addEventListener('keydown', e => { if(e.key === 'Escape'){ close(); const b = bar.querySelector('.v2-more > button'); if(b) b.focus(); } });
  addEventListener('hashchange', () => setTimeout(render, 0)); addEventListener('resize', () => { close(); fit(); });
  setTimeout(render, 0);
})();

JS
my $c = index($s, '.chip.band-top{'); die "css anchor" if $c < 0;
substr($s, $c, 0) = $css;
my $j = index($s, '/* ---------- Founder area tabs ---------- */'); die "js anchor" if $j < 0;
substr($s, $j, 0) = $js;
open my $o, '>:raw', $html or die $!; print $o $s; close $o;
print "ok\n";
