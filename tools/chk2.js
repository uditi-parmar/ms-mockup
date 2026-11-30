const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:1000}});
  await p.goto('file:///tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html#founder');
  const r = await p.evaluate(()=>{const s=document.querySelector('#chart'); const t=s.querySelector('text'); const rc=s.querySelector('rect');
    return {svg:s.getBoundingClientRect().toJSON(), vb:s.getAttribute('viewBox'), t:t&&t.getBoundingClientRect().toJSON(), tfill:t&&getComputedStyle(t).fill, rc:rc&&rc.getBoundingClientRect().toJSON(), rcs:rc&&[getComputedStyle(rc).height,getComputedStyle(rc).display, getComputedStyle(rc).fill], disp:getComputedStyle(s).display, ns:s.namespaceURI, first:s.innerHTML.slice(0,200)}});
  console.log(JSON.stringify(r,null,1)); await b.close();
})();
