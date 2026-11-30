const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mt-hlp-read'); await p.waitForTimeout(400);
  const w = await p.evaluate(()=>{const t=document.querySelector('#view-mt-hlp-read .tbl-wrap'); t.scrollTop=200; return [t.scrollHeight,t.clientHeight,document.querySelectorAll('#hlp-body tr').length, document.documentElement.scrollHeight]});
  await (await p.$('#view-mt-hlp-read .hlp-util')).screenshot({path:dir+'hlp-tbl.png'});
  console.log(w); await b.close();
})();
