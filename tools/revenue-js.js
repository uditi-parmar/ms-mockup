/* ---------- Revenue pages (read from the live app, 30 Nov 2026; people shown as Employee N, emails hidden, nothing is saved) ---------- */
(() => {
  const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const IN = v => Math.round(v).toLocaleString('en-IN');
  const rs = v => v == null ? '-' : (v < 0 ? '-' : '') + '₹' + IN(Math.abs(v));
  const sg = v => v == null ? '-' : (v > 0 ? '+' : v < 0 ? '-' : '') + '₹' + IN(Math.abs(v));
  const cls = v => typeof v === 'number' ? (v < 0 ? ' neg' : '') : (/^-/.test(v) ? ' neg' : '');
  const td = (v, c = '') => `<td class="${c}">${v}</td>`;
  const tn = (v, c = '') => `<td class="r num${c}">${v}</td>`;
  const lines = s => s.trim().split('\n').map(l => l.split('|'));
  const num = x => x === '' || x === '-' ? null : +x;
  const fill = (id, html) => { const e = $('#' + id); if(e) e.innerHTML = html; };
  const segs = (id, fn) => { const g = $('#' + id); if(!g) return; g.addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
    g.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); fn && fn(b.dataset.s ?? b.textContent); }); };
  const CHIP = {Ahead:'good', Close:'watch', Behind:'act', 'No budget':'na'};

  /* generic: pickers and live-only buttons */
  document.querySelectorAll('[data-rvm-per]').forEach(s => s.addEventListener('change', () => say('Only the period shown first was captured from the live app, so the figures stay the same.')));
  document.querySelectorAll('[data-rvm-x]').forEach(b => b.addEventListener('click', () => say(b.dataset.rvmX + ' was not run on the live app (it changes or exports live data), so nothing happens here.')));

  /* ---------- Overview ---------- */
  const PROPS = lines(`Udaipur Verandah|4446332|4511544|99|-65212|Close
Varanasi Luxuria|4114476|3959520|104|154956|Ahead
Goa Luxuria|3939352|3903179|101|36174|Ahead
Kings Abode Ranakpur|3885125|7217991|54|-3332866|Behind
Jawai Luxuria|3613197|2594865|139|1018332|Ahead
Nainital Select|3380949|4117638|82|-736689|Behind
Udaipur Select Haridasji|2944685|3422370|86|-477685|Close
Udaipur Luxuria|2628563|2433370|108|195193|Ahead
Udaipur Hostel|2369404|2223679|107|145726|Ahead
Mussoorie Select|2351271|3277050|72|-925779|Behind
Jaipur Hostel|2218152|2354136|94|-135984|Close
Rishikesh Riverside|1998830|2039643|98|-40813|Close
Sisodia Bagh|1947036|4751568|41|-2804532|Behind
Mcleodganj Select|1825004|2066649|88|-241645|Close
Gokarna Luxuria|1741811|4472538|39|-2730727|Behind
Delhi Hostel|1612739|1923414|84|-310675|Behind
Jaisalmer Hostel|1365452|1128510|121|236942|Ahead
Rishikesh Select|1337004|2659335|50|-1322332|Behind
Rishikesh Select Mohanchatti|1330794|3643017|37|-2312223|Behind
Mukteshwar Select|1324664|1313766|101|10898|Ahead
Shoja Hostel|1318184|1218321|108|99863|Ahead
Manali Select|1308449|3374265|39|-2065816|Behind
Bhimtal Select|1302478|2179817|60|-877338|Behind
Koksar Luxuria|1300036|1022580|127|277456|Ahead
Pushkar Hostel|1273444|1110668|115|162776|Ahead
Naukuchiatal Select|989719|1034784|96|-45065|Close
Daman Hostel|900525|585728|154|314796|Ahead
Ranthambore|817894|1763832|46|-945938|Behind
Jodhpur Hostel|770250|734828|105|35423|Ahead
Moustache Camps Jaisalmer|656430|695880|94|-39450|Close
Manali Hostel|575723|935400|62|-359677|Behind
Moustache Hostel Palolem|574717|644202|89|-69485|Close
Gangtok Hostel|551454|957510|58|-406056|Behind
Bir Hostel|448003|719370|62|-271367|Behind
Srinagar Hostel|230008|503775|46|-273767|Behind
Pahalgam Hostel|205766|665460|31|-459694|Behind
Srinagar Houseboat Select|192960|442440|44|-249480|Behind
Khajuraho Hostel|181321|240840|75|-59519|Behind
Lonavala Hostel|162948|904079|18|-741131|Behind
Unnamed property|741||||No budget
Rishikesh Luxuria|0||||No budget
Varanasi Hostel|0||||No budget
Moustache Luxuria Jim Corbett|0||||No budget
Nainital Hostel|0||||No budget
Moustache Hostel Tapovan, Rishikesh|0||||No budget`);
  fill('rvo-body', PROPS.map(([n,r,b,a,g,s]) => `<tr data-n="${esc(n.toLowerCase())}" data-s="${s}">${td(esc(n))}${tn(rs(+r))}${tn(b ? rs(+b) : '-')}${tn(a ? a + '%' : '-')}${tn(g ? sg(+g) : '-', g ? cls(+g) : '')}${td(`<span class="chip ${CHIP[s]}">${s}</span>`)}</tr>`).join(''));
  let oSt = '';
  const oFilt = () => { const q = $('#rvo-q').value.trim().toLowerCase(); let n = 0;
    $('#rvo-body').querySelectorAll('tr').forEach(r => { const on = (!q || r.dataset.n.includes(q)) && (!oSt || r.dataset.s === oSt); r.hidden = !on; n += on; });
    $('#rvo-n').textContent = n + (n === 1 ? ' property' : ' properties'); $('#rvo-w').hidden = !n; $('#rvo-none').hidden = !!n; };
  $('#rvo-f').addEventListener('submit', e => e.preventDefault());
  $('#rvo-q').addEventListener('input', oFilt);
  segs('rvo-seg', s => { oSt = s; oFilt(); });

  /* hover tooltip for HTML bar rows */
  const hbTip = (wrapSel, html) => { const box = $(wrapSel), tip = box.parentElement.querySelector('.tip');
    box.addEventListener('mousemove', e => { const r = e.target.closest('.row'); if(!r){ tip.hidden = true; return; }
      tip.innerHTML = html(+r.dataset.i); tip.hidden = false;
      const pb = box.parentElement.getBoundingClientRect(), rb = r.getBoundingClientRect();
      let x = e.clientX - pb.left + 14; if(x + tip.offsetWidth > pb.width) x = e.clientX - pb.left - tip.offsetWidth - 14;
      tip.style.left = x + 'px'; tip.style.top = (rb.bottom - pb.top + 4) + 'px'; });
    box.addEventListener('mouseleave', () => tip.hidden = true); };
  const top = PROPS.slice(0, 10), mx = Math.max(...top.map(p => Math.max(+p[1], +p[2])));
  fill('rvo-bars', top.map((p,i) => `<div class="row" data-i="${i}"><b>${esc(p[0])}</b><span class="bars"><i style="width:${(+p[1]/mx*100).toFixed(1)}%"></i><i class="bg" style="width:${(+p[2]/mx*100).toFixed(1)}%"></i></span><em>₹${(+p[1]/1e5).toFixed(2)} L · ${p[3]}%</em></div>`).join(''));
  hbTip('#rvo-bars', i => { const p = top[i]; return `<b>${esc(p[0])}</b><span class="tr">Revenue : ${rs(+p[1])}</span><span>Budget : ${rs(+p[2])}</span><span class="nd">${p[3]}% achieved · ${p[5]}</span>`; });

  /* ---------- Portfolio ---------- */
  const PF = lines(`Udaipur Verandah|r|4446332|2923501
Kings Abode Ranakpur|r|3885125|1236696
Goa Luxuria|r|3939352|341802
Varanasi Luxuria|h|4114476|
Jawai Luxuria|r|3613197|371993
Nainital Select|r|3380949|267712
Jaipur Hostel|r|2218152|1187836
Udaipur Select Haridasji|r|2944685|187023
Udaipur Luxuria|r|2628563|297156
Mussoorie Select|r|2351271|303572
Udaipur Hostel|h|2369404|
Rishikesh Riverside|r|1998830|307764
Sisodia Bagh|r|1947036|242297
Mcleodganj Select|r|1825004|255702
Gokarna Luxuria|r|1741811|130985
Delhi Hostel|h|1612739|
Rishikesh Select Mohanchatti|r|1330794|245166
Koksar Luxuria|r|1300036|268944
Rishikesh Select|r|1337004|84984
Jaisalmer Hostel|h|1365452|
Mukteshwar Select|h|1324664|
Shoja Hostel|h|1318184|
Manali Select|h|1308449|
Bhimtal Select|h|1302478|
Pushkar Hostel|h|1273444|
Naukuchiatal Select|h|989719|
Daman Hostel|h|900525|
Ranthambore|r|817894|75880
Jodhpur Hostel|h|770250|
Moustache Camps Jaisalmer|h|656430|
Manali Hostel|h|575723|
Moustache Hostel Palolem|h|574717|
Gangtok Hostel|h|551454|
Bir Hostel|h|448003|
Srinagar Hostel|h|230008|
Pahalgam Hostel|h|205766|
Srinagar Houseboat Select|h|192960|
Khajuraho Hostel|h|181321|
Lonavala Hostel|h|162948|
Unnamed property|h|741|
Rishikesh Luxuria|r||
Varanasi Hostel|h||
Moustache Luxuria Jim Corbett|r||
Nainital Hostel|h||
Moustache Hostel Tapovan, Rishikesh|h||`).map(([n,t,h,r]) => ({n, t, h: num(h), r: num(r), c: h === '' ? null : (+h) + (+r || 0)}));
  let pfK = 3, pfUp = false;
  const pfDraw = () => { const key = ['n','h','r','c'][pfK];
    const rows = [...PF].sort((a,b) => { if(pfK === 0) return pfUp ? a.n.localeCompare(b.n) : b.n.localeCompare(a.n);
      const x = a[key] ?? -1, y = b[key] ?? -1; return pfUp ? x - y : y - x; });
    fill('rvp-body', rows.map(p => `<tr><td><span class="nm-w"><b>${esc(p.n)}</b><small>${p.t === 'r' ? 'hotel + restaurant' : 'hotel only'}</small></span></td>${tn(p.h == null ? '-' : rs(p.h))}${tn(p.r == null ? '-' : rs(p.r))}${tn('-')}${tn(p.c == null ? '-' : rs(p.c))}</tr>`).join('')); };
  pfDraw();
  $('#rvp-tbl thead').addEventListener('click', e => { const th = e.target.closest('.rvm-sort'); if(!th) return; const k = +th.dataset.k;
    pfUp = k === pfK ? !pfUp : k === 0; pfK = k;
    $('#rvp-tbl thead').querySelectorAll('.rvm-sort').forEach(x => x.classList.toggle('on', x === th)); th.classList.toggle('up', pfUp); pfDraw(); });

  /* ---------- Moustache GMV (Nov 2026 and FY total) ---------- */
  const GMV = lines(`Luxuria Jim Corbett|Luxuria|0|360000|0|0%|0|17029890|148571|1%
Rishikesh Luxuria|Luxuria|4152989|0|0|-|53769235|20268142|19694019|97%
Bhimtal Select|Select|1399765|2179817|1314378|60%|16482520|23369755|12880843|55%
Mukteshwar Select|Select|1226870|1313766|1330364|101%|10038724|16589643|11345957|68%
Mussoorie Select|Select|2157591|3858132|2708310|70%|31655289|50789639|27810158|55%
Nainital Select|Select|0|4890778|3655441|75%|4349997|46672641|27609149|59%
Naukuchiatal Select|Select|1063410|1034784|994219|96%|8985360|12396347|11134960|90%
Rishikesh Riverside|Select|2395715|2656729|2330672|88%|23267191|30957152|21164590|68%
Rishikesh Select|Select|934664|3028108|1529583|51%|7901627|33916113|12739221|38%
Rishikesh Select Mohanchatti|Select|0|4513238|1595988|35%|0|36716485|8690811|24%
Hostel Tapovan, Rishikesh|Hostel|0|287517|0|0%|0|13592464|0|0%
Nainital Hostel|Hostel|0|0|0|-|580796|1916103|2735927|143%
Total Uttarakhand||13331004|24122868|15458955|64%|157030737|304214373|155954205|51%
Koksar Luxuria|Luxuria|1254789|1468483|1579428|108%|10353631|15546183|13314528|86%
Manali Select|Select|0|3374265|1544131|46%|5112883|41880680|21292681|51%
Mcleodganj Select|Select|0|2500315|2081829|83%|3811037|28434634|19506190|69%
Bir Hostel|Hostel|132969|719370|448003|62%|960529|7518913|4844745|64%
Manali Hostel|Hostel|692512|935400|590362|63%|11009394|13898996|8266903|59%
Shoja Hostel|Hostel|1166361|1218321|1318984|108%|12330386|13427985|11251107|84%
Total Himachal Pradesh||3246630|10216154|7562738|74%|43577860|120707390|78476154|65%
Jawai Luxuria|Luxuria|1722651|2594865|4471663|172%|13548323|22615054|25447885|113%
Kings Abode Ranakpur|Luxuria|0|8649171|5300819|61%|0|54891190|15152245|28%
Ranthambore|Luxuria|1308106|2192215|914927|42%|10889838|18873131|6692232|35%
Sisodia Bagh|Luxuria|0|5015084|2189333|44%|0|28009135|8130989|29%
Udaipur Luxuria|Luxuria|2696925|3291024|2962655|90%|26707398|31271954|19322539|62%
Udaipur Verandah|Luxuria|4231220|9102040|7383295|81%|49598713|83735446|41284069|49%
Camps Jaisalmer|Select|0|695880|656430|94%|0|9865896|818417|8%
Udaipur Select Haridasji|Select|2436661|5600465|3156412|56%|19975560|54456842|17730393|33%
Jaipur Hostel|Hostel|3144690|5744505|3446791|60%|29163391|67298989|23487573|35%
Jaisalmer Hostel|Hostel|833503|1128510|1365452|121%|7314678|8617850|4095694|48%
Jodhpur Hostel|Hostel|612320|734828|772178|105%|6030566|6322588|3858893|61%
Pushkar Hostel|Hostel|1100622|1110668|1278593|115%|9851578|10388774|6238701|60%
Udaipur Hostel|Hostel|2013428|2223679|2405205|108%|18790790|20014096|12002395|60%
Total Rajasthan||20100127|48082933|36303752|76%|191870836|416360945|184262026|44%
Goa Luxuria|Luxuria|4566100|5083890|4311625|85%|44018458|54138658|34897507|64%
Hostel Palolem|Hostel|0|644202|574717|89%|0|3325767|1244246|37%
Total Goa||4566100|5728092|4886343|85%|44018458|57464425|36141753|63%
Khajuraho Hostel|Hostel|81762|240840|181321|75%|737259|2301885|603133|26%
Total Madhya Pradesh||81762|240840|181321|75%|737259|2301885|603133|26%
Varanasi Luxuria|Luxuria|0|3959520|4117878|104%|3994815|37262960|25295721|68%
Varanasi Hostel|Hostel|2233812|0|17167|-|17282008|7311544|1407597|19%
Total Uttar Pradesh||2233812|3959520|4135045|104%|21276823|44574504|26703318|60%
Srinagar Houseboat Select|Select|205570|442440|192960|44%|1411213|6294845|2789114|44%
Pahalgam Hostel|Hostel|32395|665460|205766|31%|444259|7282288|2298233|32%
Srinagar Hostel|Hostel|84916|503775|230008|46%|2344183|7876975|3346294|42%
Total Jammu & Kashmir||322881|1611675|628734|39%|4199654|21454107|8433640|39%
Delhi Hostel|Hostel|2231754|1923414|1810478|94%|22736551|20990162|15549991|74%
Total Delhi||2231754|1923414|1810478|94%|22736551|20990162|15549991|74%
Daman Hostel|Hostel|361972|585728|900525|154%|4881145|5887840|5918610|101%
Total Gujarat||361972|585728|900525|154%|4881145|5887840|5918610|101%
Gangtok Hostel|Hostel|6000|957510|551454|58%|1791378|8494071|5205055|61%
Total Sikkim||6000|957510|551454|58%|1791378|8494071|5205055|61%
Lonavala Hostel|Hostel|0|904079|163474|18%|0|7179365|1522537|21%
Total Maharashtra||0|904079|163474|18%|0|7179365|1522537|21%
Gokarna Luxuria|Luxuria|0|5344440|1887871|35%|0|30128362|5079859|17%
Total Karnataka||0|5344440|1887871|35%|0|30128362|5079859|17%
Budget Total||46482044|103677252|74470690|72%|492120701|1039757430|523850281|50%
Own Revenue|Own|28024662|72117650|45455552|63%|305107734|701180868|309140113|44%
Franchise Revenue|Franchise|18457382|31559602|29015138|92%|187012968|338576562|214710168|63%
IHPL Revenue||29870400|75273610|48357065|64%|323809030|735038524|330611130|45%`);
  const gPct = p => { const v = parseInt(p); return isNaN(v) ? '-' : `<span class="${v >= 100 ? 'pos' : v < 60 ? 'neg' : ''}">${p}</span>`; };
  fill('rvg-body', GMV.map((c,i) => { const tot = /^Total /.test(c[0]) || i >= GMV.length - 4;
    return `<tr class="${tot ? 'sub' : ''}" data-t="${tot ? 1 : 0}">${td(esc(c[0]))}${td(esc(c[1]) || '')}${tn(IN(+c[2]),' rvm-bl')}${tn(IN(+c[3]))}${tn(IN(+c[4]))}${tn(gPct(c[5]))}${tn(IN(+c[6]),' rvm-bl')}${tn(IN(+c[7]))}${tn(IN(+c[8]))}${tn(gPct(c[9]))}</tr>`; }).join(''));
  segs('rvg-seg', s => $('#rvg-body').querySelectorAll('tr').forEach(r => r.hidden = s === 'tot' && r.dataset.t !== '1'));

  /* ---------- room-type and channel tables ---------- */
  const pc = v => v == null ? '-' : v;
  const rtRow = (c, extra = 0) => { const tot = c[0] === 'Property Total'; const nos = c[1].replace(/ \+(\d+) blocked/, ' <span class="rvm-x">+$1 blocked</span>');
    const v = c.slice(2).map(x => x === '-' ? null : x);
    const m = (x, k) => x == null ? '-' : (/%$/.test(x) ? x : k === 'r' ? rs(+x) : k === 's' ? sg(+x) : IN(+x));
    const kinds = extra === 1 ? ['n','r','r','p','n','r','r','n','s','s','p','p','r','p','r','p'] : extra === 2 ? ['n','r','r','p','n','r','r','n','n','r','s','s','p','p','r','p','r','p'] : ['n','r','r','p','n','r','r','n','s','s','p','p'];
    const bl = extra === 2 ? [0,4,8,10,14] : extra === 1 ? [0,4,8,12] : [0,4,8];
    return `<tr class="${tot ? 'tot' : ''}">${td(esc(c[0]))}${tn(nos)}${kinds.map((k,i) => tn(m(v[i], k), (bl.includes(i) ? ' rvm-bl' : '') + (k === 's' && v[i] ? cls(v[i]) : ''))).join('')}</tr>`; };
  const MTD = lines(`16 Bed Mixed Dorm|16|302|249492|826|63%|360|269640|749|480|-43442|23294|84%|93%
18 Bed Mixed Dorm|18|432|322841|747|80%|405|283095|699|540|18873|20873|107%|114%
4 Bed Female Dorm|4|85|72814|857|71%|90|71910|799|120|-3995|4899|94%|101%
5 Bed Mixed Dorm|5|113|120686|1068|75%|113|95513|849|150|425|24749|100%|126%
6 Bed Mixed Dorm|6|141|137450|975|78%|135|107865|799|180|4794|24791|104%|127%
Budget Double Room|5|134|419884|3133|89%|119|329882|2784|150|43149|46853|113%|127%
Deluxe 4 Bed Female AC Dorm|4|104|72603|698|87%|96|57504|599|120|4792|10307|108%|126%
Deluxe 4 Bed Mixed AC Dorm|12|290|203547|702|81%|288|172512|599|360|1198|29837|101%|118%
Deluxe 6 Bed Mixed AC Dorm|24 +6 blocked|487|285630|587|68%|720|395280|549|720|-127917|18267|68%|72%
Deluxe 6 Bed Mixed Non AC Dorm|12|274|137605|502|76%|144|71856|499|360|64870|879|190%|192%
Deluxe Double Room|6|150|438693|2925|83%|144|431856|2999|180|17994|-11157|104%|102%
Deluxe King Room|0 +5 blocked|0|0|0|-|0|0|0|0|0|0|-|-
Deluxe Private Room with Open Shower|10|251|1041750|4150|84%|225|1012275|4499|300|116974|-87499|112%|103%
King Room|0 +5 blocked|0|0|0|-|0|0|0|0|0|0|-|-
Luxury Cottage with Bathtub and Valley View|4|23|283486|12325|19%|84|965916|11499|120|-701439|19009|27%|29%
Luxury Cottage with Pool, Private Garden and Valley View|4|24|221090|9212|20%|84|965916|11499|120|-689940|-54886|29%|23%
Premium 4 Bed Mixed AC Dorm|16|149|152047|1020|31%|384|364416|949|480|-223015|10646|39%|42%
Premium 6 Bed Mixed AC Dorm|6 +6 blocked|86|62249|724|48%|144|129456|899|180|-52142|-15065|60%|48%
Premium Room with Balcony and Valley View|4|36|291562|8099|30%|84|713916|8499|120|-407952|-14402|43%|41%
Presidential Suite|1|24|309732|12906|80%|23|337478|14999|30|22499|-50244|104%|92%
Presidential Suite with Bathtub and Valley View|2|13|206831|15910|22%|42|524958|12499|60|-362471|44344|31%|39%
Standard 12 Bed Mixed Non AC Dorm|11 +1 blocked|296|145711|492|90%|216|86184|399|330|31920|27607|137%|169%
Standard 8 Bed Mixed Non AC Dorm|8|204|108860|534|85%|192|86208|449|240|5388|17264|106%|126%
Superior 4 Bed Female AC Dorm|4|88|80191|911|73%|96|57504|599|120|-4792|27479|92%|139%
Superior 4 Bed Mixed AC Dorm|4|79|54410|689|66%|96|57504|599|120|-10183|7089|82%|95%
Superior Room with Balcony|4|46|339146|7373|38%|84|671916|7999|120|-303962|-28808|55%|50%
Superior Double Room|1|20|79993|4000|67%|24|95976|3999|30|-15996|13|83%|83%
Superior Double Room With Bathtub|1|17|73054|4297|57%|24|107976|4499|30|-31493|-3429|71%|68%
Superior King Room|0 +10 blocked|0|0|0|-|0|0|0|0|0|0|-|-
Superior King Room with Bathtub|0 +8 blocked|0|0|0|-|0|0|0|0|0|0|-|-
Superior Private Room|4|104|532811|5123|87%|90|494910|5499|120|76986|-39085|116%|108%
Superior Room|4|61|399696|6552|51%|84|629916|7499|120|-172477|-57743|73%|63%
Superior Quad Room with Private Garden|1|21|156269|7441|70%|23|173219|7699|30|-11540|-5410|91%|90%
Terrace Cottage with Private Terrace|5|110|506320|4603|73%|113|562388|4999|150|-12498|-43570|97%|90%
Terrace Cottage with Shared Terrace|4|101|392864|3890|84%|90|404910|4499|120|49489|-61535|112%|97%
Property Total|210 +41 blocked|4265|7899315|1852|68%|4814|10729853|2229|6300|-1222662|-1607875|89%|74%`);
  fill('rvm-rt', MTD.map(c => rtRow(c)).join(''));
  const MON = lines(`16 Bed Mixed Dorm|16|356|295495|830|72%|347|260053|749|496|6591|28851|103%|114%|293778|+0.6%|809|+2.6%
18 Bed Mixed Dorm|18|401|340374|849|72%|391|273029|699|558|7270|60075|103%|125%|303976|+12.0%|768|+10.6%
4 Bed Female Dorm|4|103|90628|880|83%|87|69353|799|124|12944|8331|119%|131%|82282|+10.1%|1016|-13.4%
5 Bed Mixed Dorm|5|128|129287|1010|83%|109|92117|849|155|16556|20615|118%|140%|129306|0.0%|1144|-11.7%
6 Bed Mixed Dorm|6|123|133853|1088|66%|130|104030|799|186|-5753|35576|94%|129%|127629|+4.9%|899|+21.1%
Budget Double Room|5|125|371574|2973|81%|115|308335|2688|155|27688|35550|109%|121%|307980|+20.6%|3500|-15.1%
Deluxe 4 Bed Female AC Dorm|4|101|49412|489|81%|93|55707|599|124|4792|-11087|109%|89%|62571|-21.0%|920|-46.8%
Deluxe 4 Bed Mixed AC Dorm|12|354|236330|668|95%|279|167121|599|372|44925|24284|127%|141%|230737|+2.4%|785|-14.9%
Deluxe 6 Bed Mixed AC Dorm|24 +6 blocked|629|368200|585|85%|698|382928|549|744|-37607|22879|90%|96%|252192|+46.0%|729|-19.7%
Deluxe 6 Bed Mixed Non AC Dorm|12|265|157286|594|71%|140|69611|499|372|62625|25051|190%|226%|84378|+86.4%|559|+6.2%
Deluxe Double Room|6|155|505434|3261|83%|140|418361|2999|186|46485|40589|111%|121%|512321|-1.3%|3438|-5.2%
Property Total|210 +41 blocked|4452|6932541|1557|68%|4365|7016301|1607|6510|139525|-223285|102%|99%|5454242|+27.1%|1627|-4.3%`);
  fill('rvmo-rt', MON.map(c => rtRow(c, 1)).join(''));
  const QRT = lines(`16 Bed Mixed Dorm|16|1124|713402|635|77%|1019|559541|549|1456|1019|559541|57535|96326|110%|127%|337998|+111.1%|541|+17.4%
18 Bed Mixed Dorm|18|1356|789968|583|83%|1147|572153|499|1638|1147|572153|104491|113324|118%|138%|441096|+79.1%|505|+15.4%
4 Bed Female Dorm|4|281|184088|655|77%|255|139885|549|364|255|139885|14384|29819|110%|132%|136742|+34.6%|577|+13.5%
5 Bed Mixed Dorm|5|406|280264|690|89%|319|206707|649|455|319|206707|56788|16770|127%|136%|216823|+29.3%|667|+3.5%
6 Bed Mixed Dorm|6|506|327259|647|93%|382|228938|599|546|382|228938|74156|24165|132%|143%|254980|+28.3%|667|-3.1%
Budget Double Room|5|347|717610|2068|76%|294|601756|2046|455|294|601756|108238|7615|118%|119%|686720|+4.5%|2120|-2.4%
Property Total|210 +41 blocked|11388|14572559|1280|60%|11239|12399325|1103|19110|11239|12399325|164744|2008490|101%|118%|10730400|+35.8%|1209|+5.9%`);
  fill('rvq-rt', QRT.map(c => rtRow(c, 2)).join(''));
  const mwRow = c => { const tot = /total/.test(c[0]); const v = c.slice(1).map(x => x === '-' ? null : x);
    const k = ['n','r','r','p','n','r','r','s','s','p','p','r','p'], bl = [0,4,7,11];
    return `<tr class="${tot ? 'tot' : ''}">${td(esc(c[0]))}${k.map((t,i) => tn(v[i] == null ? '-' : /%$/.test(v[i]) ? v[i] : t === 'r' ? rs(+v[i]) : t === 's' ? sg(+v[i]) : IN(+v[i]), (bl.includes(i) ? ' rvm-bl' : '') + (t === 's' && v[i] ? cls(v[i]) : ''))).join('')}</tr>`; };
  const MW = `April 2026|3354|4634380|1382|53%|3677|4041630|1099|-354923|947673|91%|115%|3467302|+33.7%
May 2026|3939|5037000|1279|61%|3822|4207696|1101|128476|700828|103%|120%|3393466|+48.4%
June 2026|4095|4901179|1197|65%|3740|4149999|1110|394534|356646|110%|118%|3869632|+26.7%`;
  fill('rvq-mw', lines(MW + `\nQ1 total|11388|14572559|1280|60%|11239|12399325|1103|164744|2008490|101%|118%|10730400|+35.8%`).map(mwRow).join(''));
  fill('rvy-mw', lines(MW + `
July 2026|4162|4654041|1118|64%|4064|4888214|1203|117761|-351934|102%|95%|3789232|+22.8%
August 2026|3753|5004905|1334|58%|3948|4732477|1199|-233568|505996|95%|106%|3845026|+30.2%
September 2026|4047|4821030|1191|64%|4046|4986543|1233|1858|-167371|100%|97%|4134214|+16.6%
October 2026|4452|6932541|1557|68%|4365|7016301|1607|139525|-223285|102%|99%|5454242|+27.1%
November 2026|4265|7899315|1852|68%|4814|10729853|2229|-1222662|-1607875|89%|74%|6073832|+30.1%
December 2026|-|-|-|-|6205|18902855|3047|-|-|-|-|7752771|-
January 2027|-|-|-|-|5702|15753079|2763|-|-|-|-|6341338|-
February 2027|-|-|-|-|5089|13395649|2632|-|-|-|-|5500359|-
March 2027|-|-|-|-|5558|14098055|2536|-|-|-|-|5262065|-
FY 2026-27 total|32067|43884392|1369|63%|55029|106902351|1943|-9168630|-18410467|87%|61%|58883479|+11.5%`).map(mwRow).join(''));
  const chRow = c => { const tot = /^(Total|Room-sales|Difference)/.test(c[0]); const nm = c[1] ? `${esc(c[0])} <span class="rvm-tag">${c[1]}</span>` : esc(c[0]);
    const f = (x, k) => x === '' || x === '-' || x == null ? '-' : /%$|Missing|partial/.test(x) ? x : k === 'r' ? rs(+x) : k === 's' ? sg(+x) : IN(+x);
    return `<tr class="${tot ? 'tot' : ''}">${td(nm)}${tn(f(c[2],'n'))}${tn(f(c[3]))}${tn(f(c[4],'r'))}${tn(f(c[5],'r'))}${tn(f(c[6]))}${tn(f(c[7],'r'))}${tn(f(c[8],'s'), c[8] && c[8] !== '-' ? cls(c[8]) : '')}${tn(f(c[9]))}</tr>`; };
  const chT = (id, s) => fill(id, lines(s).map(chRow).join(''));
  chT('rvm-chn', `OTA Channels|OTA|2617|64%|1867|4886144|63%|5685843|-799699|86%
Sales B2C|Direct|285|7%|3562|1015083|13%|1786022|-770939|57%
Website / Book on Google|Direct|539|13%|1669|899588|12%|1343695|-444107|67%
Walk-in / Extension|Direct|568|14%|1351|767332|10%|1271880|-504548|60%
B2B|Direct|31|1%|6433|199427|3%|642413|-442985|31%
Unassigned|Direct|32|1%|0|0|0%|Missing|-|-
Total||4072|100%|1908|7767574|100%|10729853|-2962279|72%
Room-sales actual (this period)||4265|-|1852|7899315|-|-|-|-
Difference (contribution - room sales)||-193|-|-|-131742|-|-|-|-`);
  chT('rvmo-chn', `OTA Channels|OTA|2620|59%|1634|4282214|62%|3807732|474481|112%
Walk-in / Extension|Direct|761|17%|1298|987531|14%|1031782|-44251|96%
Sales B2C|Direct|390|9%|2212|862522|12%|1068790|-206268|81%
Website / Book on Google|Direct|529|12%|1393|736903|11%|809421|-72518|91%
B2B|Direct|46|1%|1576|72476|1%|298576|-226100|24%
Unassigned|Direct|62|1%|0|0|0%|Missing|-|-
Total||4408|100%|1575|6941645|100%|7016301|-74656|99%
Room-sales actual (this period)||4452|-|1557|6932541|-|-|-|-
Difference (contribution - room sales)||-44|-|-|9104|-|-|-|-`);
  chT('rvq-chn', `OTA Channels|OTA|6797|59%|1314|8928978|61%|7038250|1890729|127%
Walk-in / Extension|Direct|2494|22%|928|2313944|16%|2274308|39636|102%
Sales B2C|Direct|1242|11%|1544|1917918|13%|1310080|607838|146%
Website / Book on Google|Direct|895|8%|1451|1298736|9%|1623329|-324593|80%
B2B|Direct|78|1%|1566|122115|1%|153359|-31243|80%
Unassigned|Direct|43|0%|0|0|0%|Missing|-|-
Total||11549|100%|1263|14581691|100%|12399325|2182366|118%
Room-sales actual (this period)||11388|-|1280|14572559|-|-|-|-
Difference (contribution - room sales)||161|-|-|9132|-|-|-|-`);
  chT('rvy-chn', `OTA Channels|OTA|18873|59%|1387|26183224|60%|57871622|-31688398|45%
Walk-in / Extension|Direct|6158|19%|1028|6331163|14%|16157445|-9826282|39%
Sales B2C|Direct|2981|9%|1920|5723056|13%|15082893|-9359838|38%
Website / Book on Google|Direct|3415|11%|1354|4624692|11%|13823887|-9199195|33%
B2B|Direct|269|1%|3456|929548|2%|3966504|-3036956|23%
Unassigned|Direct|278|1%|5|1398|0%|Missing|-|-
Total||31974|100%|1370|43793081|100%|106902351|-|-
Room-sales actual (this period)||32067|-|1369|43884392|-|-|-|-
Difference (contribution - room sales)||-93|-|-|-91311|-|-|-|-`);

  /* ---------- Channel Comparison ---------- */
  const CHN = ['Sales B2C','Website / Book on Google','B2B','Walk-in / Extension','OTA Channels','Unassigned'];
  const lk = x => /Cr$/.test(x) ? parseFloat(x)*1e7 : /L$/.test(x) ? parseFloat(x)*1e5 : +x;
  const ST = lines(`Rajasthan|13|27896266|32.49L|20.44L|24.24L|58.13L|1.44Cr|0
Uttarakhand|8|13679648|23.46L|8.05L|9.51L|25.89L|69.88L|0
Himachal Pradesh|6|6648142|8.31L|5.80L|5.23L|9.15L|37.99L|0
Goa|2|4417214|4.27L|5.51L|1.91L|2.98L|29.50L|0
Uttar Pradesh|1|3957949|2.01L|1.36L|1.95L|5.90L|28.35L|0
Karnataka|1|1730782|5.15L|1.53L|0|2.79L|7.84L|0
Delhi|1|1492782|15439|2.81L|12166|3.44L|8.40L|0
Gujarat|1|885302|9875|96456|18286|2.75L|4.85L|0
Jammu & Kashmir|3|617394|1.09L|66392|19591|2599|4.00L|19717
Sikkim|1|525931|4585|87838|2176|1.77L|2.54L|0
Madhya Pradesh|1|174861|0|24689|1223|17800|1.31L|0
Maharashtra|1|154555|0|14416|0|13654|1.20L|6945`);
  const showAmt = x => /[LC]r?$/.test(x) ? x : IN(+x);
  fill('rvc-body', ST.map(s => `<tr>${td(`${esc(s[0])} <span class="rvm-tag">${s[1]}</span>`)}${tn(rs(+s[2]))}${s.slice(3).map(x => tn(showAmt(x))).join('')}</tr>`).join(''));
  fill('rvc-leg', CHN.map((c,i) => `<span><i class="sw rvm-c${i+1}"></i>${c}</span>`).join(''));
  let chMode = 'rev';
  const chDraw = () => { const max = 1.44e7;
    $('#rvc-bars').classList.toggle('rvm-st', chMode === 'pct'); $('#rvc-bars').classList.toggle('rvm-gr', chMode !== 'pct');
    fill('rvc-bars', ST.map((s,i) => { const v = s.slice(3).map(lk), t = v.reduce((a,b) => a+b, 0) || 1;
      const bars = chMode === 'pct' ? v.map((x,k) => `<i class="rvm-c${k+1}" style="width:${(x/t*100).toFixed(2)}%"></i>`).join('') : v.map((x,k) => `<i class="rvm-c${k+1}" style="width:${Math.min(100, x/max*100).toFixed(2)}%"></i>`).join('');
      return `<div class="row" data-i="${i}"><b>${esc(s[0])}</b><span class="bars">${bars}</span><em>${chMode === 'pct' ? '100%' : rs(+s[2])}</em></div>`; }).join(''));
    fill('rvc-ax', (chMode === 'pct' ? ['0%','25%','50%','75%','100%'] : ['0','35.91L','71.83L','1.08Cr','1.44Cr']).map(x => `<span>${x}</span>`).join('')); };
  chDraw();
  segs('rvc-seg', s => { chMode = s; chDraw(); });
  hbTip('#rvc-bars', i => { const s = ST[i], v = s.slice(3).map(lk), t = v.reduce((a,b) => a+b, 0) || 1;
    return `<b>${esc(s[0])} · ${rs(+s[2])}</b>` + CHN.map((c,k) => `<span>${c} : ${showAmt(s[3+k])} · ${(v[k]/t*100).toFixed(0)}%</span>`).join(''); });

  /* ---------- Variance - Channel ---------- */
  fill('rvv-body', lines(`OTA Channels|6|OTA|1212|2621564|2621564|2163|2163|911|2107716|2314|696403|-182555|+33.0%|+24.4%
Website / Book on Google|1|Direct|199|494820|494820|2487|2487|169|390318|2310|69287|35215|+17.8%|+26.8%
Sales B2C|2|Direct|123|361953|361953|2943|2943|253|585477|2314|-300838|77314|-51.4%|-38.2%
Walk-in / Extension|1|Direct|156|208258|208258|1335|1335|270|624509|2313|-263682|-152568|-42.2%|-66.7%
B2B|1|Direct|26|191304|191304|7358|7358|84|195159|2323|-134753|130897|-69.0%|-2.0%
Property Total|||1716|3877900|3877900|2260|2260|1687|3903179|2314|67096|-92375|+1.7%|-0.6%`).map(c => { const tot = c[0] === 'Property Total';
    return `<tr class="${tot ? 'tot' : ''}">${td(tot ? 'Property Total' : `${esc(c[0])} <span class="rvm-x">(${c[1]})</span> <span class="rvm-tag">${c[2]}</span>`)}${tn(IN(+c[3]),' rvm-bl')}${tn(rs(+c[4]))}${tn(rs(+c[5]))}${tn(rs(+c[6]))}${tn(rs(+c[7]))}${tn(IN(+c[8]),' rvm-bl')}${tn(rs(+c[9]))}${tn(rs(+c[10]))}${tn(sg(+c[11]),' rvm-bl' + cls(+c[11]))}${tn(sg(+c[12]), cls(+c[12]))}${tn(c[13], cls(c[13]))}${tn(c[14], cls(c[14]))}${tn('-',' rvm-bl')}${tn('-')}</tr>`; }).join(''));

  /* ---------- Contribution ---------- */
  fill('rvco-body', lines(`OTA Channels|OTA|2620|4282214|62%
>go-mmt||1061|1356886|20%
>Booking.com||680|1180534|17%
>Agoda||616|1158136|17%
>Cleartrip||162|325280|5%
>HostelWorld||96|113119|2%
>Expedia||30|93671|1%
>makemytrip||2|27357|0%
>Travelguru||5|15413|0%
>Travex||4|11471|0%
>easemytrip||1|345|0%
Walk-in / Extension|Direct|761|987531|14%
>Walk-in||553|800299|12%
>Extension||208|187232|3%
Sales B2C|Direct|390|862522|12%
Website / Book on Google|Direct|529|736903|11%
B2B|Direct|46|72476|1%
Unassigned|Direct|62|0|0%`).map(c => { const kid = c[0][0] === '>';
    return `<tr class="${kid ? 'kid' : ''}">${td(esc(c[0].replace('>','')))}${td(c[1] ? `<span class="chip ${c[1] === 'OTA' ? 'blue' : 'good'} nodot">${c[1]}</span>` : '')}${tn(IN(+c[2]))}${tn(rs(+c[3]))}${tn(c[4])}</tr>`; }).join(''));
  /* simple line chart: direct share by month, with the 18% target */
  const TR = [['May',37],['Jun',38],['Jul',45],['Aug',46],['Sep',41],['Oct',38]];
  const lcWrap = $('#rvco-wrap'), lcSvg = lcWrap.querySelector('svg'), lcTip = lcWrap.querySelector('.tip');
  const lcDraw = () => { const W = lcWrap.clientWidth || 600, H = 220, L = 44, R = 16, T = 12, B = 26, pw = W-L-R, ph = H-T-B, st = pw/TR.length;
    const y = v => T + ph - v/100*ph; let s = '';
    [0,25,50,75,100].forEach(v => s += `<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end" class="ax">${v}%</text>`);
    TR.forEach((d,i) => { const cx = L + st*i + st/2; s += `<rect class="hover-col" data-i="${i}" x="${cx-st/2}" y="${T}" width="${st}" height="${ph}"/><text x="${cx}" y="${H-6}" text-anchor="middle" class="mx">${d[0]}</text>`; });
    s += `<line x1="${L}" x2="${W-R}" y1="${y(18)}" y2="${y(18)}" class="lt"/>`;
    s += `<path class="la" d="${TR.map((d,i) => (i ? 'L' : 'M') + (L + st*i + st/2).toFixed(1) + ',' + y(d[1]).toFixed(1)).join(' ')}"/>`;
    TR.forEach((d,i) => { const cx = L + st*i + st/2; s += `<circle cx="${cx}" cy="${y(d[1])}" r="4" class="dt" data-i="${i}"/><text x="${cx}" y="${y(d[1])-10}" text-anchor="middle" class="vl">${d[1]}%</text>`; });
    lcSvg.setAttribute('viewBox', `0 0 ${W} ${H}`); lcSvg.innerHTML = s; lcSvg._g = {L, st, y}; };
  new ResizeObserver(lcDraw).observe(lcWrap); lcDraw();
  lcSvg.addEventListener('mousemove', e => { const t = e.target.closest('[data-i]'); if(!t) return; const i = +t.dataset.i, g = lcSvg._g;
    lcSvg.querySelectorAll('.hover-col').forEach(r => r.classList.toggle('on', +r.dataset.i === i));
    lcTip.innerHTML = `<b>${TR[i][0]} 2026</b><span class="tr">Actual : ${TR[i][1]}%</span><span>Target : 18%</span>`; lcTip.hidden = false;
    const cx = g.L + g.st*i + g.st/2; let x = cx + 14; if(x + lcTip.offsetWidth > lcWrap.clientWidth) x = cx - lcTip.offsetWidth - 14;
    lcTip.style.left = x + 'px'; lcTip.style.top = Math.max(0, g.y(TR[i][1]) - 20) + 'px'; });
  lcSvg.addEventListener('mouseleave', () => { lcTip.hidden = true; lcSvg.querySelectorAll('.hover-col').forEach(r => r.classList.remove('on')); });

  /* ---------- Complimentary ---------- */
  const CAT = lines(`Bed Tea|25|N|Bed Tea
Breakfast|450|N|Breakfast
Cheese Cake|50|N|Cheese Cake
Chocolate|50|N|Chocolate
Cookies|50|N|Cookies
Fruit Basket|120|N|Fruit Basket
Hi-Tea|50|N|Hi-Tea
Map (Lunch/Dinner)|750|N|Map (Lunch/Dinner)
Staff Food (Accommodation)|140|Y|Staff Food
Staff Food (F&B)|140|Y|Staff Food
Welcome Drink|5|N|Welcome Drink`);
  fill('rvcm-body', CAT.map(c => `<tr>${td(esc(c[0]) + (c[2] === 'Y' ? ' <span class="rvm-tag">staff</span>' : ''))}${td('-','mut')}${tn(IN(+c[1]))}${tn('0')}${tn('0')}${td('<button class="btn-ghost" type="button" data-rvm-adj>Adjust</button>')}</tr>`).join('') + '<tr class="tot"><td colspan="3">Total (incl. staff)</td><td class="r num">0</td><td class="r num">0</td><td></td></tr><tr class="tot"><td colspan="4">Total (excl. staff - hotel settlement)</td><td class="r num">0</td><td></td></tr>');
  $('#rvcm-body').addEventListener('click', e => { if(e.target.closest('[data-rvm-adj]')) say('The Adjust dialog was not opened on the live app, so it is not designed here.'); });
  segs('rvcm-seg', s => say('Showing ' + s + '. Only today (Mon 30 Nov 2026) was captured, so the table stays the same.'));
  fill('rvcm-rec', lines(`29 Nov|Breakfast|450|65|29250
29 Nov|Staff Food (Accommodation) · staff|140|16|2240
29 Nov|Staff Food (F&B) · staff|140|16|2240
29 Nov|Welcome Drink|5|20|100
28 Nov|Breakfast|450|65|29250
28 Nov|Staff Food (Accommodation) · staff|140|15|2100
28 Nov|Staff Food (F&B) · staff|140|15|2100
28 Nov|Welcome Drink|5|25|125
27 Nov|Breakfast|450|74|33300
27 Nov|Staff Food (Accommodation) · staff|140|17|2380
27 Nov|Staff Food (F&B) · staff|140|15|2100
27 Nov|Welcome Drink|5|25|125
26 Nov|Breakfast|450|36|16200
26 Nov|Hi-Tea|50|10|500
26 Nov|Staff Food (Accommodation) · staff|140|16|2240
26 Nov|Staff Food (F&B) · staff|140|16|2240`).map(c => `<tr>${td(c[0])}${td(esc(c[1]))}${td('Optimus')}${tn(IN(+c[2]))}${tn(c[3])}${tn(IN(+c[4]))}</tr>`).join(''));
  const csRow = (c, i) => `<tr><td><label class="pp-chk"><input type="checkbox" aria-label="Select ${esc(c[0])}"></label></td><td><input value="${esc(c[0])}" aria-label="Category"></td><td class="r"><input type="number" value="${c[1]}" aria-label="Rate" style="width:70px"></td><td><label class="pp-chk"><input type="checkbox" aria-label="Staff food"${c[2] === 'Y' ? ' checked' : ''}></label></td><td><input class="w" value="${esc(c[3])}" aria-label="eZee item names"></td><td class="r"><input type="number" value="0" aria-label="Order" style="width:60px"></td><td><button class="btn-ghost" type="button" data-cs="save">Save</button> <button class="btn-ghost" type="button" data-cs="del">Delete</button></td></tr>`;
  const csCount = () => $('#rvcs-n').textContent = $('#rvcs-body').children.length + ' categories';
  fill('rvcs-body', CAT.map(csRow).join(''));
  $('#rvcs-body').addEventListener('click', e => { const b = e.target.closest('[data-cs]'); if(!b) return; const tr = b.closest('tr'), nm = tr.querySelector('td:nth-child(2) input').value;
    if(b.dataset.cs === 'save') say(nm + ' saved here only (mock).'); else { tr.remove(); csCount(); say(nm + ' removed here only (mock).'); } });
  $('#rvcs-add').addEventListener('click', () => { const n = $('#rvcs-new').value.trim(); if(!n){ say('Type a category name first.'); $('#rvcs-new').focus(); return; }
    $('#rvcs-body').insertAdjacentHTML('beforeend', csRow([n, $('#rvcs-rate').value || 0, $('#rvcs-staff').checked ? 'Y' : 'N', $('#rvcs-items').value]));
    $('#rvcs-new').value = ''; $('#rvcs-items').value = ''; $('#rvcs-staff').checked = false; csCount(); say(n + ' added here only (mock).'); });

  /* ---------- Future Unsold ---------- */
  fill('rvu-body', lines(`16_bed_mixed_dorm|16|1|15|699|10485
18_bed_mixed_dorm|18|6|12|649|7788
4_bed_female_dorm|4|1|3|749|2247
5_bed_mixed_dorm|5|1|4|799|3196
6_bed_mixed_dorm|6|3|3|749|2247
budget_double|5|4|1|3499|3499
deluxe_4_bed_female_ac_dorm|4|3|1|640|640
deluxe_4_bed_mixed_ac_dorm|12|8|4|640|2560
deluxe_6_bed_mixed_ac_dorm|24|15|9|590|5310
deluxe_6_bed_mixed_non_ac_dorm|12|5|7|540|3780
deluxe_double|6|3|3|2999|8997
deluxe_king|0|0|0|0|0
deluxe_private_open_shower|10|3|7|3999|27993
king|0|0|0|0|0
luxury_cottage_bathtub_and_valley_view|4|1|3|5999|17997
luxury_cottage_pool_private_garden_and_valley_view|4|0|4|6499|25996
premium_4_bed_mixed_ac_dorm|16|4|12|940|11280
premium_6_bed_mixed_ac_dorm|6|4|2|890|1780
premium_balcony_and_valley_view|4|2|2|5499|10998
presidential_suite|1|1|0|0|0
presidential_suite_bathtub_and_valley_view|2|0|2|9999|19998
standard_12_bed_mixed_non_ac_dorm|11|7|4|440|1760
standard_8_bed_mixed_non_ac_dorm|8|5|3|490|1470
superior_4_bed_female_ac_dorm|4|3|1|690|690
superior_4_bed_mixed_ac_dorm|4|0|4|690|2760
superior_balcony|4|1|3|4999|14997
superior_double|1|0|1|3999|3999
superior_double_bathtub|1|0|1|4474|4474
superior_king|0|0|0|0|0
superior_king_bathtub|0|0|0|0|0
superior_private|4|2|2|5499|10998
superior_private_lake_view|4|2|2|4499|8998
superior_quad_private_garden|1|0|1|8499|8499
terrace_cottage_private_terrace|5|1|4|4499|17996
terrace_cottage_shared_terrace|4|1|3|3999|11997`).map(c => `<tr data-u="${c[3]}">${td(`<code>${c[0]}</code>`)}${tn(c[1])}${tn(c[2])}${tn(c[3])}${tn(rs(+c[4]))}${tn(rs(+c[5]))}</tr>`).join(''));
  $('#rvu-only').addEventListener('change', e => $('#rvu-body').querySelectorAll('tr').forEach(r => r.hidden = e.target.checked && r.dataset.u === '0'));

  /* ---------- Pricing ---------- */
  const PRM = lines(`18 Bed Mixed Dorm|18|9 8 3 8 15 13 16
16 Bed Mixed Dorm|16|16 16 16 16 14 14 16
6 Bed Mixed Dorm|6|4 2 4 3 5 5 4
5 Bed Mixed Dorm|5|4 2 1 1 4 4 0
4 Bed Female Dorm|4|3 0 1 1 3 3 3
Budget Double Room|1|0 0 0 0 0 0 0
Deluxe Private Room with Open Shower|10|7 8 8 8 8 7 7
Terrace Cottage with Shared Terrace|4|2 3 2 2 2 1 3
Terrace Cottage with Private Terrace|5|4 4 4 4 4 3 1
Superior Private Room|4|1 2 3 2 2 2 1
Superior Quad Room with Private Garden|1|1 1 1 1 1 0 1
Presidential Suite|1|0 1 1 0 1 0 0`);
  fill('rvpr-grid', PRM.map(([n,cap,a]) => `<tr><td rowspan="3"><b>${esc(n)}</b></td><td class="mut">avail / cap</td>${a.split(' ').map(x => tn(`${x}/${cap}`, x === '0' ? ' neg' : '')).join('')}</tr><tr><td class="mut">Stop-sell</td>${'<td class="r"><span class="chip good nodot">Open</span></td>'.repeat(7)}</tr><tr><td class="mut">Room Only</td>${'<td class="r mut">-</td>'.repeat(7)}</tr>`).join(''));
  $('#rvpr-hide').addEventListener('click', e => { const b = e.currentTarget, show = b.getAttribute('aria-expanded') !== 'true';
    $('#rvpr-checks').hidden = !show; b.setAttribute('aria-expanded', show); b.textContent = show ? 'Hide checks' : 'Show checks'; });
  $('#rvpr-auto').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; const st = b.parentElement.querySelector('.st'), on = st.textContent === 'Off';
    st.textContent = on ? 'On' : 'Off'; b.textContent = on ? 'Turn off' : 'Turn on'; say((on ? 'Auto-push turned on' : 'Auto-push turned off') + ' here only (mock). Nothing is sent to eZee.'); });
  const MONS = ['Apr 26','May 26','Jun 26','Jul 26','Aug 26','Sep 26','Oct 26','Nov 26','Dec 26','Jan 27','Feb 27','Mar 27'];
  const inp = (n, m, k) => `<td class="r"><input type="number" min="0" data-k="${k}" aria-label="${k === 'b' ? 'Base' : 'Max'} price, ${esc(n)}, ${m}" style="width:76px"></td>`;
  fill('rvmv-body', `<tr class="sub"><td>Season</td>${MONS.map(() => '<td class="r">Mid</td>').join('')}</tr><tr class="grp-h"><td colspan="13">Base price ₹ per room category (floor for that month)</td></tr>` +
    PRM.map(([n,cap]) => `<tr><td>${esc(n)} <span class="rvm-x">· ${cap} rooms</span></td>${MONS.map(m => inp(n, m, 'b')).join('')}</tr>`).join('') +
    `<tr class="grp-h"><td colspan="13">Max price ₹ per room category (ceiling for that month - price never goes above it)</td></tr>` +
    PRM.map(([n]) => `<tr><td>${esc(n)}</td>${MONS.map(m => inp(n, m, 'x')).join('')}</tr>`).join(''));
  const mvCount = () => { const n = [...$('#rvmv-body').querySelectorAll('input[data-k="b"]')].filter(i => i.value !== '').length;
    const c = $('#rvmv-cnt'); c.textContent = `Base prices entered: ${n} of 144`; c.className = 'chip nodot ' + (n === 144 ? 'good' : n ? 'watch' : 'act'); };
  $('#rvmv-body').addEventListener('input', mvCount);
  $('#rvmv-save').addEventListener('click', () => say('Draft kept on this page only (mock). Nothing is sent to eZee.'));

  /* Competitors */
  const CMP = lines(`Pappi Chulo Hostel|143
Craft Hostel|122
Woke Morjim Hostel | Rooms & Dorms|128
The Hostellers Goa, Anjuna|142
The Musafir|75`.replace(' | Rooms', ' &#124; Rooms'));
  const cpRow = ([n, d]) => `<tr><td><b>${n}</b></td><td><input class="w" aria-label="OTA link" placeholder="paste OTA link (booking.com/...) for the scraper"><div class="chips" style="margin-top:4px"><span class="chip act nodot">MMT · no link</span><span class="chip act nodot">Goibibo · no link</span><span class="chip act nodot">Agoda · no link</span><button class="btn-ghost" type="button" data-cp="ota">Edit OTA links</button></div></td><td><select aria-label="Set"><option>Dorm</option><option>Private</option></select></td><td><label class="pp-chk"><input type="checkbox" checked aria-label="In pricing">ON</label></td><td class="${d ? 'pos' : 'mut'}">${d ? d + ' day(s) · till 2026-12-14' : 'not priced yet'}</td><td><button class="btn-ghost" type="button" data-cp="rm">Remove</button></td></tr>`;
  fill('rvcp-body', CMP.map(cpRow).join(''));
  $('#rvcp-body').addEventListener('click', e => { const b = e.target.closest('[data-cp]'); if(!b) return;
    if(b.dataset.cp === 'rm'){ const n = b.closest('tr').querySelector('b').textContent; b.closest('tr').remove(); say(n + ' removed here only (mock).'); }
    else say('The Edit OTA links form was not opened on the live app, so it is not designed here.'); });
  $('#rvcp-body').addEventListener('change', e => { if(e.target.type === 'checkbox') e.target.parentElement.lastChild.textContent = e.target.checked ? 'ON' : 'OFF'; });
  $('#rvcp-add').addEventListener('click', () => { const n = $('#rvcp-name').value.trim(); if(!n){ say('Type a competitor name first.'); $('#rvcp-name').focus(); return; }
    $('#rvcp-body').insertAdjacentHTML('beforeend', cpRow([esc(n), 0])); $('#rvcp-name').value = ''; say(n + ' added here only (mock).'); });

  /* Push Readiness */
  const NBP = 'No base price for any room category in Nov 26, Dec 26, Jan 27. Nothing can be priced, so nothing will be sent.';
  const PICK = 'Pick which rate plan carries the price.', NORT = 'eZee returned no rate types. Press Sync rate plans from eZee on this tab.';
  const RD = lines(`Bir Hostel|4|b|Room Only
Daman Hostel|6|b|Room Only
Gangtok Hostel|3|b|Room Only
Goa Luxuria|12|b|Room Only
Gokarna Luxuria|6|r|Not set
Jaisalmer Hostel|7|b|Room Only
Jawai Luxuria|4|p1|Not set
Jodhpur Hostel|6|b|Room Only
Khajuraho Hostel|7|b|Room Only
Koksar Luxuria|6|b|Breakfast
Lonavala Hostel|8|b|Room Only
Manali Hostel|10|b|Room Only
Manali Select|9|p1|Not set
Mcleodganj Select|8|b|Breakfast
Moustache Camps Jaisalmer|5|r|Not set
Moustache Hostel Palolem|4|r|Not set
Moustache Luxuria Jim Corbett|5|p1|Not set
Mukteshwar Select|7|p|Not set
Nainital Hostel|7|r|Not set
Pahalgam Hostel|6|b|Room Only
Pushkar Hostel|8|b|Room Only
Ranthambore|4|p1|Not set
Rishikesh Luxuria|16|r|Not set
Shoja Hostel|6|p1|Not set
Sisodia Bagh|6|r|Not set
Srinagar Hostel|4|b|Room Only
Srinagar Houseboat Select|3|p1|Not set
Udaipur Hostel|12|b|Room Only
Udaipur Select Haridasji|7|p|Not set
Varanasi Hostel|8|b|Room Only
Varanasi Luxuria|8|p|Not set`);
  const why = k => k === 'b' ? `${NBP} <span class="rvm-x">Revenue · Fix</span>` : k[0] === 'p' ? `${PICK} <span class="rvm-x">Revenue (commercial decision) · Fix${k === 'p1' ? ' · 1 more' : ''}</span>` : `${NORT} <span class="rvm-x">Revenue · 2 more</span>`;
  fill('rvrd-body', RD.map(c => `<tr data-k="${c[2][0]}"><td><span class="nm-w"><b>${esc(c[0])}</b><small>${c[1]} categories</small></span></td>${td('<span class="chip act">Blocked</span>')}${td(why(c[2]), 'wrap')}${td(c[3] === 'Not set' ? '<span class="chip na">Not set</span>' : esc(c[3]))}</tr>`).join(''));
  segs('rvrd-seg', s => $('#rvrd-body').querySelectorAll('tr').forEach(r => r.hidden = !!s && r.dataset.k !== s));
  $('#rvrd-all').addEventListener('click', () => say('The 12 properties that can push were not captured from the live app, so only the 31 blocked ones are listed.'));

  /* Push log */
  const PL = lines(`Today 10:06|B|All rooms|3 Dec - 14 Dec|74|Sent
Today 10:06|A|8 of 18|30 Nov - 2 Dec|8|Sent
Today 09:06|A|8 of 18|30 Nov - 2 Dec|8|Sent
Today 08:06|A||30 Nov - 2 Dec|0|Partly sent
Today 07:06|A|10 of 18|30 Nov - 2 Dec|20|Sent
Yesterday 21:06|A|All rooms|29 Nov - 1 Dec|18|Sent
Yesterday 19:06|A|All rooms|29 Nov - 1 Dec|38|Sent
Yesterday 17:06|A|All rooms|29 Nov - 1 Dec|18|Sent
Yesterday 16:06|A|10 of 18|29 Nov - 1 Dec|10|Sent
Yesterday 12:06|A|10 of 18|29 Nov - 1 Dec|10|Sent
Yesterday 11:06|A|All rooms|29 Nov - 1 Dec|38|Sent
Yesterday 10:06|B|All rooms|2 Dec - 13 Dec|28|Sent
Yesterday 07:06|A|All rooms|29 Nov - 1 Dec|18|Sent
Yesterday 01:06|A|10 of 18|29 Nov - 1 Dec|10|Sent
28 Nov 21:07|B|8 of 18|1 Dec - 12 Dec|8|Sent
28 Nov 21:07|A||28 Nov - 30 Nov|0|Partly sent`);
  const ROOMS8 = 'Budget Double Room, Deluxe Double Room, Deluxe King Room, King Room, Superior Double Room, Superior Double Room With Bathtub, Superior King Room, Superior King Room with Bathtub';
  const PART = 'Partly sent: eZee took 51 of 84 update(s) for 2026-11-30 - 2026-12-02. 6 plan(s) inherit stop-sell from their master in eZee and were skipped. 1 room/rate-type pair(s) refused by eZee: Superior Double Room. eZee request failed: This operation was aborted.';
  fill('rvpl-body', PL.map(c => `<tr data-s="${c[1]}" data-z="${c[4] === '0' ? 1 : 0}">${td(c[0])}${td('Jaipur Hostel')}${td('Auto-push ' + c[1])}${td(c[2] === '8 of 18' ? `<span title="${ROOMS8}">8 of 18</span>` : c[2] || '-')}${td(c[3])}${tn(c[4])}${td(c[5] === 'Sent' ? '<span class="chip good">Sent</span>' : `<span class="chip watch" title="${PART}">Partly sent</span>`)}</tr>`).join(''));
  let plS = '';
  const plFilt = () => { const z = $('#rvpl-zero').checked; let n = 0;
    $('#rvpl-body').querySelectorAll('tr').forEach(r => { const on = (!plS || r.dataset.s === plS) && (z || r.dataset.z === '0'); r.hidden = !on; n += on; });
    $('#rvpl-none').hidden = !!n; $('#rvpl-body').closest('.tbl-wrap').hidden = !n; };
  segs('rvpl-seg', s => { plS = s; plFilt(); });
  $('#rvpl-zero').addEventListener('change', plFilt);
  $('#rvpl-f').addEventListener('submit', e => e.preventDefault());

  /* Future Pricing: Budget ADR FY27-28 */
  fill('rvfp-body', lines(`18 Bed Mixed Dorm|549 549 549 599 599 599 699 699 949 899 699 699
16 Bed Mixed Dorm|599 599 599 649 649 649 749 749 999 949 749 749
6 Bed Mixed Dorm|649 649 649 699 699 699 799 799 1049 999 799 799
5 Bed Mixed Dorm|699 699 699 749 749 749 849 849 1099 1049 849 849
4 Bed Female Dorm|699 699 699 749 749 749 799 799 1049 999 799 799
Budget Double Room|2749 2499 2499 2499 2999 2999 3499 3999 4999 4249 4249 3999
Deluxe Private Room with Open Shower|3249 2999 2999 2999 3999 3499 3999 4499 5499 4749 4749 4499
Terrace Cottage with Shared Terrace|3499 3499 3499 3499 3999 3499 3999 4499 5499 4749 4749 4499
Terrace Cottage with Private Terrace|3999 3999 3999 3999 4499 3999 4499 4999 5999 5249 5249 4999
Superior Private Room|4499 4499 4499 4499 4999 4499 4999 5499 6499 5749 5749 5499
Superior Quad Room with Private Garden|5499 4999 4999 4999 5999 5499 6999 7499 9099 9199 9199 7199
Presidential Suite|8999 10499 10499 10499 10999 10999 14999 14999 17999 17999 17999 19999`).map(([n,v]) => `<tr>${td(esc(n))}${v.split(' ').map(x => tn(rs(+x))).join('')}</tr>`).join(''));

  /* Rate Shopper */
  const SH = lines(`Bhimtal Select|Bhimtal|7|5|2|84%|30 Nov, 09:29 am|done 28 Nov, 12:55 pm
Bir Hostel|Bir|7|7|0|98%|30 Nov, 10:46 am|
Daman Hostel|Daman|8|4|4|46%|30 Nov, 07:50 am|
Delhi Hostel|Delhi|7|7|0|100%|30 Nov, 10:46 am|
Gangtok Hostel|Gangtok|5|4|1|80%|30 Nov, 09:29 am|
Goa Luxuria|Goa|5|5|0|100%|30 Nov, 10:46 am|
Jaipur Hostel|Jaipur|9|7|2|78%|30 Nov, 09:29 am|
Jaisalmer Hostel|Jaisalmer|5|5|0|87%|30 Nov, 10:46 am|
Jawai Luxuria|Jawai|6|4|2|43%|30 Nov, 09:29 am|done 29 Sept, 10:39 am
Jodhpur Hostel|Jodhpur|9|7|2|76%|30 Nov, 09:29 am|
Khajuraho Hostel|Khajuraho|7|7|0|100%|30 Nov, 09:29 am|
Kings Abode Ranakpur|Ranakpur|6|2|4|27%|30 Nov, 10:46 am|
Koksar Luxuria|Koksar|6|1|5|17%|30 Nov, 09:29 am|
Lonavala Hostel|Lonavala|5|5|0|89%|30 Nov, 10:46 am|
Manali Hostel|Manali|9|8|1|89%|30 Nov, 09:29 am|
Manali Select|Manali|5|5|0|80%|30 Nov, 09:29 am|
Mcleodganj Select|Mcleodganj|6|6|0|83%|30 Nov, 10:46 am|done 29 Sept, 10:41 am
Mukteshwar Select|Mukteshwar|5|5|0|80%|30 Nov, 09:29 am|
Mussoorie Select|Mussoorie|6|5|1|54%|30 Nov, 10:46 am|
Nainital Hostel|Nainital|5|5|0|80%|30 Nov, 10:46 am|
Nainital Select|Nainital|5|5|0|44%|30 Nov, 10:46 am|
Naukuchiatal Select|Naukuchiatal|5|0|5|0%||done 28 Oct, 03:04 pm
Pahalgam Hostel|Pahalgam|5|3|2|60%|30 Nov, 09:29 am|done 29 Sept, 10:20 am
Pushkar Hostel|Pushkar|6|5|1|83%|30 Nov, 09:29 am|
Ranthambore|Ranthambore|5|2|3|37%|30 Nov, 09:29 am|
Rishikesh Luxuria|Rishikesh|8|4|4|50%|30 Nov, 09:29 am|
Rishikesh Riverside|Rishikesh|9|6|3|37%|30 Nov, 09:29 am|
Rishikesh Select|Rishikesh|5|5|0|84%|30 Nov, 10:46 am|
Rishikesh Select Mohanchatti|Rishikesh|5|3|2|50%|30 Nov, 09:29 am|
Shoja Hostel|Shoja|5|4|1|80%|30 Nov, 09:29 am|
Srinagar Hostel|Srinagar|9|5|4|52%|30 Nov, 10:46 am|
Srinagar Houseboat Select|Srinagar|6|5|1|82%|30 Nov, 09:29 am|
Udaipur Hostel|Udaipur|6|6|0|100%|30 Nov, 10:46 am|
Udaipur Luxuria|Udaipur|7|7|0|83%|30 Nov, 09:29 am|
Udaipur Select Haridasji|Udaipur|10|8|2|80%|30 Nov, 07:09 am|
Udaipur Verandah|Udaipur|10|9|1|43%|30 Nov, 10:46 am|
Varanasi Hostel|Varanasi|5|4|1|80%|30 Nov, 09:29 am|
Varanasi Luxuria|Varanasi|7|6|1|57%|30 Nov, 09:29 am|`);
  fill('rvsh-body', SH.map(c => { const p = parseInt(c[5]);
    return `<tr data-nf="${c[4]}"><td><span class="nm-w"><b>${esc(c[0])}</b><small>${esc(c[1])}</small></span></td>${tn(c[2])}${tn(c[3])}${tn(c[4], +c[4] ? ' neg' : '')}${td(`<span class="chip ${p >= 80 ? 'good' : p >= 50 ? 'watch' : 'act'}">${c[5]}</span>`, 'r')}${td(c[6] || '-')}${td(c[7] ? `<span class="chip good nodot">${c[7]}</span>` : '-')}${td('<button class="btn-ghost" type="button" data-rvm-sh="e">Edit competitors</button> <button class="btn-ghost" type="button" data-rvm-sh="r">Run now</button>')}</tr>`; }).join(''));
  $('#rvsh-att').addEventListener('change', e => { let n = 0; $('#rvsh-body').querySelectorAll('tr').forEach(r => { const on = !e.target.checked || r.dataset.nf !== '0'; r.hidden = !on; n += on; }); $('#rvsh-n').textContent = n + ' properties'; });
  $('#rvsh-body').addEventListener('click', e => { const b = e.target.closest('[data-rvm-sh]'); if(!b) return;
    say(b.dataset.rvmSh === 'r' ? 'Run now was not run on the live app (it starts a live price check), so nothing happens here.' : 'The Edit competitors form opens on the Competitors page for the selected property.'); });
  fill('rvsh-log', lines(`10:38:14 am|info|6 AM run · 3-15 days done - 1977/2292 nights priced in 278 min
9:30:51 am|info|Booking The Musafir 2026-12-02: sold out
9:30:39 am|info|Booking The Musafir 2026-12-01: sold out
9:30:25 am|info|Booking The Musafir 2026-11-30: sold out
9:29:02 am|info|Booking Craft Hostel 2026-12-02: check Name mismatch: card may be another property, verify · +24 taxes & fees
9:28:08 am|info|Booking Craft Hostel 2026-12-01: check Name mismatch: card may be another property, verify · +24 taxes & fees
9:27:59 am|info|Booking Craft Hostel 2026-11-30: check Name mismatch: card may be another property, verify · +24 taxes & fees
29 Nov, 10:38:28 am|info|6 AM run · 3-15 days done - 2043/2292 nights priced in 278 min
29 Nov, 9:18:20 am|info|The Musafir - dorm · per bed - 12/12 nights priced
29 Nov, 9:17:12 am|info|The Hosteller Goa, Anjuna - dorm · per bed - 12/12 nights priced
29 Nov, 9:15:56 am|info|Woke Morjim Hostel, Rooms & Dorms - dorm · per bed - 12/12 nights priced
29 Nov, 9:15:04 am|info|Craft Hostel - dorm · per bed - 12/12 nights priced
29 Nov, 9:13:44 am|info|Pappi Chulo Hostel - dorm · per bed - 12/12 nights priced
29 Nov, 6:59:27 am|info|6 AM run · 0-3 days done - 497/570 nights priced in 59 min
29 Nov, 6:50:59 am|warn|MMT: no link in MS for The Musafir`).map(c => `<tr>${td(c[0])}${td(`<span class="chip ${c[1] === 'warn' ? 'watch' : 'na'} nodot">${c[1]}</span>`)}${td(esc(c[2]), 'wrap')}</tr>`).join(''));

  /* ---------- F&B Revenue ---------- */
  const FB = lines(`1|Thu|14720|2750|8288|25925|51683|42|613|4698|47217|109.5
2|Fri|18278|7290|0|23175|48743|44|581|4431|47218|103.2
3|Sat|13339|3139|9359|27425|53262|54|478|4842|58855|90.5
4|Sun|18360|6070|27152|27000|78582|83|621|7144|63055|124.6
5|Mon|9768|3470|20196|22450|55884|60|557|5080|42352|131.9
6|Tue|6095|1650|18046|15425|41216|48|537|3747|36951|111.5
7|Wed|7379|2150|10277|18600|38406|46|431|3491|36033|106.6
8|Thu|14446|3285|17479|21300|56510|49|719|5137|47217|119.7
9|Fri|9510|3055|16766|27125|56456|46|638|5132|47218|119.6
10|Sat|6703|1715|8310|24875|41603|42|398|3782|58855|70.7
11|Sun|7145|3555|4298|24875|39873|34|441|3625|63055|63.2
12|Mon|4278|1460|9640|22175|37553|22|699|3414|42352|88.7
13|Tue|6209|1210|7460|19025|33904|26|572|3082|36951|91.8
14|Wed|5474|1270|5664|14075|26483|26|477|2408|36033|73.5
15|Thu|5607|2170|9031|15425|32233|45|374|2930|47217|68.3
16|Fri|7894|3875|8726|20400|40895|22|932|3718|47218|86.6
17|Sat|8174|2520|11104|15900|37698|40|545|3427|58855|64.0
18|Sun|10500|3490|13098|23950|51038|57|475|4640|63055|80.9
19|Mon|5819|3870|13494|23100|46283|64|362|4208|42352|109.3
20|Tue|9564|1235|3010|20400|34209|28|493|3110|36951|92.6
21|Wed|10270|4009|7510|22100|43889|37|589|3990|36033|121.8
22|Thu|10405|4995|11529|24425|51354|36|748|4669|47217|108.8
23|Fri|13094|4010|15215|22200|54519|53|610|4956|47218|115.5
24|Sat|13734|3345|24453|25800|67332|45|923|6121|58855|114.4
25|Sun|8699|1665|2018|27850|40232|30|413|3657|63055|63.8
26|Mon|5250|2150|2740|24900|35040|18|563|3185|42352|82.7
27|Tue|2730|890|2802|17370|23792|19|338|2163|36951|64.4
28|Wed|3240|340|1394|15900|20874|15|332|1898|36033|57.9
29|Thu|5429|1275|2200|16800|25704|18|495|2337|47217|54.4
30|Fri|5875|1110|426|18270|25681|20|371|2335|47218|54.4
31|Sat|8775|2395|1322|21870|34362|20|625|3124|58855|58.4`);
  fill('rvf-body', FB.map(c => { const p = +c[11];
    return `<tr>${td(c[0] + ' Oct')}${td(c[1])}${[2,3,4,5,6].map(k => tn(rs(+c[k]))).join('')}${tn(c[7])}${tn(rs(+c[8]))}${tn('-')}${tn(rs(+c[9]))}${tn(rs(+c[10]))}${td(`<span class="chip ${p >= 100 ? 'good' : p >= 80 ? 'watch' : 'act'} nodot">${c[11]}%</span>`, 'r')}</tr>`; }).join(''));
  combo($('#rvf-wrap'), {
    padL: 64, padR: 16, barW: 16,
    data: FB.map(c => ({m: c[0], tot: +c[6], bud: +c[10], d: c})),
    left:  {min:0, max:80000, ticks:[0,20000,40000,60000,80000], fmt: v => '₹' + IN(v)},
    right: {min:0, max:80000, ticks:[], fmt: v => v},
    bar:  {key:'tot', axis:'left', cls:'rbar'},
    line: {key:'bud', axis:'left', cls:'ln'},
    tip: d => `<b>${d.m} Oct 2026 · ${d.d[1]}</b><span class="tr">Total : ${rs(d.tot)}</span><span>Budget : ${rs(d.bud)}</span><span class="nd">${d.d[11]}% achieved · ${d.d[7]} bills</span>`,
  });

  /* Unit Sales */
  fill('rvun-items', `<tr class="grp-h"><td colspan="12">Bar · Beer · 6,203</td></tr>` + lines(`Budwiser|90|139 308 162 179 151 283 . .|1222
Corona|150|154 190 239 125 155 291 . .|1154
Budwiser Magnum|140|171 150 236 16 220 104 . 146|1043
Kingfisher Ultra|98|170 235 228 210 132 . . .|975
Peoples|150|215 191 124 131 187 116 . .|964
Kingfisher Premium|82|106 192 230 183 134 . . .|845
>Vodka · 588
Smirnoff 30 Ml|80|13 50 83 56 8 85 . .|295
Smiroff Mint Jamun 30 Ml|149|. . 111 58 24 . . .|193
Absolute 30 Ml|200|15 16 33 24 9 . . .|97
Smirnoff Bottle|1250|. . . 1 . . . .|1
Absolute Bottle|3500|. . . 1 . . . .|1
Smiroff Mint Jamun Bottle|2200|. . . . 1 . . .|1`).map(c => c[0][0] === '>' ? `<tr class="grp-h"><td colspan="12">Bar · ${c[0].slice(1)}</td></tr>` :
    `<tr>${td(esc(c[0]))}${tn(rs(+c[1]))}${c[2].split(' ').map(x => tn(x === '.' ? '' : x)).join('')}${tn('','mut')}${tn(IN(+c[3]))}</tr>`).join(''));
  fill('rvun-subs', [['Bar','Beer 6203|Vodka 588|Tequila 335|Whisky 312|Rum 255|Cocktails 236|Gin 167|RTD / Others 124|Liqueur & Shots 89|Brandy 29|Wine 5|Other 95'],
    ['Beverage','Soft Drinks & Water 2218|Tea & Coffee 1248|Juices & Shakes 556|Other 367'],
    ['Food','Breads 1681|Starters 1194|Rice & Biryani 979|Main Course 803|Noodles 445|Burgers & Sandwiches 395|Breakfast 389|Pasta 239|Combos & Platters 208|Pizza 126|Soups 123|Momos & Rolls 80|Desserts 68|Raita & Curd 65|Salads 40|Other 155'],
    ['Other','Other 4233']].map(([g, s]) => `<tr class="grp-h" data-g="${g}"><td colspan="2"><button type="button" class="btn-ghost" data-ug="${g}" aria-expanded="true">${g}</button></td></tr>` +
      s.split('|').map(x => { const m = x.match(/^(.*) (\d+)$/); return `<tr data-in="${g}">${td(esc(m[1]))}${tn(IN(+m[2]))}</tr>`; }).join('')).join(''));
  $('#rvun-subs').addEventListener('click', e => { const b = e.target.closest('[data-ug]'); if(!b) return; const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', open); $('#rvun-subs').querySelectorAll(`tr[data-in="${b.dataset.ug}"]`).forEach(r => r.hidden = !open); });

  /* Daily Budget */
  const WD = {Mon:42352, Tue:36951, Wed:36033, Thu:47217, Fri:47218, Sat:58855, Sun:63055}, DN = ['Thu','Fri','Sat','Sun','Mon','Tue','Wed'];
  fill('rvfb-body', Array.from({length:31}, (_,i) => { const d = DN[i % 7], v = WD[d];
    return `<tr data-w="${v}">${td((i+1) + ' Oct')}${td(d)}${tn(rs(v))}<td class="r"><input type="number" min="0" aria-label="Override ${i+1} Oct" placeholder="-"></td>${tn(rs(v),' eff')}</tr>`; }).join(''));
  $('#rvfb-body').addEventListener('input', e => { const tr = e.target.closest('tr'); const v = e.target.value === '' ? +tr.dataset.w : +e.target.value;
    tr.querySelector('.eff').textContent = rs(v);
    const sum = [...$('#rvfb-body').querySelectorAll('tr')].reduce((a,r) => { const i = r.querySelector('input'); return a + (i.value === '' ? +r.dataset.w : +i.value); }, 0);
    $('#rvfb-sum').textContent = rs(sum); $('#rvfb-sum').classList.toggle('bad', sum !== 1480012); });
  $('#rvfb-save').addEventListener('click', () => say('Daily budget kept on this page only (mock). Sum of daily: ' + $('#rvfb-sum').textContent + '.'));

  /* Item Sub-categories */
  const IT = lines(`Budwiser|1514|Beer
Corona|1404|Beer
Kingfisher Ultra|1397|Beer
Peoples|1303|Beer
Budwiser Magnum|1257|Beer
Kingfisher Premium|1120|Beer
Smiroff Mint Jamun 30 Ml|403|Vodka
Cabo 30 ml|341|Tequila
Smirnoff 30 Ml|332|Vodka
Greator Than 30 Ml|266|Gin
Breezer|213|RTD / Others
Absolute 30 Ml|168|Vodka
Bombay Sapphire 30 Ml|153|Gin
Old Monk 30ml|150|Rum
Black Dog 30 Ml|132|Whisky
Hoegarden|123|Other
Bacardi White Rum 30 Ml|112|Rum
Camino Real 30ml|109|Tequila
Jameson 30 Ml|108|Whisky
Bacardi Lemon 30 Ml|87|Rum`);
  fill('rvit-body', IT.map(c => `<tr data-o="${esc(c[2])}">${td(esc(c[0]))}${tn(IN(+c[1]))}<td><input class="w" value="${esc(c[2])}" aria-label="Sub-category for ${esc(c[0])}"></td>${td('<span class="chip na nodot">auto guess</span>')}</tr>`).join(''));
  const itCount = () => { const n = [...$('#rvit-body').querySelectorAll('tr')].filter(r => r.querySelector('input').value !== r.dataset.o).length;
    $('#rvit-n').textContent = `280 items · ${n} changed · Type a sub-category, or clear it to fall back to the auto guess.`; return n; };
  $('#rvit-body').addEventListener('input', e => { const tr = e.target.closest('tr'); const ch = e.target.value !== tr.dataset.o;
    tr.cells[3].innerHTML = ch ? '<span class="chip blue nodot">edited</span>' : '<span class="chip na nodot">auto guess</span>'; itCount(); });
  $('#rvit-save').addEventListener('click', () => { const n = itCount(); say(n ? n + ' change(s) kept on this page only (mock).' : 'Nothing changed yet.'); });

  /* Restaurants */
  fill('rvrs-body', lines(`Bayleaf Corbett|Moustache Luxuria Jim Corbett|63646
Bayleaf Gokarna|Gokarna Luxuria|63648
Goa Luxuria Restaurant|Goa Luxuria|29173
Jaipur Hostel Restaurant|Jaipur Hostel|29072
Jawai Luxuria Restaurant|Jawai Luxuria|56620
Kings Abode Ranakpur Restaurant|Kings Abode Ranakpur|63286
Koksar Luxuria Restaurant|Koksar Luxuria|41115
Mcleodganj Select Restaurant|Mcleodganj Select|58490
Mussoorie Select Restaurant|Mussoorie Select|51888
Nainital Select Restaurant|Nainital Select|58563
Ranthambore Restaurant|Ranthambore|44999
Rishikesh Luxuria Restaurant|Rishikesh Luxuria|28494
Rishikesh Riverside Restaurant|Rishikesh Riverside|36817
Rishikesh Select Mohanchatti Restaurant|Rishikesh Select Mohanchatti|60611
Rishikesh Select Restaurant|Rishikesh Select|53443
Sisodia Bagh Restaurant|Sisodia Bagh|63543
Udaipur Luxuria Restaurant|Udaipur Luxuria|26548
Udaipur Select Haridasji Restaurant|Udaipur Select Haridasji|52629
Udaipur Verandah Restaurant|Udaipur Verandah|41642`).map(c => `<tr>${td(`<b>${esc(c[0])}</b>`)}${td(esc(c[1]))}${td('not set','mut')}${tn(c[2])}${td('<span class="chip good nodot">configured</span>')}${td('<span class="chip good">active</span>')}${td('<button class="btn-ghost" type="button" data-rvm-rs="Edit">Edit</button> <button class="btn-ghost" type="button" data-rvm-rs="Test">Test</button>')}</tr>`).join(''));
  $('#rvrs-body').addEventListener('click', e => { const b = e.target.closest('[data-rvm-rs]'); if(b) say(b.dataset.rvmRs === 'Test' ? 'Test was not run on the live app (it calls the POS), so nothing happens here.' : 'The Edit form was not opened on the live app, so it is not designed here.'); });

  /* Booking Audit */
  segs('rvba-seg', s => $('#rvba-empty').textContent = s.startsWith('All') ? 'No entries for this choice.' : 'No ' + s.replace(/ \(0\)/, '').toLowerCase() + ' entries for this choice.');

  /* ---------- Data & setup ---------- */
  const drop = (z, f, b, lbl) => { const zone = $('#' + z), inp = $('#' + f), btn = $('#' + b);
    const pick = name => { zone.querySelector('b').textContent = name; zone.classList.add('on'); btn.disabled = false; };
    inp.addEventListener('change', () => inp.files[0] && pick(inp.files[0].name));
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('on'); });
    zone.addEventListener('drop', e => { e.preventDefault(); const fl = e.dataTransfer.files[0]; if(fl) pick(fl.name); });
    btn.addEventListener('click', () => say(lbl + ': the file stays on this page only (mock). Nothing is uploaded.')); };
  drop('rvbu-drop', 'rvbu-file', 'rvbu-up', 'Upload Budget');
  drop('rvac-drop', 'rvac-file', 'rvac-up', 'Upload Historical Actuals');
  const two = (id, s) => fill(id, lines(s).map(c => `<tr class="${c[0] === 'Total' ? 'tot' : ''}">${td(esc(c[0]))}${tn(rs(+c[1]))}${tn(rs(+c[2]))}</tr>`).join(''));
  two('rvbu-rt', `16 Bed Mixed Dorm|269640|2940407
18 Bed Mixed Dorm|283095|3069863
4 Bed Female Dorm|71910|766902
5 Bed Mixed Dorm|95513|1051152
6 Bed Mixed Dorm|107865|1182018
Budget Double|89978|924598
Deluxe Private Open Shower|1012275|10568730
Presidential Suite|337478|3712385
Superior Private|494910|5285692
Superior Quad Private Garden|173219|1890210
Terrace Cottage Private Terrace|562388|5945740
Terrace Cottage Shared Terrace|404910|4227492
Total|3903179|41565189`);
  two('rvbu-ch', `B2B|195159|1430960
OTA Channels|2107716|21123793
Sales B2C|585477|6194085
Walk-in / Extension|624509|7326887
Website / Book on Google|390318|5489464
Total|3903179|41565189`);
  fill('rvbu-hist', lines(`23/11/2026, 10:27:43 am|Moustache Camps Jaisalmer|Moustache Camps Jaisalmer Detailed Working Sheet 2026-2027 (1).xlsx|60 / 0 / 0
21/11/2026, 5:08:10 pm|Moustache Hostel Palolem|Moustache Hostel Palolem, Goa Detailed Working Sheet 2026-2027.xlsx|48 / 0 / 0
21/11/2026, 5:05:44 pm|Moustache Hostel Palolem|Moustache Hostel Palolem, Goa Detailed Working Sheet 2026-2027.xlsx|48 / 0 / 0
21/11/2026, 3:40:58 pm|Nainital Select|Moustache Select Nainital Master File 2026-2027 (1).xlsx|88 / 0 / 0
20/11/2026, 2:00:11 pm|Moustache Hostel Tapovan, Rishikesh|Moustache Rishikesh Hostel Tapovan Detailed Working Sheet 2026-2027.xlsx|72 / 0 / 0
20/11/2026, 1:17:22 pm|Moustache Hostel Tapovan, Rishikesh|Moustache Rishikesh Hostel Tapovan Detailed Working Sheet 2026-2027.xlsx|72 / 0 / 0
20/11/2026, 11:04:37 am|Nainital Select|Moustache Select Nainital Master File 2026-2027.xlsx|96 / 0 / 0
16/11/2026, 5:55:15 pm|Moustache Luxuria Jim Corbett|Moustache Jim Corbett (20 Rooms) Master File 2026-2027 (1).xlsx|60 / 0 / 0
16/11/2026, 5:45:33 pm|Nainital Hostel|Moustache Nainital Hostel Detailed Working 2026-2027 (1).xlsx|84 / 0 / 0
16/11/2026, 5:38:21 pm|Jaipur Hostel|Moustache Jaipur Hostel Detailed Working Sheet 2026-2027 (1).xlsx|216 / 0 / 0
29/10/2026, 12:26:16 pm|Varanasi Hostel|Moustache Varanasi Hostel Detailed Working Sheet 2026-2027.xlsx|96 / 0 / 0
27/10/2026, 4:00:05 pm|Varanasi Hostel|Moustache Varanasi Hostel Detailed Working Sheet 2026-2027.xlsx|96 / 0 / 0
27/10/2026, 3:58:17 pm|Varanasi Hostel|Moustache Varanasi Hostel Detailed Working Sheet 2026-2027.xlsx|96 / 0 / 0
27/10/2026, 3:56:07 pm|Varanasi Hostel|Moustache Varanasi Hostel Detailed Working Sheet 2026-2027.xlsx|96 / 0 / 0
27/10/2026, 3:12:08 pm|Udaipur Luxuria|Moustache Udaipur Luxuria Detailed Working Sheet 2026-2027 (1).xlsx|60 / 0 / 0
27/10/2026, 2:49:44 pm|Moustache Luxuria Jim Corbett|Moustache Jim Corbett (20 Rooms) Master File 2026-2027.xlsx|60 / 0 / 0
27/10/2026, 2:46:53 pm|Moustache Camps Jaisalmer|Moustache Camps Jaisalmer Detailed Working Sheet 2026-2027.xlsx|60 / 0 / 0
27/10/2026, 2:42:08 pm|Nainital Hostel|Moustache Nainital Hostel Detailed Working 2026-2027.xlsx|84 / 0 / 0
21/10/2026, 12:20:38 pm|Jaipur Hostel|Moustache Jaipur Hostel Detailed Working Sheet 2026-2027-1.xlsx|216 / 0 / 0`).map(c => `<tr>${td(c[0])}${td('(email hidden)','mut')}${td(esc(c[1]))}${td(esc(c[2]),'wrap')}${tn(c[3])}${td('<span class="chip good">ok</span>')}</tr>`).join(''));
  const ALLP = 'Bhimtal Select|Bir Hostel|Daman Hostel|Delhi Cowork|Delhi Hostel|Gangtok Hostel|Goa Luxuria|Gokarna Luxuria|Head Office|Jaipur Hostel|Jaisalmer Hostel|Jawai Luxuria|Jodhpur Hostel|Khajuraho Hostel|Kings Abode Ranakpur|Koksar Luxuria|Lonavala Hostel|Manali Hostel|Manali Select|Mcleodganj Select|Moustache Camps Jaisalmer|Moustache Hostel Palolem|Moustache Hostel Tapovan, Rishikesh|Moustache Luxuria Jim Corbett|Mukteshwar Select|Mussoorie Select|Nainital Hostel|Nainital Select|Naukuchiatal Select|Pahalgam Hostel|Pushkar Hostel|Ranthambore|Rishikesh Luxuria|Rishikesh Riverside|Rishikesh Select|Rishikesh Select Mohanchatti|Sales B2C|Shoja Hostel|Sisodia Bagh|Srinagar Hostel|Srinagar Houseboat Select|Udaipur Hostel|Udaipur Luxuria|Udaipur Select Haridasji|Udaipur Verandah|Varanasi Hostel|Varanasi Luxuria'.split('|');
  const COVR = '144 96 144 0 228 72 288 144 0 432 156 84 144 168 264 144 192 240 180 192 120 48 72 120 144 264 168 184 144 144 180 96 144 48 96 144 0 144 144 96 72 288 120 168 144 192 192'.split(' ');
  const COVC = '120 120 120 0 120 120 120 120 0 120 65 60 90 120 120 120 108 120 120 120 120 60 60 113 120 120 108 104 120 120 66 65 60 64 69 64 0 120 120 120 120 65 120 65 120 120 120'.split(' ');
  fill('rvbu-cov', ALLP.map((p,i) => `<tr>${td(esc(p))}${tn(COVR[i], COVR[i] === '0' ? ' mut' : '')}${tn(COVC[i], COVC[i] === '0' ? ' mut' : '')}</tr>`).join(''));
  const LY = '0 40 6 0 96 34 46 0 0 0 7 14 6 0 0 54 76 89 8 12 0 0 0 0 5 95 7 55 49 59 8 4 16 0 4 6 0 59 0 0 0 12 5 0 53 8 67'.split(' ');
  fill('rvac-body', ALLP.map((p,i) => `<tr>${td(esc(p))}${tn(LY[i], LY[i] === '0' ? ' mut' : '')}</tr>`).join(''));

  /* Sync Status */
  const SY = lines(`Mussoorie Select|12:31:12 pm|2.0 s|25
Nainital Select|12:31:12 pm|3.3 s|22
Mcleodganj Select|12:31:09 pm|1.9 s|22
Udaipur Verandah|12:31:08 pm|2.6 s|25
Rishikesh Select|12:31:06 pm|2.0 s|22
Jaisalmer Hostel|12:31:05 pm|3.0 s|16
Delhi Hostel|12:31:04 pm|7.7 s|18
Goa Luxuria|12:31:01 pm|4.1 s|27
Udaipur Hostel|12:31:00 pm|5.4 s|24
Kings Abode Ranakpur|12:30:59 pm|1.4 s|23
Bir Hostel|12:30:56 pm|2.4 s|16
Shoja Hostel|12:30:56 pm|3.4 s|19
Jaipur Hostel|12:30:55 pm|8.7 s|24
Srinagar Hostel|12:30:53 pm|1.2 s|13
Jodhpur Hostel|12:30:52 pm|3.3 s|16
Pushkar Hostel|12:30:52 pm|3.4 s|14
Lonavala Hostel|12:30:51 pm|1.6 s|15
Koksar Luxuria|12:30:48 pm|3.0 s|23
Gangtok Hostel|12:30:48 pm|3.3 s|13
Jawai Luxuria|12:30:48 pm|2.3 s|24
Moustache Camps Jaisalmer|12:30:47 pm|585 ms|4
Manali Select|12:30:45 pm|2.4 s|20
Udaipur Luxuria|12:30:45 pm|2.1 s|18
Varanasi Luxuria|12:30:44 pm|3.3 s|20
Gokarna Luxuria|12:30:43 pm|1.3 s|13`);
  fill('rvsy-body', SY.map(c => `<tr data-p="${esc(c[0])}" data-s="ok">${td(esc(c[0]))}${td('<code>ezee_pmsaccount</code>')}${td('30/11/2026, ' + c[1])}${tn(c[2])}${tn(c[3])}${td('cron')}${td('<span class="chip good">ok</span>')}${td('-','mut')}</tr>`).join(''));
  $('#rvsy-p').insertAdjacentHTML('beforeend', [...SY.map(c => c[0])].sort().map(p => `<option>${esc(p)}</option>`).join(''));
  let syS = '';
  const syFilt = () => { const p = $('#rvsy-p').value; let n = 0;
    $('#rvsy-body').querySelectorAll('tr').forEach(r => { const on = (!p || r.dataset.p === p) && (!syS || r.dataset.s === syS); r.hidden = !on; n += on; });
    $('#rvsy-n').textContent = n + (n === 1 ? ' run' : ' runs'); $('#rvsy-none').hidden = !!n; $('#rvsy-body').closest('.tbl-wrap').hidden = !n; };
  $('#rvsy-p').addEventListener('change', syFilt); segs('rvsy-seg', s => { syS = s; syFilt(); });
  $('#rvsy-f').addEventListener('submit', e => e.preventDefault());

  /* Revenue Team: E66 = Employee 66, others 106-109 */
  const MEM = {C:'Employee 106', P:'Employee 107', S:'Employee 66', H:'Employee 108', V:'Employee 109'};
  const ASG = 'Bhimtal Select|C|C;Bir Hostel|H|H;Daman Hostel|H|H;Delhi Hostel|V|H;Gangtok Hostel|H|H;Goa Luxuria|V|H;Gokarna Luxuria|V|C;Jaipur Hostel|S|H;Jaisalmer Hostel|P|P;Jawai Luxuria|V|C;Jodhpur Hostel|P|P;Khajuraho Hostel|H|H;Kings Abode Ranakpur|S|H;Koksar Luxuria|V|P;Lonavala Hostel|V|P;Manali Hostel|S|H;Manali Select|H|H;Mcleodganj Select|V|P;Moustache Camps Jaisalmer|P|P;Moustache Hostel Palolem|-|-;Moustache Hostel Tapovan, Rishikesh|-|-;Moustache Luxuria Jim Corbett|S|P;Mukteshwar Select|C|C;Mussoorie Select|S|H;Nainital Hostel|S|H;Nainital Select|V|P;Naukuchiatal Select|C|C;Pahalgam Hostel|P|P;Pushkar Hostel|C|C;Ranthambore|C|C;Rishikesh Luxuria|-|-;Rishikesh Riverside|V|H;Rishikesh Select|S|P;Rishikesh Select Mohanchatti|P|P;Shoja Hostel|C|C;Sisodia Bagh|S|C;Srinagar Hostel|P|P;Srinagar Houseboat Select|P|P;Udaipur Hostel|C|C;Udaipur Luxuria|S|C;Udaipur Select Haridasji|P|P;Udaipur Verandah|S|C;Varanasi Hostel|H|H;Varanasi Luxuria|V|P'.split(';').map(x => x.split('|'));
  const opt = v => `<option value="-"${v === '-' ? ' selected' : ''}>Unassigned</option>` + Object.entries(MEM).map(([k,n]) => `<option value="${k}"${k === v ? ' selected' : ''}>${n}</option>`).join('');
  fill('rvtm-body', ASG.map(([p,r,o]) => `<tr>${td(esc(p))}<td><select aria-label="Revenue member for ${esc(p)}">${opt(r)}</select></td><td><select aria-label="OTA member for ${esc(p)}">${opt(o)}</select></td></tr>`).join(''));
  const tmCount = () => { const c = {}; Object.keys(MEM).forEach(k => c[k] = [0,0]); let nr = 0, no = 0;
    $('#rvtm-body').querySelectorAll('tr').forEach(tr => { const [a,b] = [...tr.querySelectorAll('select')].map(s => s.value); a === '-' ? nr++ : c[a][0]++; b === '-' ? no++ : c[b][1]++; });
    fill('rvtm-mem', Object.entries(MEM).map(([k,n]) => `<span class="chip blue nodot"><b>${n}</b> · ${c[k][0]} · ${c[k][1]}</span>`).join('') + '<label class="fld"><input aria-label="New team member name" placeholder="Name" id="rvtm-new"></label><button class="btn-ghost" type="button" id="rvtm-add">Add</button>');
    $('#rvtm-gap').textContent = `${nr} without revenue · ${no} without OTA`; };
  tmCount();
  $('#rvtm-body').addEventListener('change', e => { tmCount(); say('Assignment changed here only (mock).'); });
  $('#rvtm-mem').addEventListener('click', e => { if(e.target.id === 'rvtm-add') say('Adding a team member was not done on the live app, so it is not designed here.'); });

  /* Audit Log */
  const AL = lines(`2d ago · 28/11/2026, 6:15:07 pm|s|room_type_reconcile|5d975248
3d ago · 27/11/2026, 12:16:09 pm|s|room_type_reconcile|5d975248
23/11/2026, 10:27:43 am|e|budget_upload|0a00e595
23/11/2026, 6:15:50 am|s|room_type_reconcile|1ec4b9a9
22/11/2026, 6:15:18 am|s|room_type_reconcile|1ec4b9a9
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|2e77cfaf
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|7346ce88
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|f399a9e6
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|3696d6f6
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|e0ff7d5c
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|dd77ba53
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|f94070f4
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|c8faa106
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|56126a27
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|dccc37af
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|e4101fda
21/11/2026, 5:09:20 pm|e|room_total_from_room_types|9b9a1d76
21/11/2026, 5:08:10 pm|e|budget_upload|4e62e325
21/11/2026, 5:05:44 pm|e|budget_upload|4e62e325
21/11/2026, 3:40:58 pm|e|budget_upload|e4101fda
21/11/2026, 12:15:56 pm|s|room_type_reconcile|55e087f1
21/11/2026, 6:16:20 am|s|room_type_reconcile|dd77ba53
20/11/2026, 6:16:13 pm|s|room_type_reconcile|5e9b384c
20/11/2026, 6:15:34 pm|s|room_type_reconcile|dccc37af
20/11/2026, 2:00:11 pm|e|budget_upload|05e3e22f
20/11/2026, 1:17:22 pm|e|budget_upload|05e3e22f
20/11/2026, 11:04:38 am|e|budget_upload|e4101fda`);
  fill('rval-body', AL.map(c => `<tr data-a="${c[2]}" tabindex="0">${td(c[0])}${td(c[1] === 's' ? '<code>system:room-type-reconcile</code>' : '<span class="mut">(email hidden)</span>')}${td(`<code>${c[2]}</code>`)}${td(`property · <code>${c[3]}</code>`)}</tr>`).join(''));
  const alFilt = () => { const a = $('#rval-a').value; let n = 0; $('#rval-body').querySelectorAll('tr').forEach(r => { const on = !a || r.dataset.a === a; r.hidden = !on; n += on; }); $('#rval-n').textContent = n + ' changes'; };
  $('#rval-f').addEventListener('submit', e => { e.preventDefault(); alFilt(); });
  $('#rval-clr').addEventListener('click', () => { $('#rval-a').value = ''; alFilt(); });
  $('#rval-body').addEventListener('click', e => { if(e.target.closest('tr')) say('The change detail was not opened on the live app, so it is not designed here.'); });

  /* Property Settings */
  const ROOMS = '17 30 29 - 75 44 75 22 - 113 44 11 41 19 46 28 37 40 52 18 20 37 - 4 13 31 55 24 12 32 37 7 148 14 33 23 - 35 18 15 4 71 8 30 19 67 20'.split(' ');
  const LS = '12:16:09 pm|12:16:36 pm|12:15:29 pm|-|12:16:50 pm|12:16:02 pm|12:15:53 pm|12:15:23 pm|-|12:16:34 pm|12:15:13 pm|12:15:53 pm|12:16:04 pm|12:16:08 pm|12:16:34 pm|12:15:32 pm|12:16:18 pm|12:15:25 pm|12:15:58 pm|12:15:14 pm|12:15:19 pm|12:15:08 pm|-|12:16:13 pm|12:16:30 pm|12:15:40 pm|12/10/2026, 1:08:18 pm|12:16:28 pm|12:16:02 pm|12:15:34 pm|12:16:45 pm|12:15:49 pm|12/10/2026, 1:08:47 pm|12:16:10 pm|12:15:09 pm|12:16:26 pm|-|12:15:41 pm|12:15:43 pm|12:16:23 pm|12:15:17 pm|12:15:56 pm|12:15:26 pm|12:15:20 pm|12:15:16 pm|12:16:21 pm|12:15:31 pm'.split('|');
  fill('rvps-body', ALLP.map((p,i) => { const nc = ROOMS[i] === '-';
    return `<tr>${td(esc(p))}${tn(ROOMS[i])}${td(nc ? 'Apr (default)' : 'Month 4')}${td(nc ? '<span class="chip na">Not configured</span>' : '<span class="chip good">On</span>')}${td(LS[i], /\//.test(LS[i]) ? 'neg' : '')}</tr>`; }).join(''));
})();
