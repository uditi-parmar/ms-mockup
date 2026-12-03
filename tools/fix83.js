// Uniforms overview, Missing orders: the tick-box column heading names itself with aria-label instead of hidden text.
// Usage: node tools/fix83.js mms-home.html
const fs = require('fs'); const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('<th aria-label="Pick"></th>')) { console.error('already applied'); process.exit(1); }
const a = '<th><span class="vh">Pick</span></th>'; if (s.split(a).length !== 2) throw new Error('pick th');
s = s.replace(a, '<th aria-label="Pick"></th>'); fs.writeFileSync(file, s); console.log('ok');
