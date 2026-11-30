import re
p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()

a = s.index('<div class="idcard idc-back" id="idc-back" hidden>')
b = s.index('<div class="idc-foot">INDIA HOSTELS PVT LTD</div>', a)
b = s.index('</div>', b + 10) + len('</div>')
b = s.index('</div>', b) + len('</div>')  # close .idcard
old = s[a:b]
assert old.count('idc-back-t') == 1, old[:300]
logo = re.search(r'src="(data:image/[^"]+)"', old).group(1)

new = f'''<div class="idcard idc-back" id="idc-back" hidden>
                <div class="idb-head"><img class="idb-logo" src="{logo}" alt="Moustache"><b>MOUSTACHE ESCAPES</b><span>India Hostels Pvt Ltd</span><i></i></div>
                <div class="idb-terms"><h5>TERMS &amp; CONDITIONS</h5>
                  <ul>
                    <li>This card is the property of India Hostels Pvt Ltd and is non-transferable.</li>
                    <li>It must be worn and visible at all times while on company premises.</li>
                    <li>Report loss or theft to HR immediately; a replacement will be issued.</li>
                    <li>The card must be surrendered to HR on separation from the company.</li>
                    <li>Valid only while the holder is in active employment.</li>
                  </ul></div>
                <div class="idb-return"><small>IF FOUND, PLEASE RETURN TO</small><b>India Hostels Pvt Ltd</b><span>Moustache Headquarters, RIICO Kanta, C-8<br>Hans Vihar, RIICO Industrial Area, Mansarovar<br>Jaipur, Rajasthan 302020</span></div>
                <div class="idb-foot"><b>Uditi Parmar</b><span>IHPL1496</span></div>
              </div>'''
s = s[:a] + new + s[b:]

css = '''
/* ID card back */
.idc-back{border:1px solid #c9b48a;background:#fbf6ea}
.idb-head{display:flex;flex-direction:column;align-items:center;padding:10px 10px 0;text-align:center}
.idb-logo{width:46px;height:auto;filter:brightness(0);opacity:.85}
.idb-head b{margin-top:4px;font-size:10px;font-weight:700;color:#132a57;letter-spacing:.01em}
.idb-head span{font-size:7.5px;color:#7a6a4a}
.idb-head i{display:block;width:30px;height:2px;margin-top:4px;background:#b8955a;border-radius:2px}
.idb-terms{padding:7px 12px 0;flex:1}
.idb-terms h5{margin:0 0 3px;font-size:7.5px;font-weight:700;letter-spacing:.1em;color:#132a57}
.idb-terms ul{margin:0;padding-left:10px;display:flex;flex-direction:column;gap:2px}
.idb-terms li{font-size:6.6px;line-height:1.35;color:#1f2937}
.idb-terms li::marker{color:#b8955a}
.idb-return{margin:0 10px;padding:6px 0 7px;border-top:1px solid #e3d6b8;text-align:center;display:flex;flex-direction:column;gap:1px}
.idb-return small{font-size:6.5px;font-weight:700;letter-spacing:.08em;color:#7a6a4a}
.idb-return b{font-size:8.5px;font-weight:700;color:#132a57}
.idb-return span{font-size:6.3px;line-height:1.4;color:#374151}
.idb-foot{display:flex;justify-content:space-between;align-items:center;padding:6px 10px;background:#132a57;border-top:2px solid #b8955a}
.idb-foot b{font-size:8px;font-weight:700;color:#fff}
.idb-foot span{font-size:8px;font-weight:700;color:#d6bf8e}
/* quick links: label on one line */
.mp-ql > span:last-child{min-width:0}
.mp-ql b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
'''
s = s.replace('.chip.band-top{', css + '.chip.band-top{', 1)
open(p, 'w').write(s)
print('ok')
