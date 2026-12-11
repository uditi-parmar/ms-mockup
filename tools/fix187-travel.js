// fix187 (user request 11 Dec 2026): the approver and booking desk names the user gave.
const fs = require('fs'), F = 'mms-travel.html';
let h = fs.readFileSync(F, 'utf8');
const rep = (a, b) => { if (h.split(a).length !== 2) { console.error('fix187: ' + a); process.exit(2); } h = h.replace(a, () => b); };
rep("mgr:'Rohan Mehta', head:'Priya Nair', desk:'Arjun Singh'}", "mgr:'Devanshu Ojha', head:'Abhishek Khandelwal', desk:'Preeti'}");
rep('/* Sample names until the login is connected: read these from the employee\'s account instead. */', '/* Until the login is connected: then read these from the employee\'s account instead. */');
fs.writeFileSync(F, h); console.log('fix187 ok');
