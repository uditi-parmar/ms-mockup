// fix166 (user request 10 Dec 2026): Travel > New: the department is filled in from the person's profile (My Portal >
// Profile), so the dropdown is now a read-only field.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="tvn-dept" type="text"')) { console.log('fix166 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix166: ' + m); process.exit(2); } };
const re = /<label class="fld"><span>Department <em class="trv-rq">Required<\/em><\/span><select id="tvn-dept">.*?<\/select><\/label>/;
must(re.test(h), 'select'); h = h.replace(re, '<label class="fld"><span>Department</span><input id="tvn-dept" type="text" value="" readonly><small>From your profile</small></label>');
const a = "  const f = $('#tvn-f'), mode = $('#tvn-mode'), MAXROWS = 10;\n"; must(h.split(a).length === 2, 'js');
h = h.replace(a, () => a + `  { const d = [...document.querySelectorAll('#view-mp-profile dt')].find(x => x.textContent.trim() === 'Department'); $('#tvn-dept').defaultValue = d ? d.nextElementSibling.textContent.trim() : ''; }   /* kept when the form is cleared */\n`);
fs.writeFileSync(F, h); console.log('fix166 ok', F);
