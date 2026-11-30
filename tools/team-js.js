/* ---------- Team module pages (read from the live app, 30 Nov 2026; the logged-in manager has no reports, so every list is empty) ---------- */
(() => {
  const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const TM = document.querySelectorAll('[id^="view-tm-"]');

  /* Light interactions: filters and forms show a toast, buttons for missing forms say so, nothing is submitted */
  TM.forEach(v => {
    v.addEventListener('submit', e => { e.preventDefault(); say(e.target.dataset.msg || 'Filters applied.'); });
    v.addEventListener('click', e => {
      const g = e.target.closest('[data-tmgo]');
      if(g){ e.preventDefault(); if(!location.hash.endsWith('tm-hire')) location.hash = 'tm-hire';
        setTimeout(() => document.getElementById(g.dataset.tmgo).closest('section').scrollIntoView({block:'start', behavior:'smooth'}), 60); return; }
      const b = e.target.closest('[data-nd],button[data-msg]'); if(!b || b.tagName === 'FORM') return; e.preventDefault();
      say(b.dataset.nd ? `The ${b.dataset.nd} has not been designed yet.` : b.dataset.msg);
    });
  });

  /* Org tree: Individual / All view */
  const view = $('#tmm-view');
  view.addEventListener('change', () => { const all = view.value === 'all';
    $('#tmm-sel').hidden = !all; $('#tmm-allc').hidden = !all;
    $('#tmm-pick').textContent = all ? 'The bulk OKR sheet is available to founders and the developer head only.' : 'Select a team member to view their performance.'; });

  /* Regularization: status filter changes the empty message */
  const rg = $('#tma-rgs');
  rg.addEventListener('change', () => { $('#tma-rge').textContent = rg.selectedOptions[0].dataset.e; });

  /* File pickers show the chosen file name */
  document.querySelectorAll('#view-tm-hire .tm-file').forEach(f => f.addEventListener('change', () => {
    f.closest('.tm-up').querySelector('small').textContent = f.files.length ? f.files[0].name : 'No file chosen'; }));
})();

