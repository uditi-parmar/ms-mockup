/* ---------- fix173: one shared calendar for every date, month and date-time field ---------- */
(() => {
  const SEL = 'input[type=date],input[type=month],input[type=datetime-local]', ZONE = 38;
  const MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DOW = [['Mo','Monday'],['Tu','Tuesday'],['We','Wednesday'],['Th','Thursday'],['Fr','Friday'],['Sa','Saturday'],['Su','Sunday']];
  const p2 = n => String(n).padStart(2, '0'), iso = d => String(d.getFullYear()).padStart(4, '0') + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d || 1); };
  const pop = document.createElement('div'); pop.id = 'cal-pop'; pop.className = 'cal-pop'; pop.hidden = true;
  pop.setAttribute('role', 'dialog'); if('popover' in pop) pop.setAttribute('popover', 'manual');
  let inp = null, mode = 'day', view = null, focus = '', time = '09:00';
  const isMonth = () => inp.type === 'month', isDT = () => inp.type === 'datetime-local';
  const lo = () => (inp.min || '').slice(0, isMonth() ? 7 : 10), hi = () => (inp.max || '').slice(0, isMonth() ? 7 : 10);
  const off = k => (lo() && k < lo().slice(0, k.length)) || (hi() && k > hi().slice(0, k.length));
  const picked = () => inp.value.slice(0, isMonth() ? 7 : 10);
  const inIcon = (i, x) => { const r = i.getBoundingClientRect(); return x >= r.right - ZONE && x <= r.right; };
  const can = i => !i.disabled && !i.readOnly;

  const cell = (key, text, label, cls) => `<button type="button" class="cal-c ${cls}${key === picked() ? ' on' : ''}" data-cal-k="${key}" aria-label="${label}"${key === picked() ? ' aria-pressed="true"' : ''}${off(key) ? ' disabled' : ''} tabindex="${key === focus ? 0 : -1}">${text}</button>`;
  function draw(grab){
    const now = iso(new Date()), y = view.getFullYear(), m = view.getMonth(), y0 = y - y % 12;
    const title = mode === 'day' ? MON[m] + ' ' + y : mode === 'month' ? String(y) : y0 + ' to ' + (y0 + 11);
    let body = '';
    if(mode === 'day'){
      const s = new Date(y, m, 1); s.setDate(1 - (s.getDay() + 6) % 7);
      for(let i = 0; i < 42; i++){ const d = new Date(s); d.setDate(s.getDate() + i); const k = iso(d);
        body += cell(k, d.getDate(), d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear() + (k === now ? ', today' : ''), (d.getMonth() !== m ? 'out' : '') + (k === now ? ' now' : '')); }
      body = '<div class="cal-dow" aria-hidden="true">' + DOW.map(d => `<span>${d[0]}</span>`).join('') + '</div><div class="cal-g">' + body + '</div>';
    } else if(mode === 'month') body = '<div class="cal-g wide">' + MON.map((n, i) => { const k = p2(y).padStart(4, '0') + '-' + p2(i + 1); return cell(k, n.slice(0, 3), n + ' ' + y, k === now.slice(0, 7) ? 'now' : ''); }).join('') + '</div>';
    else body = '<div class="cal-g wide">' + Array.from({length: 12}, (_, i) => { const k = String(y0 + i).padStart(4, '0'); return cell(k, k, k, k === now.slice(0, 4) ? 'now' : ''); }).join('') + '</div>';
    const unit = mode === 'day' ? 'month' : mode === 'month' ? 'year' : '12 years', nav = (n, c) => `<button type="button" class="cal-nv ${c}" data-cal="${n}" aria-label="${n === 'prev' ? 'Previous' : 'Next'} ${unit}"><svg class="i"><use href="#chev"/></svg></button>`;
    const opt = (n, v, step) => Array.from({length: n / step}, (_, i) => p2(i * step)).concat(+v % step ? [v] : []).sort().map(t => `<option${t === v ? ' selected' : ''}>${t}</option>`).join('');
    pop.innerHTML = `<div class="cal-h">${nav('prev', 'l')}${mode === 'year' ? `<b class="cal-t" aria-live="polite">${title}</b>` : `<button type="button" class="cal-t" data-cal="up" aria-live="polite">${title}<svg class="i"><use href="#chevd"/></svg></button>`}${nav('next', '')}</div>${body}`
      + (isDT() ? `<div class="cal-tm"><span>Time</span><select data-cal-h aria-label="Hour">${opt(24, time.slice(0, 2), 1)}</select><i>:</i><select data-cal-m aria-label="Minute">${opt(60, time.slice(3, 5), 5)}</select></div>` : '')
      + `<div class="cal-f"><button type="button" class="cal-lk q" data-cal="clear"${inp.required || !inp.value ? ' disabled' : ''}>Clear</button><button type="button" class="cal-lk" data-cal="now"${off(isMonth() ? now.slice(0, 7) : now) ? ' disabled' : ''}>${isMonth() ? 'This month' : 'Today'}</button>${isDT() ? '<button type="button" class="btn-solid sm" data-cal="ok">Done</button>' : ''}</div>`;
    if(!pop.querySelector('.cal-c[tabindex="0"]')){ const c = pop.querySelector('.cal-c.on:not(:disabled)') || pop.querySelector('.cal-c:not(.out):not(:disabled)'); if(c) c.tabIndex = 0; }
    if(grab){ const c = pop.querySelector('.cal-c[tabindex="0"]'); (c || pop.querySelector('[data-cal]')).focus({preventScroll: true}); }
    place();
  }
  function place(){
    if(!inp) return;
    const r = inp.getBoundingClientRect(); if(!inp.isConnected || !r.width || r.bottom < 0 || r.top > innerHeight) return close();
    pop.style.left = pop.style.top = '0px';
    const b = pop.getBoundingClientRect(), k = b.width / pop.offsetWidth || 1, g = 6, pad = 8;   /* k: the page runs at a zoom */
    const x = Math.max(pad, Math.min(r.right - b.width, innerWidth - b.width - pad)), below = r.bottom + g + b.height <= innerHeight - pad, above = r.top - g - b.height >= pad;
    const t = below ? r.bottom + g : above ? r.top - g - b.height : Math.max(pad, innerHeight - b.height - pad);
    pop.style.left = (x - b.left) / k + 'px'; pop.style.top = (t - b.top) / k + 'px';
  }
  function open(i){
    close(); inp = i; mode = isMonth() ? 'month' : 'day'; focus = picked() || iso(new Date()).slice(0, isMonth() ? 7 : 10); if(!isMonth() && lo() && focus < lo()) focus = lo();
    view = day(focus); time = isDT() && i.value ? i.value.slice(11, 16) : '09:00';
    pop.setAttribute('aria-label', isMonth() ? 'Choose a month' : 'Choose a date');
    (i.closest('dialog[open]') || document.body).append(pop); pop.hidden = false; if(pop.showPopover) pop.showPopover();
    i.classList.add('cal-open'); draw(true);
  }
  function close(back){
    if(!inp) return; const i = inp; inp = null; i.classList.remove('cal-open');
    try { pop.hidePopover(); } catch(e) {} pop.hidden = true; if(back && i.isConnected) i.focus({preventScroll: true});
  }
  function set(v, stay){
    const i = inp; if(!stay) close(true);
    if(i.value !== v){ i.value = v; i.dispatchEvent(new Event('input', {bubbles: true})); i.dispatchEvent(new Event('change', {bubbles: true})); }
  }
  function step(n){ if(mode === 'day') view = new Date(view.getFullYear(), view.getMonth() + n, 1); else view = new Date(view.getFullYear() + n * (mode === 'month' ? 1 : 12), view.getMonth(), 1); focus = ''; }
  function choose(k){
    if(mode === 'year'){ view = new Date(+k, view.getMonth(), 1); mode = 'month'; focus = ''; return draw(true); }
    if(mode === 'month' && !isMonth()){ view = day(k); mode = 'day'; focus = ''; return draw(true); }
    focus = k; if(isDT()){ view = day(k); set(k + 'T' + time, true); if(inp) draw(true); } else set(k);
  }
  pop.addEventListener('click', e => { e.stopPropagation(); if(!inp) return;
    const c = e.target.closest('[data-cal-k]'); if(c) return choose(c.dataset.calK);
    const b = e.target.closest('[data-cal]'); if(!b) return; const a = b.dataset.cal;
    if(a === 'prev' || a === 'next'){ step(a === 'prev' ? -1 : 1); draw(); pop.querySelector(`[data-cal=${a}]`).focus(); }
    else if(a === 'up'){ mode = mode === 'day' ? 'month' : 'year'; focus = ''; draw(true); }
    else if(a === 'clear') set('');
    else if(a === 'ok') close(true);
    else { const d = new Date(), k = iso(d); if(isDT()){ time = p2(d.getHours()) + ':' + p2(d.getMinutes()); mode = 'day'; choose(k); } else set(isMonth() ? k.slice(0, 7) : k); }
  });
  pop.addEventListener('change', e => { e.stopPropagation(); if(!inp) return; time = pop.querySelector('[data-cal-h]').value + ':' + pop.querySelector('[data-cal-m]').value; set((picked() || iso(view)) + 'T' + time, true); if(inp) draw(); });
  ['mousedown', 'pointerdown', 'input'].forEach(t => pop.addEventListener(t, e => e.stopPropagation()));
  addEventListener('keydown', e => {
    if(inp && pop.contains(e.target)){
      if(e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); return close(true); }
      if(e.key === 'Tab'){ const f = [...pop.querySelectorAll('button:not(:disabled):not([tabindex="-1"]),select')], at = f.indexOf(document.activeElement); if((e.shiftKey && at <= 0) || (!e.shiftKey && at === f.length - 1)){ e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } return; }
      const c = e.target.closest('[data-cal-k]'); if(!c) return;
      const w = mode === 'day' ? 7 : 3, mv = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -w, ArrowDown: w}[e.key], k = c.dataset.calK;
      let d = null;
      if(mv) d = mode === 'day' ? new Date(day(k).getFullYear(), day(k).getMonth(), day(k).getDate() + mv) : mode === 'month' ? new Date(day(k).getFullYear(), day(k).getMonth() + mv, 1) : new Date(+k + mv, 0, 1);
      else if(mode === 'day' && (e.key === 'PageUp' || e.key === 'PageDown')) d = new Date(day(k).getFullYear(), day(k).getMonth() + (e.key === 'PageUp' ? -1 : 1), Math.min(day(k).getDate(), 28));
      if(!d) return; e.preventDefault(); e.stopPropagation();
      const n = iso(d).slice(0, mode === 'day' ? 10 : mode === 'month' ? 7 : 4); if(off(n)) return; focus = n; view = new Date(d.getFullYear(), mode === 'year' ? view.getMonth() : d.getMonth(), 1); draw(true);
    } else if(e.target.matches && e.target.matches(SEL) && can(e.target) && (e.key === ' ' || e.key === 'F4' || (e.altKey && e.key === 'ArrowDown'))){ e.preventDefault(); e.stopPropagation(); open(e.target); }
    else if(inp && e.key === 'Escape'){ e.preventDefault(); e.stopPropagation(); close(true); }
  }, true);
  let wasOpen = null;
  addEventListener('pointerdown', e => { wasOpen = inp; if(inp && !pop.contains(e.target)) close(); }, true);
  addEventListener('mousedown', e => { const i = e.target.closest && e.target.closest(SEL); if(i && can(i) && inIcon(i, e.clientX)) e.preventDefault(); }, true);
  addEventListener('click', e => { const i = e.target.closest && e.target.closest(SEL); if(!i || !e.detail || !can(i)) return;
    const touch = e.pointerType === 'touch'; if(!touch && !inIcon(i, e.clientX)) return;
    e.preventDefault(); if(wasOpen !== i) open(i); }, true);
  addEventListener('pointermove', e => { const i = e.target.closest && e.target.closest(SEL); if(i) i.style.cursor = can(i) && inIcon(i, e.clientX) ? 'pointer' : ''; }, {passive: true});
  addEventListener('scroll', e => { if(inp && !pop.contains(e.target)) place(); }, true); addEventListener('resize', place); addEventListener('hashchange', () => close());
})();
