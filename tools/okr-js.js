/* ---------- OKR pages (read from the live app, 30 Nov 2026; the logged-in user is shown as You, nothing is saved) ---------- */
(() => {
  const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };

  /* Overview: company objectives collapse / expand */
  $('#oko-tog').addEventListener('click', e => { const b = e.currentTarget, open = b.getAttribute('aria-expanded') !== 'true';
    $('#oko-objs').hidden = !open; b.setAttribute('aria-expanded', open);
    b.innerHTML = `<svg class="i ic-s"><use href="#${open ? 'chevd' : 'chev'}"/></svg>${open ? 'Collapse' : 'Expand'}`; });

  /* My team: search, show pills, expand all, fill this month */
  const tf = $('#okt-f');
  const filt = () => { const q = $('#okt-q').value.trim().toLowerCase();
    const rows = [...$('#okt-body').querySelectorAll('tr[data-who]')]; let n = 0;
    rows.forEach(r => { const on = !q || r.dataset.who.includes(q); r.hidden = !on; n += on; });
    $('#okt-w').hidden = !n; $('#okt-none').hidden = !!n; };
  tf.addEventListener('submit', e => e.preventDefault());
  $('#okt-q').addEventListener('input', filt);
  $('#okt-pills').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
    const on = !b.classList.contains('on'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); filt(); });
  $('#okt-exp').addEventListener('click', e => { const b = e.currentTarget, ex = b.textContent.includes('Expand');
    b.innerHTML = `<svg class="i ic-s"><use href="#expand"/></svg>${ex ? 'Collapse all' : 'Expand all'}`;
    say('No one reports to you yet, so there are no rows to ' + (ex ? 'expand.' : 'collapse.')); });
  $('#okt-nov').addEventListener('click', () => say('The Nov 26 month editor opens under the row on the live app; it was not captured, so it is not designed here.'));

  /* Corporate team: period chip, collapse all */
  $('#okc-f').addEventListener('submit', e => e.preventDefault());
  $('#okc-per').addEventListener('change', e => { $('#okc-per-chip').textContent = e.target.value; say('Showing ' + e.target.value + '. No one reports to you yet, so the figures stay empty.'); });
  $('#okc-col').addEventListener('click', e => { const b = e.currentTarget, col = b.textContent.includes('Collapse');
    b.innerHTML = `<svg class="i ic-s"><use href="#expand"/></svg>${col ? 'Expand all' : 'Collapse all'}`; });

  /* Workspace: step strip, actions not captured */
  const steps = [...$('#okw-steps').children], how = [...document.querySelectorAll('.okm-how>div')];
  $('#okw-steps').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; const i = steps.indexOf(b);
    steps.forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-pressed', k === i); });
    how.forEach((h, k) => h.classList.toggle('on', k === i)); });
  $('#okw-add').addEventListener('click', () => say('The Add objective form was not captured from the live app, so it is not designed here.'));
  document.querySelectorAll('[data-okw-imp]').forEach(b => b.addEventListener('click', () => say('The Excel import dialog was not captured from the live app, so it is not designed here.')));
  $('#okw-done').addEventListener('click', () => say('Done editing was not captured from the live app (it may save straight away).'));
})();
