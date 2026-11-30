p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


anchor = '''<p class="fine">Returning an asset? Hand it to HR and they'll mark it returned on their end.</p>
      </section>'''
html = anchor + '''

      <div class="mp-cols id-row">
        <section class="card panel" aria-labelledby="idc-h">
          <div class="mod-h">
            <div><h3 id="idc-h">Company ID card</h3><p>Portrait credit-card size (54 × 85.6 mm) for a lanyard holder. Print the PDF at 100% scale - no fit-to-page. Page 1 is the front, page 2 the reverse.</p></div>
          </div>
          <div class="idc-wrap">
            <div class="idc-stage">
              <div class="seg sm" role="group" aria-label="Card side"><button aria-pressed="true" data-side="front">Front</button><button aria-pressed="false" data-side="back">Back</button></div>
              <div class="idcard" id="idc-front">
                <div class="idc-top"><svg class="idc-logo" viewBox="0 0 42 22" aria-hidden="true"><path d="M2 13c4-8 10-8 19-1 9-7 15-7 19 1-6 4-12 4-19-2-7 6-13 6-19 2z" fill="#fff"/></svg><div><b>EMPLOYEE</b><span>IDENTITY CARD</span></div></div>
                <div class="idc-photo" id="idc-photo"><b>UP</b><small>PHOTO PENDING</small></div>
                <div class="idc-name"><b>Uditi Parmar</b><span>Associate</span></div>
                <dl class="idc-dl">
                  <div><dt>ID</dt><dd>IHPL1496</dd></div>
                  <div><dt>Department</dt><dd>IT · Software Development</dd></div>
                  <div><dt>Property</dt><dd>Head Office</dd></div>
                  <div><dt>Joined</dt><dd>23 Nov 2026</dd></div>
                  <div><dt>Blood group</dt><dd id="idc-bg">B+</dd></div>
                </dl>
                <div class="idc-foot">INDIA HOSTELS PVT LTD</div>
              </div>
              <div class="idcard idc-back" id="idc-back" hidden>
                <div class="idc-top"><svg class="idc-logo" viewBox="0 0 42 22" aria-hidden="true"><path d="M2 13c4-8 10-8 19-1 9-7 15-7 19 1-6 4-12 4-19-2-7 6-13 6-19 2z" fill="#fff"/></svg><div><b>EMPLOYEE</b><span>IDENTITY CARD</span></div></div>
                <p class="idc-back-t">The reverse side prints from the PDF template.</p>
                <div class="idc-foot">INDIA HOSTELS PVT LTD</div>
              </div>
            </div>
            <div class="idc-set">
              <label class="fld"><span>Blood group</span><select id="idc-bgsel"><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option><option>O+</option><option>O-</option></select></label>
              <p class="fine">Prints on your ID card.</p>
              <div class="fld"><span>Photo</span><label class="btn-ghost sm idc-upl" for="mp-photo">Upload photo</label></div>
              <p class="fine">JPG or PNG, max 5 MB. Appears on the card.</p>
              <div class="idc-warn" id="idc-warn"><svg class="i"><use href="#info"/></svg>No photo on record - your card prints with your initials until you add one.</div>
              <button class="btn-solid md" id="idc-pdf"><svg class="i"><use href="#down"/></svg>Download PDF</button>
            </div>
          </div>
        </section>

        <div class="mp-stack">
          <section class="card panel">
            <div class="mod-h"><h3>My IT access</h3></div>
            <div class="mp-none"><svg class="i"><use href="#key"/></svg><span>No active IT access on record.</span></div>
            <p class="fine">Need access to a new system? Contact IT.</p>
          </section>

          <section class="card panel" aria-labelledby="pw-h">
            <div class="mod-h"><div><h3 id="pw-h">Change employee-code password</h3>
              <p>This is the password you use on the <b>Sign in with Employee Code</b> screen. Changing it here updates it for everyone who signs in with your IHPL code. Your work-email Google sign-in (if you have one) is not affected.</p></div></div>
            <form class="pw-form" id="pw-form" novalidate>
              <label class="fld"><span>Current password</span><input type="password" id="pw-cur" autocomplete="current-password"></label>
              <label class="fld"><span>New password</span><input type="password" id="pw-new" autocomplete="new-password"></label>
              <ul class="pw-rules" id="pw-rules"></ul>
              <label class="fld"><span>Confirm new password</span><input type="password" id="pw-conf" autocomplete="new-password"></label>
              <p class="pw-match" id="pw-match" hidden></p>
              <button class="btn-solid md" type="submit" id="pw-go" disabled>Update password</button>
            </form>
          </section>
        </div>
      </div>
      <p class="fine">To update any of these details, please contact HR (shraddha@moustachescapes.com).</p>'''
rep(anchor, html)

js = r'''
/* ---------- My profile: ID card + password ---------- */
(function(){
  const toastMsg = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${m}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  $('#idc-bgsel').value = 'B+';
  $('#idc-bgsel').addEventListener('change', e => $('#idc-bg').textContent = e.target.value);
  document.querySelectorAll('[data-side]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-side]').forEach(x => x.setAttribute('aria-pressed', x === b));
    $('#idc-front').hidden = b.dataset.side !== 'front'; $('#idc-back').hidden = b.dataset.side !== 'back'; }));
  $('#mp-photo').addEventListener('change', e => { const f = e.target.files[0]; if(!f || f.size > 5*1024*1024) return;
    const r = new FileReader(); r.onload = () => { $('#idc-photo').innerHTML = `<img src="${r.result}" alt="Your photo">`; $('#idc-warn').hidden = true; }; r.readAsDataURL(f); });
  $('#idc-pdf').addEventListener('click', () => toastMsg('The ID card PDF downloads from the live app.'));
  const RULES = [
    ['At least 8 characters', v => v.length >= 8],
    ['One upper-case letter (A-Z)', v => /[A-Z]/.test(v)],
    ['One number (0-9)', v => /[0-9]/.test(v)],
    ['One special symbol (e.g. ! @ # $ % & *)', v => /[^A-Za-z0-9]/.test(v)],
    ['Not your employee code', v => v.length > 0 && !v.toUpperCase().includes('IHPL1496')],
    ['Not a password leaked online (e.g. Name@123)', v => v.length > 0 && !/^[A-Za-z]+@123$/.test(v) && !/^(password|welcome|admin|qwerty)/i.test(v)],
  ];
  function check(){
    const v = $('#pw-new').value, c = $('#pw-conf').value, cur = $('#pw-cur').value;
    const ok = RULES.map(([t,f]) => f(v));
    $('#pw-rules').innerHTML = RULES.map(([t],i) => `<li class="${ok[i]?'ok':''}"><svg class="i"><use href="#${ok[i]?'check':'x'}"/></svg>${esc(t)}</li>`).join('');
    const m = $('#pw-match'); m.hidden = !c; m.textContent = c === v ? 'Passwords match' : "The two new passwords don't match yet";
    m.className = 'pw-match ' + (c === v ? 'ok' : 'bad');
    $('#pw-go').disabled = !(cur && ok.every(Boolean) && c === v);
  }
  ['#pw-cur','#pw-new','#pw-conf'].forEach(id => $(id).addEventListener('input', check));
  $('#pw-form').addEventListener('submit', e => { e.preventDefault(); if($('#pw-go').disabled) return;
    e.target.reset(); check(); toastMsg('Password updated. Use it next time you sign in with your employee code.'); });
  check();
})();

'''
rep("/* ---------- Founder area tabs ---------- */", js + "/* ---------- Founder area tabs ---------- */")

css = '''
/* ID card + password */
.id-row{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:start}
.mp-stack{display:flex;flex-direction:column;gap:12px}
.idc-wrap{display:grid;grid-template-columns:auto minmax(0,1fr);gap:24px;align-items:start}
.idc-stage{display:flex;flex-direction:column;align-items:center;gap:12px}
.idcard{width:220px;aspect-ratio:54/85.6;max-width:100%;border-radius:12px;overflow:hidden;background:#fbf6ea;box-shadow:0 8px 24px rgba(15,23,42,.18);display:flex;flex-direction:column;color:#0f2147}
.idcard[hidden]{display:none}
.idc-top{position:relative;display:flex;justify-content:space-between;align-items:flex-start;padding:12px 12px 34px;background:#132a57;color:#fff;clip-path:ellipse(120% 100% at 50% 0)}
.idc-logo{width:34px;height:18px}
.idc-top div{text-align:right;line-height:1.2}
.idc-top b{display:block;font-size:10px;font-weight:700;letter-spacing:.04em}
.idc-top span{font-size:8.5px;font-weight:600;letter-spacing:.08em;color:#c9d6f0}
.idc-photo{width:62px;height:62px;margin:-30px auto 0;border-radius:50%;border:3px solid #b8955a;background:#fff;display:grid;place-items:center;align-content:center;overflow:hidden;position:relative;z-index:1}
.idc-photo b{font-size:18px;font-weight:700;color:#132a57;line-height:1}
.idc-photo small{font-size:6px;font-weight:600;color:#7a6a4a;letter-spacing:.04em}
.idc-photo img{width:100%;height:100%;object-fit:cover}
.idc-name{text-align:center;margin-top:6px}
.idc-name b{display:block;font-size:12px;font-weight:700}
.idc-name span{font-size:10px;font-weight:600;color:#475569}
.idc-dl{margin:10px 12px 0;flex:1}
.idc-dl div{display:flex;justify-content:space-between;gap:8px;padding:2.5px 0;font-size:8.5px}
.idc-dl dt{font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#7a6a4a}
.idc-dl dd{margin:0;font-weight:700;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.idc-foot{background:#132a57;color:#fff;text-align:center;font-size:8.5px;font-weight:700;letter-spacing:.1em;padding:6px}
.idc-back-t{flex:1;display:grid;place-items:center;margin:0;padding:16px;text-align:center;font-size:10px;color:#475569}
.idc-set{display:flex;flex-direction:column;gap:6px}
.idc-set .fine{margin:-2px 0 6px}
.idc-upl{align-self:flex-start;cursor:pointer;display:inline-flex;align-items:center}
.idc-warn{display:flex;gap:8px;align-items:flex-start;padding:10px 12px;border-radius:10px;background:var(--watch-bg);color:var(--watch-fg);font-size:12px;font-weight:500;line-height:1.45;margin-bottom:8px}
.idc-warn[hidden]{display:none}
.idc-warn svg{width:15px;height:15px;flex:none;margin-top:1px}
.idc-set .btn-solid{align-self:flex-start}
.pw-form{display:flex;flex-direction:column;gap:10px}
.pw-form input{height:40px;padding:0 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);font:500 13px var(--font);color:var(--ink)}
.pw-form input:focus{outline:2px solid var(--icon-blue);outline-offset:1px}
.pw-rules{list-style:none;margin:0;padding:10px 12px;border-radius:10px;background:var(--surface-2);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 12px}
.pw-rules li{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--act-fg)}
.pw-rules li.ok{color:var(--good-fg)}
.pw-rules svg{width:13px;height:13px;stroke-width:2.4;flex:none}
.pw-match{margin:0;font-size:12px;font-weight:500}
.pw-match.ok{color:var(--good-fg)}.pw-match.bad{color:var(--act-fg)}
.pw-match[hidden]{display:none}
.pw-form .btn-solid{align-self:flex-start}
.btn-solid:disabled{opacity:.45;cursor:not-allowed}
@media (max-width:1360px){.id-row{grid-template-columns:minmax(0,1fr)}}
@media (max-width:720px){.idc-wrap,.pw-rules{grid-template-columns:minmax(0,1fr)}}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
