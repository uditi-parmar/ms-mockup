// Remove the 2.1 / 3.1 / 4.1 numbers from the Uniforms page-strip tabs.
// Usage: node tools/fix85.js mms-home.html
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* fix85')) { console.error('already applied'); process.exit(1); }
const re = /(<a [^>]*>)<span class="num">\d+\.\d+<\/span> /g;
const n = (s.match(re) || []).length; if (n !== 79) throw new Error('expected 79, got ' + n);
s = s.replace(re, '$1');
const css = '.hr-subrow .num{color:var(--muted);font-weight:var(--fw-medium)}';
if (s.split(css).length !== 2) throw new Error('css');
s = s.replace(css, '/* fix85: page-strip tabs carry no numbers */');
fs.writeFileSync(file, s); console.log('ok', n);
