local $/; my $f = shift; open my $h, '<:raw', $f or die; my $s = <$h>; close $h;
my $D = q~  const CD = {
    'Offer Letter':['Letter date, Mr. / Miss, Candidate full name, First name (for "Dear ..."), Designation, Department / Division, Property / Location, Reporting manager, CTC per month (INR), Or write the wording yourself, Paid leaves per annum (working days)','Meals, Accommodation, Salary date, Security deposit instalments, Notice period'],
    'Jawai Offer Letter':['Letter date, Ref. no., Mr. / Miss, Candidate full name, First name (for "Dear ..."), Designation, Department / Division, Reporting manager, CTC per month (INR), Or write the wording yourself','Meals, Accommodation, Paid leaves per annum, Salary date, Security deposit instalments, Notice period'],
    'Jawai Internship Letter':['Letter date, Intern full name, Permanent address, Pin code, First name (for "Dear ..."), Position, Department, Reporting manager, Internship begins on, Duration, Performance evaluated after, Stipend per month (INR), Stipend date, Or write the wording yourself','Meals, Accommodation'],
    'Koksar Offer Letter':['Letter date, Mr. / Miss, Candidate full name, First name (for "Dear ..."), Designation, Department / Division, Property / Location, Reporting manager, CTC per month (INR), Or write the wording yourself, Paid leaves per annum (working days), Salary date','Meals, Accommodation, Security deposit, Notice period'],
    'Internship Letter':['Letter date, Intern full name, Permanent address, Pin code, First name (for "Dear ..."), Position, Department, Location, Reporting manager, Internship begins on, Duration, Performance evaluated after, Stipend per month (INR), Stipend date, Or write the wording yourself','Meals, Accommodation'],
    'Job Trainee Letter':['Letter date, Trainee full name, Permanent address, Pin code, First name (for "Dear ..."), Position / Designation, Property location, Start date, Duration, Reporting to, Stipend per month (INR)','Week off, Accommodation & food, Pay date'],
    'Experience Letter':['Letter date, Mr. / Miss, Employee full name, Gender, Father\'s name, Designation, Department, Property location, Date of joining, Date of relieving',''],
    'Appraisal Letter':['Employee name, Current designation, First name (for "Dear ..."), Revised CTC (INR), With effect from, Next appraisal in, Manager\'s name, Manager\'s designation','Signed by'],
    'Jawai Appraisal Letter':['Letter date, Ref. no., Employee name, Current designation, First name (for "Dear ..."), Revised CTC (INR), With effect from, Next appraisal in',''],
    'MVR Appraisal Letter':['Employee name, Current designation, First name (for "Dear ..."), Revised CTC (INR), With effect from, Next appraisal in, Manager\'s name, Manager\'s designation','Signed by'],
    'Promotion Letter':['Employee name, Previous designation, First name (for "Dear ..."), New designation, With effect from, Enhanced monthly CTC (INR), Next appraisal in, Manager\'s name, Manager\'s designation','Signed by'],
    'Jawai Promotion Letter':['Letter date, Ref. no., Employee name, Previous designation, First name (for "Dear ..."), New designation, With effect from, Enhanced monthly CTC (INR), Next appraisal in',''],
    'MVR Promotion Letter':['Employee name, Previous designation, First name (for "Dear ..."), New designation, With effect from, Enhanced monthly CTC (INR), Next appraisal in, Manager\'s name, Manager\'s designation','Signed by']};
~;
my $a = "  // state per tab\n"; my $i = index($s, $a); die "anchor" if $i < 0; substr($s, $i, 0) = $D;
my $old = q~${CAT.map(c => { const k = c[1], fs = F[k === 'offer' && c[2] === 2 ? 'intern' : k].flatMap(g => g[1]);~;
my $new = q~${CAT.map(c => { const k = c[1], cd = CD[c[0]];~; $i = index($s, $old); die "cat" if $i < 0; substr($s, $i, length $old) = $new;
$old = q~<p><b>${c[5]} personal details:</b> ${esc(fs.filter(f => !Array.isArray(f[2])).map(f => f[1]).join(', '))}</p>${c[6] ? `<p><b>${c[6]} choice${c[6] > 1 ? 's' : ''}:</b> ${esc(fs.filter(f => Array.isArray(f[2])).map(f => f[1]).join(', '))}</p>` : ''}~;
$new = q~<p><b>${c[5]} personal details:</b> ${esc(cd[0])}</p>${c[6] ? `<p><b>${c[6]} choice${c[6] > 1 ? 's' : ''}:</b> ${esc(cd[1])}</p>` : ''}~;
$i = index($s, $old); die "cat2" if $i < 0; substr($s, $i, length $old) = $new;
$old = q~${esc(t.tpl ? tname.replace(/\bletter\b/, 'Letter') : t.doc)}~; $new = q~${esc(tname)}~;
$i = index($s, $old); die "h4" if $i < 0; substr($s, $i, length $old) = $new;
open $h, '>:raw', $f or die; print $h $s; close $h; print "ok $f\n";
