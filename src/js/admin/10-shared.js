/** Helpers used by more than one module (kept in one place on purpose). */
RoseApp.module('admin/shared', function () {

function setItems(a){ITEMS=a;byId=Object.fromEntries(a.map(i=>[i.id,i]))}

function parseJson(t){try{const j=JSON.parse(t);return clean(Array.isArray(j)?j:j&&j.items)}catch(e){return null}}

function load(){let a=null;const own=LS.get('sweets_own');if(!SHOP.apiUrl&&own)a=parseJson(own);if(!a){const c=LS.get('sweets_cache');if(c)a=parseJson(c)}setItems(a||clean(SHOP.apiUrl?[]:BUNDLED_ITEMS))}

// ---------- http (Android bridge or browser fetch) ----------
function swRlOk(){try{var n=Date.now(),a=JSON.parse(localStorage.getItem('sw_rl')||'[]').filter(function(x){return n-x<3600000});if(a.length>=3||(a.length&&n-a[a.length-1]<300000))return false;a.push(n);localStorage.setItem('sw_rl',JSON.stringify(a));return true}catch(e){return false}}
function swRn(s){var m=/r(\d+)/.exec(String(s||''));return m?parseInt(m[1],10):0}

function swReload(){try{if(window.Native&&Native.uiReload){Native.uiReload();return}}catch(e){}location.reload()}
function verFill(){try{var e=document.getElementById('verl');if(!e)return;var i=window.Native&&Native.uiInfo?JSON.parse(Native.uiInfo()):null;e.textContent='واجهة المدير '+((document.querySelector('meta[name=swbuild]')||{}).content||'?')+(i?' · تطبيق '+i.shell:' · متصفح');e.onclick=function(){try{alert(i?('تطبيق '+i.shell+'\nواجهة معروضة: '+(i.shown||'?')+'\nواجهة محفوظة: '+(i.want||'?')+'\nطريقة: '+(i.mode||'?')+'\nآخر فحص: '+(i.diag||'لسه')):'مفتوح في المتصفح')}catch(x){}}}catch(e){}}

function onNative(id,t) {const f=pend[id];if(f){delete pend[id];f(t)}}

function http(method,url,body){return new Promise(res=>{if(window.Native&&Native.request){const id='r'+(++seq);pend[id]=res;try{Native.request(id,method,url,body||'')}catch(e){delete pend[id];res(null);return}setTimeout(function(){if(pend[id]){delete pend[id];res(null)}},20000)}else fetch(url,{method,body}).then(r=>r.text()).then(res).catch(()=>res(null))})}

function ndFix(o){try{if(o&&typeof o==='object'){for(var k in o){var v=o[k];if(typeof v==='string'&&/pass|pw|pin|^old|^new/i.test(k)){var c=v.replace(/[\u0660-\u0669]/g,function(d){return d.charCodeAt(0)-1632}).replace(/[\u06F0-\u06F9]/g,function(d){return d.charCodeAt(0)-1776});if(c!==v&&/^[0-9]{6}$/.test(c))o[k]=c}}}}catch(e){}return o}

function appMeta(t){try{const j=JSON.parse(t),m=j&&j.app;if(!m||typeof m!=='object')return null;const c=Number(m.code),id=String(m.id||'');if(!(c>=1&&c<1e6&&Math.floor(c)===c)||!/^[A-Za-z0-9_-]{20,60}$/.test(id))return null;return{code:c,id}}catch(e){return null}}

function updShow(){const b=$('updnew');if(!b)return;const cur=appCur();b.style.display=(APPMETA&&cur&&APPMETA.code>cur)?'block':'none'}

async function checkUpd(){const b=$('updbtn'),m=$('updmsg');b.disabled=true;m.textContent='بيتحقق...';let ok=false;try{ok=await refresh()}catch(e){}b.disabled=false;
m.textContent=ok?'الأصناف والأسعار محدّثة ✓':'مفيش اتصال بالنت دلوقتي. جرّب تاني.'}

function autoUi(){try{if(!(window.Native&&Native.uiRefresh))return;var n=Date.now(),l=Number(localStorage.getItem('sw_aui')||0);if(n-l<120000)return;localStorage.setItem('sw_aui',String(n));var id='r'+(++seq);pend[id]=function(x){try{var r=JSON.parse(x);if(r&&r.ok&&r.changed&&!(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))){if(swRlOk())swReload()}}catch(e){}};Native.uiRefresh(id);setTimeout(function(){delete pend[id]},40000)}catch(e){}}

function cxDraw(){const L=CXD.loy||{};$('cx_on').checked=!!L.on;$('cx_ppo').value=L.ppo||'';$('cx_rx').value=L.rx||'';$('cx_ry').value=L.ry||'';
const now=Date.now(),sl=(CXD.subs||[]).slice().sort((a,b)=>b.exp-a.exp);$('cx_sl').innerHTML=sl.length?sl.map(x=>`<div class="ow" style="display:block"><b>${esc(nmShow(x.n)||x.p)}</b> <small>${esc(x.p)}</small><small style="display:block;color:${x.exp>now?'#14451f':'#a00'}">${x.exp>now?'شغّال لحد ':'انتهى يوم '}${new Date(x.exp).toLocaleDateString('ar-EG-u-nu-latn')}</small><button onclick="cxSubDel('${esc(x.p)}')">إلغاء الاشتراك</button></div>`).join(''):'<div class="fine">مفيش مشتركين.</div>';
const rt=(CXD.rates||[]).slice().reverse();const avg=rt.length?Math.round(rt.reduce((s,x)=>s+x.s,0)/rt.length*10)/10:0;$('cx_ra').textContent=rt.length?'المتوسط: '+avg+' من 5 (آخر '+rt.length+' تقييم)':'لسه مفيش تقييمات.';
$('cx_rl').innerHTML=rt.map(x=>`<div class="ow" style="display:block"><b>${'★'.repeat(x.s)}${'☆'.repeat(5-x.s)}</b> <small>${esc(x.n||'')}${x.i?' · #'+esc(String(x.i).slice(0,6).toUpperCase()):''} · ${new Date(x.t).toLocaleDateString('ar-EG-u-nu-latn')}</small>${x.c?`<small style="display:block">${esc(x.c)}</small>`:''}</div>`).join('')}

function apkUrl(){return 'https:\x2f\x2fdrive.usercontent.google.com/download?id='+encodeURIComponent(APPMETA.id)+'&export=download&confirm=t'}

function apkFill(){try{var e=document.getElementById('apkv');if(!e)return;var i=window.Native&&Native.uiInfo?JSON.parse(Native.uiInfo()):null,c=appCur(),cur;if(c){cur='كود '+c}else if(i&&i.shell){cur='إصدار '+i.shell}else if(window.Native){cur='التطبيق مش بيرجّع رقم النسخة'}else{cur='إنت في المتصفح — نسخة التطبيق مش معروفة من هنا'}e.textContent='النسخة الحالية: '+cur+(i&&i.shell?(' (تطبيق '+i.shell+')'):'')+' · الأحدث: '+(APPMETA?('كود '+APPMETA.code):'لسه بيتحقق')}catch(x){}}

function swUpdSt(x){var m=document.getElementById('aupm');if(!m)return;var t={fail:'التحميل فشل. اتأكد من النت وجرّب تاني.',bad:'الملف مش سليم. جرّب تاني كمان شوية.',perm:'اسمح لـ Rose Sweets بتثبيت التطبيقات من الصفحة اللي هتفتح، وارجع واضغط تحميل تاني.',ready:'التحميل خلص. اضغط تثبيت.'};m.textContent=t[x]||(String(x).charAt(0)==='p'?'بيتحمّل... '+String(x).slice(1)+'%':String(x))}

function getApk(){if(APPMETA&&APPMETA.code>appCur())openUrl('https:\x2f\x2fdrive.usercontent.google.com/download?id='+encodeURIComponent(APPMETA.id)+'&export=download&confirm=t');return false}

function refresh(){if(!SHOP.apiUrl)return Promise.resolve(false);return apiGet().then(t=>{const a=t&&parseJson(t);if(!a)return false;LS.set('sweets_cache',t);APPMETA=appMeta(t);remote(a);updShow();refreshed=Date.now();return true})}

function remote(a){setItems(a)}
function setCat(i){if(i===cat)return;catH.push(cat);if(catH.length>40)catH.shift();cat=i}

function fq(n,u){n=Number(n);if(!isFinite(n))return String(n);if(!KG(u))return String(n);var w=Math.floor(n+1e-9),h=Math.abs(n-w-0.5)<1e-9;return ((w>0||!h)?String(w):'')+(h?'½':'')}

function fqs(n,u){return KG(u)?fq(n,u)+' كيلو':String(n)}

function waNum(p){p=String(p==null?'':p).replace(/[\u0660-\u0669]/g,function(d){return d.charCodeAt(0)-1632}).replace(/[\u06F0-\u06F9]/g,function(d){return d.charCodeAt(0)-1776}).replace(/\D/g,'');if(p.slice(0,2)==='00')p=p.slice(2);if(/^200\d{10}$/.test(p))p=p.slice(2).replace(/^0/,'20');if(/^20\d{10}$/.test(p))return p;if(/^0\d{10}$/.test(p))return '2'+p;if(/^1\d{9}$/.test(p))return '20'+p;return p}

// ---------- receipt ----------
function rcptHtml(o){const rows=o.lines.map(l=>{const p=(l.p!=null&&isFinite(l.p))?Number(l.p):null;return `<tr><td>${esc(l.n)}</td><td>${fqs(l.q,l.u)}${KG(l.u)?'':(l.u?' '+esc(l.u):'')}</td><td>${p!=null?p+' ج':'—'}</td><td>${p!=null?rd2(p*l.q)+' ج':'—'}</td></tr>`}).join('');const allP=o.lines.length&&o.lines.every(l=>l.p!=null&&isFinite(l.p));const tot=allP?rd2(o.lines.reduce((s,l)=>s+Number(l.p)*l.q,0)):null;const fee=(typeof o.fee==='number'&&isFinite(o.fee)&&o.fee>=0)?o.fee:null;const dp=(o.disc&&o.disc.pct>0)?Number(o.disc.pct):0,dsc=(tot!=null&&dp)?Math.round(tot*dp)/100:0;const pdv=(tot!=null&&Number(o.pd)>0)?Math.min(Number(o.pd),Math.max(0,tot-dsc)):0;const gt=(tot!=null&&fee!=null)?Math.round((tot-dsc-pdv+fee)*100)/100:(tot!=null?tot-dsc-pdv:tot);return `<div class="rhd"><b>${esc(SHOP.name)}</b><span>فاتورة طلب</span></div><div class="rmeta"><span>رقم الطلب: <b>#${esc(ref(o.id))}</b></span><span>${new Date(o.t).toLocaleString('ar-EG-u-nu-latn')}</span></div><div class="rmeta"><span>الاسم: ${esc(o.name||'')}</span><span>التليفون: ${esc(o.phone||'')}</span></div><div class="rmeta">${o.src?`<span>تم الإرسال عن طريق: <b>${o.src==='wa'?'واتساب':'تطبيق المحل'}</b></span>`:''}<span>الحالة: <b>${stTxt(o)}</b></span></div><table class="rt"><thead><tr><th>الصنف</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead><tbody>${rows}</tbody></table>${tot!=null?`<div class="rtot"><span>${fee!=null?'إجمالي الأصناف':'الإجمالي'}</span><span>${tot} ج</span></div>`:`<div class="rnote">الأسعار بتتأكد من المحل.</div>`}${dp?`<div class="rtot"><span>خصم ${dp}% (كود ${esc(o.disc.c)})</span><span>${tot!=null?'-'+dsc+' ج':''}</span></div>`:''}${dp&&tot!=null?`<div class="rtot"><span>بعد الخصم</span><span>${Math.round((tot-dsc)*100)/100} ج</span></div>`:''}${Number(o.pd)>0?`<div class="rtot"><span>خصم النقاط</span><span>-${tot!=null?pdv:Number(o.pd)} ج</span></div>`:''}${fee!=null?`<div class="rtot"><span>رسوم التوصيل${o.sub&&fee===0?' (اشتراك)':''}</span><span>${o.sub&&fee===0?'مجاني':fee+' ج'}</span></div>`:`<div class="rnote">رسوم التوصيل حسب المنطقة، والمحل بيأكدها معاك.</div>`}${gt!=null&&fee!=null?`<div class="rtot"><span>الإجمالي بالتوصيل</span><span>${gt} ج</span></div>`:''}${o.note?`<div class="rnote">ملاحظات: ${esc(o.note)}</div>`:''}${payStat(o,gt)}${payRcpt(o)}${promoBlk(o.promo||promoLoc(o))}<div class="rft">شكرًا لتعاملكم معانا</div>`}

function rcWa(){var o=rcCur;if(!o)return;openUrl('https:\x2f\x2fwa.me/'+waNum(o.phone)+'?text='+encodeURIComponent(rcText(o)))}

function rcCopy(btn){var o=rcCur;if(!o)return;var t=rcText(o),m=$('rcpm');function ok(){m.textContent='اتنسخ نص الفاتورة.'}try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){m.textContent='ماتنسخش'});return}}catch(e){}var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){m.textContent='ماتنسخش'}ta.remove()}

function payFrom(t){try{const j=JSON.parse(t),p=j&&j.pay;if(!p||typeof p!=='object')return null;const o={};if(typeof p.vf==='string'&&p.vf)o.vf=p.vf;if(typeof p.link==='string'&&p.link)o.link=p.link;if(typeof p.qr==='string'&&p.qr)o.qr=p.qr;if(p.pnow===false)o.pnow=false;if(p.pcod===false)o.pcod=false;return(o.vf||o.link||o.qr||o.pnow===false||o.pcod===false)?o:null}catch(e){return null}}

function payStat(o,tot){const st=o.pay&&o.pay.st,pm=o.pm;let txt='',cls='unpaid';
if(st==='paid'){txt='تم الدفع ✅';cls='paid'}
else if(st==='part'){const am=Number(o.pay.amt)||0;txt='دفع '+am+' ج'+(tot!=null&&tot>am?' · الباقي '+(tot-am)+' ج':'');cls='part'}
else if(st==='cust'){txt='في انتظار التأكيد';cls='part'}
else if(st==='rej'){txt='التحويل مرفوض';cls='unpaid'}
else if(pm==='cod')txt='الدفع عند الاستلام';
else txt='لم يتم الدفع';
return `<div class="rpay ${cls}">${txt}</div>`}

function payRcpt(o){const p=PAYINFO;if(!p||(o&&o.pm==='cod'))return '';if(o&&o.pay&&o.pay.st==='cust'&&o.pay.ref)return '<div class="rpayinfo"><span>مرجع الدفع: '+esc(String(o.pay.ref))+'</span></div>';return `<div class="rpayinfo"><b>طرق الدفع:</b>${p.vf?`<span>فودافون كاش: <b dir="ltr">${esc(p.vf)}</b></span>`:''}${p.link?`<span><a href="${esc(p.link)}">لينك الدفع</a></span>`:''}${p.qr?`<img class="rqr" src="${esc(p.qr)}" alt="QR الدفع">`:''}</div>`}

function rcptOpen(id){const o=ordData[id];if(!o)return;if(navSt[navSt.length-1]!=='rcpt')navPush('rcpt');rcCur=o;$('rcpm').textContent='';$('rcptb').innerHTML=rcptHtml(o);$('rcpt').classList.add('show')}

async function payLoad(){if(!SHOP.apiUrl)return;const t=await apiGet();const p=t&&payFrom(t);if(p)PAYINFO=p}

function fbEsc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]})}

async function fbBadge(){try{var r=await apiPost({action:'fblist',token:tok()});if(!r||!r.ok)return;var b=$('fb_badge');if(!b)return;if(r.unread>0){b.style.display='inline-block';b.textContent=String(r.unread)}else{b.style.display='none';b.textContent=''}}catch(e){}}

function fbDraw(){var box=$('fb_list');if(!box)return;var un=FBL.filter(function(x){return !x.r}).length;var u=$('fb_un');if(u)u.textContent=un?('مقروء منها '+(FBL.length-un)+' · جديد '+un):('الكل مقروء ('+FBL.length+')');
 if(!FBL.length){box.innerHTML='<div class="note">مفيش رسايل لسه.</div>';fbBadge();return}
 var h='';FBL.forEach(function(x,i){var d=x.t?new Date(x.t):null;var ds=d?d.toLocaleDateString('ar-EG-u-nu-latn')+' '+d.toLocaleTimeString('ar-EG-u-nu-latn',{hour:'2-digit',minute:'2-digit'}):'';
  h+='<div class="sc" style="'+(x.r?'opacity:.62':'')+'">'
   +'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>'+fbEsc(x.n||'عميل')+'</b>'+(x.r?'<span class="fine">مقروء</span>':'<span style="background:#B0285A;color:#fff;border-radius:9px;padding:1px 8px;font-size:12px">جديد</span>')+'</div>'
   +(x.ph?'<div class="fine">'+fbEsc(x.ph)+'</div>':'')
   +'<div style="white-space:pre-wrap;margin:6px 0;line-height:1.6">'+fbEsc(x.txt)+'</div>'
   +'<div class="fine">'+ds+'</div>'
   +'<div style="display:flex;gap:8px;margin-top:8px">'
   +(x.r?'':'<button class="btn sec" style="width:auto;font-size:13px;padding:6px 12px" onclick="fbMark('+i+')">تعليم كمقروء</button>')
   +'<button class="btn sec" style="width:auto;font-size:13px;padding:6px 12px;color:#a00" onclick="fbDel('+i+')">حذف</button>'
   +'</div></div>'});
 box.innerHTML=h;fbBadge()}

function annDraw(){const box=$('ann_list');box.innerHTML='';ANNL.forEach(function(t,i){const r=document.createElement('div');r.style.cssText='display:flex;gap:6px;margin:6px 0;align-items:flex-start';const ta=document.createElement('textarea');ta.rows=2;ta.maxLength=300;ta.value=t;ta.style.flex='1';ta.oninput=function(){ANNL[i]=ta.value};const d=document.createElement('button');d.className='btn sec';d.style.cssText='width:auto;margin:0;padding:8px 12px';d.textContent='حذف';d.onclick=function(){ANNL.splice(i,1);annDraw()};r.appendChild(ta);r.appendChild(d);box.appendChild(r)});$('ann_cnt').textContent='('+ANNL.length+' من 10)';const full=ANNL.length>=10;$('ann_add').disabled=full;$('ann_msg').textContent=full?'وصلت للحد الأقصى (10 إعلانات). امسح إعلان عشان تضيف واحد جديد.':''}

function socDraw2(){const box=$('soc_list');box.innerHTML='';SOCL.forEach(function(x,i){const r=document.createElement('div');r.style.cssText='display:flex;gap:6px;margin:6px 0;align-items:center';const s=document.createElement('select');s.innerHTML="<option value=\"facebook\">فيسبوك</option><option value=\"whatsapp\">واتساب</option><option value=\"instagram\">إنستجرام</option><option value=\"tiktok\">تيك توك</option><option value=\"youtube\">يوتيوب</option><option value=\"x\">إكس (تويتر)</option><option value=\"telegram\">تليجرام</option><option value=\"snapchat\">سناب شات</option>";s.value=x.p;s.style.cssText='flex:0 0 105px;padding:8px';s.onchange=function(){SOCL[i].p=s.value};const t=document.createElement('input');t.type='text';t.dir='ltr';t.placeholder='https:\x2f\x2f...';t.value=x.u;t.maxLength=300;t.style.flex='1';t.oninput=function(){SOCL[i].u=t.value};const d=document.createElement('button');d.className='btn sec';d.style.cssText='width:auto;margin:0;padding:8px 12px';d.textContent='حذف';d.onclick=function(){SOCL.splice(i,1);socDraw2()};r.appendChild(s);r.appendChild(t);r.appendChild(d);box.appendChild(r)});$('soc_cnt').textContent='('+SOCL.length+' من 12)';$('soc_add').disabled=SOCL.length>=12}

async function socOpen(){const t=SHOP.apiUrl?await apiGet():null;SOCL=[];try{const j=t&&JSON.parse(t);if(j&&Array.isArray(j.social))SOCL=j.social.map(function(x){return{p:x.p,u:x.u}})}catch(e){}socDraw2()}

function settGet(){try{return JSON.parse(LS.get('sweets_sett')||'{}')}catch(e){return{}}}

function beep(){try{const c=new (window.AudioContext||window.webkitAudioContext)();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=880;g.gain.value=.2;o.start();setTimeout(()=>{o.stop();c.close()},400)}catch(e){}}

function payTxt(p){if(!p||!p.st)return '';return p.st==='paid'?'تم الدفع ✅':p.st==='part'?'دفع '+(Number(p.amt)||0)+' ج':p.st==='cust'?'تحويل مسجل: في انتظار تأكيدك':p.st==='rej'?'التحويل مرفوض ✕':'لم يتم الدفع'}

function trkUi(m){var b=document.getElementById('trkbar');if(!TRK.id){if(b)b.style.display='none';return}if(!b){b=document.createElement('div');b.id='trkbar';b.style.cssText='position:fixed;left:8px;right:8px;bottom:78px;z-index:9999;background:#14451f;color:#fff;border-radius:12px;padding:10px 12px;font-size:14px;display:flex;gap:8px;align-items:center;justify-content:space-between';b.innerHTML='<span id="trkmsg"></span><button onclick="trkStop()" style="padding:6px 12px">وقف</button>';document.body.appendChild(b)}b.style.display='flex';document.getElementById('trkmsg').textContent='📍 '+m}

function trkNatPoll(){if(!TRK.id||!TRK.nat)return;try{var s=JSON.parse(Native.trkStat());if(s.state==='off'&&s.n>0||s.state==='off'&&Date.now()-(TRK.t0||0)>20000){trkStop();ordOpen();return}
if(s.state==='err'){trkUi(s.err==='off'?'شغّل الـ GPS في الموبايل':s.err==='denied'?'الموقع مرفوض. فعّل الموقع من إعدادات الجهاز/المتصفح':'مش قادر يحدد الموقع');return}
if(s.n>0)trkUi('بيبث موقعك للعميل ✅ ('+s.n+') حتى والشاشة مقفولة');else trkUi(s.state==='retry'?'مفيش نت، هيحاول تاني':'بيدوّر على موقعك...')}catch(e){}}

function trkFix(p){if(!TRK.id)return;var n=Date.now();if(n-TRK.last<20000)return;TRK.last=n;
apiPost({action:'trkpos',token:tok()||stok(),id:TRK.id,la:p.coords.latitude,ln:p.coords.longitude,ac:p.coords.accuracy}).then(function(r){if(!TRK.id)return;if(r&&r.ok){TRK.n++;trkUi('بيبث موقعك للعميل ✅ ('+TRK.n+') آخر إرسال '+new Date().toLocaleTimeString('ar-EG-u-nu-latn'))}else if(r&&r.error==='nostart'){trkStop();ordOpen()}else trkUi('مفيش نت، هيحاول تاني')})}

function trkErr(e){trkUi(e&&e.code===1?'الموقع مرفوض. فعّل الموقع للمتصفح: دوس 🔒 جنب العنوان ← الموقع ← سماح، وبعدين جرّب تاني':'مش قادر يحدد الموقع. شغّل GPS وسيب الشاشة مفتوحة')}

function dlvPick(list){return new Promise(function(res){var w=document.createElement('div');w.style.cssText='position:fixed;inset:0;background:#0006;z-index:9999;display:flex;align-items:flex-end';var s=document.createElement('div');s.style.cssText='background:#fff;width:100%;max-height:70vh;overflow:auto;border-radius:16px 16px 0 0;padding:14px';var hh=document.createElement('h3');hh.style.cssText='margin:0 0 8px';hh.textContent='اختار المندوب';s.appendChild(hh);list.forEach(function(c){var b=document.createElement('button');b.className='btn';b.style.marginTop='8px';b.textContent=c.name+(c.phone?' · '+c.phone:'');b.onclick=function(){document.body.removeChild(w);res(c.id)};s.appendChild(b)});var xx=document.createElement('button');xx.className='btn sec';xx.style.marginTop='10px';xx.textContent='إلغاء';xx.onclick=function(){document.body.removeChild(w);res('')};s.appendChild(xx);w.appendChild(s);document.body.appendChild(w)})}

async function dlvLoad(){var b=$('dv_l');if(!b)return;b.textContent='جاري التحميل...';var r=await apiPost({action:'courierlist',token:tok()});if(!r||!r.ok){b.textContent=r&&r.error==='scope'?'ده للمدير بس':'مقدرتش أحمّل';return}if(!r.list.length){b.innerHTML='<div class="fine">مفيش مناديب لسه. ضيف أول مندوب فوق.</div>';return}b.innerHTML=r.list.map(function(c){return '<div class="strow" style="display:block;text-align:right"><b>'+esc(c.name)+'</b>'+(c.on?'':' <small style="color:#a00">موقوف</small>')+'<br><small style="direction:ltr;display:inline-block;font-size:16px">'+esc(c.code)+'</small>'+(c.phone?' · <small style="direction:ltr;display:inline-block">'+esc(c.phone)+'</small>':'')+'<br><button class="btn sec" style="margin-top:6px" onclick="dlvSet(\''+c.id+'\','+(!c.on)+')">'+(c.on?'إيقاف المندوب':'تشغيل المندوب')+'</button></div>'}).join('');try{var _rw=b.querySelectorAll('.strow'),_ls=r.list||[];for(var _i=0;_i<_rw.length&&_i<_ls.length;_i++){(function(_row,_id){var _bb=document.createElement('button');_bb.type='button';_bb.className='btn sec';_bb.style.cssText='margin-top:6px;margin-right:6px;background:#a00;border-color:#a00;color:#fff';_bb.textContent='حذف المندوب';_bb.onclick=function(){dlvDel(_id)};_row.appendChild(_bb)})(_rw[_i],_ls[_i].id)}}catch(e){}}

async function dlvDel(id){if(!confirm('متأكد إنك عايز تحذف المندوب نهائيًا؟'))return;var r=await apiPost({action:'courierdel',token:tok(),id:id});if(r&&r.ok){dlvLoad()}else{var m=$('dv_m');if(m)m.textContent='مقدرتش أحذف. جرّب تاني'}}

function shopWa(){openUrl('https:\x2f\x2fwa.me/'+waNum(SHOP.whatsapp))}

function __sessExp(){try{window.__sess=1;var sn={};[].slice.call(document.querySelectorAll('input,textarea,select')).forEach(function(e){if(e.id&&e.value&&e.type!=='password')sn[e.id]=e.value});window.__sessSnap=sn;setTimeout(function(){var m=document.getElementById('pinerr');if(m){m.textContent='انتهت الجلسة، ادخل تاني';m.style.color='#b00'}},30)}catch(e){}}

function __sessRestore(){try{var sn=window.__sessSnap||{};Object.keys(sn).forEach(function(k){var e=document.getElementById(k);if(e&&!e.value)e.value=sn[k]});window.__sessSnap=null;window.__sess=0}catch(e){}}

async function bioLogin0(){let r;const pre=sessionStorage.getItem('sw_bt');if(pre){sessionStorage.removeItem('sw_bt');r={ok:1,t:pre}}else r=await bioCall('bioUnlock');if(r&&r.ok&&r.t){TOKM=r.t;const a=await apiPost({action:'auth',token:TOKM});if(a&&a.ok){ownerPin='token';ownRender();page('own');return}if(a&&a.error==='auth'){TOKM=null;await bioCall('bioOff');pinOpen2();$('pinerr').textContent='الجلسة انتهت، اكتب كلمة السر وفعّل البصمة تاني';return}TOKM=null;pinOpen2();$('pinerr').textContent='مفيش اتصال بالإنترنت';return}if(r&&r.e==='invalid'){await bioCall('bioOff');pinOpen2();$('pinerr').textContent='بصمات الموبايل اتغيرت، اكتب كلمة السر وفعّل البصمة تاني';return}pinOpen2()}

function pickOpen(){page('pick')}

function pinOpen(){$('pinv').value='';$('pinerr').textContent='';
if(/[?&]acl=1/.test(window.__S)&&!window.__pk){window.__pk=1;window.__pickd=1;pickOpen();return}
if(SHOP.apiUrl&&tok()){try{$('pinerr').style.color='#7a5565';$('pinerr').textContent='بندخل على حسابك...'}catch(e){}}else{pinOpen2()}
try{pinBoot()}catch(e){}
}

async function pinBoot(){
if(SHOP.apiUrl){try{const t0=await apiGet();const j0=t0&&JSON.parse(t0);if(j0&&j0.setup===false){page('setup');return}}catch(e){}}
if(!window.__pk&&SHOP.apiUrl&&!tok()&&stok()){ordOpen();page('ord');return}
if(SHOP.apiUrl&&!tok()&&bioState()==='on'&&!window.__bAuto){window.__bAuto=1;bioLogin();return}
if(SHOP.apiUrl&&!tok()&&stok()){ordOpen();page('ord');return}
if(SHOP.apiUrl&&tok()){apiPost({action:'auth',token:tok()}).then(r=>{if(r&&r.ok){ownerPin='token';ownRender();page('own')}else if(r&&r.error==='auth'){TOKM=null;LS.del('sweets_tok');try{__sessExp()}catch(e){}pinOpen2()}else{pinOpen2();$('pinerr').textContent='مفيش اتصال بالإنترنت'}}).catch(function(){pinOpen2()})}
}

function pinOpen2(){staffMode=false;try{$('pinerr').style.color='#a00'}catch(e){}$('pint').textContent='دخول المدير';$('pinsw').style.display='inline';$('pinstaff').textContent='دخول الموظفين (الطلبات بس)';$('pinlbl').firstChild.textContent='كلمة السر';pinShow(false);$('pinbio').style.display=bioState()==='on'?'block':'none';
if(pairMode)pinSwitch();$('pinmode').textContent=SHOP.apiUrl?'اكتب كلمة سر إدارة المحل. لو لسه ماعملتهاش، استخدم كود الربط. التعديلات بتتحفظ للكل.':LS.get('sweets_pin')?'وضع تجريبي محلي: التعديلات على الموبايل ده بس ومش هتوصل للعملاء.':'وضع تجريبي محلي: اختار رقم سري (4 أرقام أو أكتر) للموبايل ده. التعديلات هنا مش هتوصل للعملاء.';
$('pinmode').className='note warn';page('pin')}
function _pinBind(){try{var bs=document.getElementsByTagName(String.fromCharCode(98,117,116,116,111,110)),oc=String.fromCharCode(111,110,99,108,105,99,107),p1=String.fromCharCode(112,105,110,71,111),p2=p1+String.fromCharCode(50);for(var i=0;i<bs.length;i++){var h=bs[i].getAttribute(oc);if(!h)continue;if(h.indexOf(p2)>=0)bs[i].onclick=pinGo2;else if(h.indexOf(p1)>=0)bs[i].onclick=pinGo;}}catch(e){}}

function offerBio(){try{if(bioState()!=='avail'||LS.get('sweets_bo')||$('bioOffer'))return;const n=$('ownmode');if(!n)return;const d=document.createElement('div');d.id='bioOffer';d.className='note';d.innerHTML='تحب تفتح الإدارة بالوش أو البصمة بدل كلمة السر؟ <button class="btn" style="margin-top:8px" onclick="offerGo()">أيوه، فعّل</button> <a href="#" onclick="LS.set(\'sweets_bo\',\'1\');$(\'bioOffer\').remove();return false">لا، شكرًا</a>';n.parentNode.insertBefore(d,n)}catch(e){}}

function swGo(){try{sessionStorage.setItem('sw_go','ord')}catch(e){}if(TOKM||LS.get('sweets_tok')||LS.get('sweets_stok')){sessionStorage.removeItem('sw_go');ordOpen();page('ord')}}

function unavRender(){var L=$('unavlist'),m=$('unavmsg'),b=$('unavsave');if(!L)return;var a=unavItems();if(!a.length){L.innerHTML='<p class="fine">كل الأصناف متاحة للطلب دلوقتي ✓</p>';if(b)b.style.display='none';if(m)m.textContent='';return}
L.innerHTML=a.map(function(i){return '<label class="urow"><input type="checkbox" data-id="'+esc(i.id)+'" onchange="unavCount()"><span class="t"><b>'+esc(i.name)+'</b><small>'+esc(i.category)+' · '+(pv(i)?esc(price(i)):'')+'</small></span></label>'}).join('')+'<button class="btn sec" style="margin-top:4px" onclick="unavAll()">تحديد الكل</button>';
if(b)b.style.display='block';if(m)m.textContent='';unavCount()}

function unavTicked(){return [].slice.call(document.querySelectorAll('#unavlist input[type=checkbox]')).filter(function(c){return c.checked}).map(function(c){return c.getAttribute('data-id')})}

function thumbs(){$('e_ph').innerHTML=draft.photos.map((p,k)=>`<div class="th"><img src="${esc(p)}" alt=""><b onclick="rmPh(${k})">×</b>${k==0?'<i>أساسية</i>':`<u onclick="mainPh(${k})">أساسية</u>`}</div>`).join('')||'<span class="fine">مفيش صور لسه</span>'}

function shrink(file){return new Promise((res,rej)=>{if(String(file.type||'image/').indexOf('image/')!==0)return rej(new Error('type'));const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const m=900,s=Math.min(1,m/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.8))};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('img'))};im.src=u})}

async function addFiles(files){const msg=$('e_msg');let ok=0,bad=0;
let full=0;for(const f of files){if(draft.photos.length>=SHOP.maxPhotos){full=1;break}
try{const d=await shrink(f);let url=d;
if(SHOP.apiUrl){msg.textContent='جاري رفع الصورة...';const r=await apiPost({action:'upload',token:tok(),name:(draft.id||'new')+'.jpg',data:d.split(',')[1]});if(!r||!r.ok||!/^https:\/\//.test(r.url||'')){bad++;continue}url=r.url}
draft.photos.push(url);ok++}catch(e){bad++}}
thumbs();msg.textContent=(ok?'اتضافت '+ok+' صورة. ':'')+(bad?bad+' صورة فشلت. ':'')+(full?'الحد الأقصى '+SHOP.maxPhotos+' صورة للصنف. ':'')}

async function persist(items){if(SHOP.apiUrl){const r=await apiPost({action:'draftsave',token:tok(),items});if(!r)return 'مفيش اتصال بالإنترنت. جرّب تاني.';if(!r.ok)return r.error==='auth'?'الجلسة انتهت. اقفل الإدارة وادخل تاني بكلمة السر.':r.error==='wait'?'استنى '+(r.retry||60)+' ثانية وجرّب تاني.':'فشل الحفظ على السيرفر. جرّب تاني.';LS.set('sweets_cache',JSON.stringify({items}));setItems(items);if(window.draftRefresh)try{draftRefresh()}catch(e){};return ''}
const ok=LS.set('sweets_own',JSON.stringify({items}));if(!ok)return 'مساحة التخزين على الموبايل امتلت. قلّل الصور.';setItems(items);return ''}

function aShow(id,b){pwEye(id,b)}

async function custLoad(){const b=$('clbox');if(!b)return;if(!SHOP.apiUrl||!tok()){b.style.display='none';return}b.style.display='block';b.textContent='جاري تحميل المسجلين...';const r=await apiPost({action:'custlist',token:tok()});if(!r||!r.ok){b.style.display='none';return}window.__CL=r.list||[];let h='<div class="strow"><span>إجمالي المسجلين</span><b>'+r.total+'</b></div>';window.__CL.forEach(function(u){var stx=u.st==='blocked'?' · <small style="color:#a00">محظور</small>':(u.st==='suspended'?' · <small style="color:#a00">موقوف</small>':(u.st==='pending'?' · <small style="color:#a00">مستني التفعيل</small>':''));h+='<div class="strow" style="display:block;text-align:right;position:relative"><b style="direction:ltr;display:inline-block">'+esc(u.phone)+'</b>'+(nmShow(u.name)!=='بدون اسم'?' · <small>'+esc(nmShow(u.name))+'</small>':'')+stx+'<button onclick="custMenu(this,\''+u.phone+'\')" style="position:absolute;left:4px;top:4px;background:none;border:0;font-size:18px;cursor:pointer;color:#8f1d49;padding:2px 8px">⋮</button><br><small>'+esc(u.email||'-')+'</small><br><small>'+(u.t?new Date(u.t).toLocaleString('ar-EG-u-nu-latn'):'-')+' · '+(u.active?'مفعّل':'مستني التفعيل')+'</small></div>'});b.innerHTML=h}

function custMenuClose(){var mm=document.getElementById('cmenu');if(mm){if(mm.__hx){document.removeEventListener('click',mm.__hx)}mm.remove()}}

async function statsLoad(){const b=$('stbox');if(!b)return;if(!SHOP.apiUrl||!tok()){b.style.display='none';return}b.style.display='block';b.textContent='جاري تحميل الإحصائيات...';const r=await apiPost({action:'stats',token:tok()});if(!r||!r.ok){b.textContent='الإحصائيات مش متاحة دلوقتي.';return}b.innerHTML='<div class="strow"><span>الزيارات النهاردة</span><b>'+r.today.v+'</b></div>'+'<div class="strow"><span>الزيارات آخر 7 أيام</span><b>'+r.week.v+'</b></div>'+'<div class="strow"><span>أجهزة فتحت التطبيق (تثبيت واستخدام)</span><b>'+r.devTotal+'</b></div>'+'<div class="strow"><span>إجمالي الطلبات</span><b>'+r.ordersTotal+'</b></div>'+'<div class="strow"><span>طلبات مفتوحة دلوقتي</span><b>'+r.ordersOpen+'</b></div>'+'<div class="strow"><span>عملاء فريدين بالتليفون</span><b>'+r.custTotal+'</b></div>';
let h='';
if(r.dlist&&r.dlist.length){h+='<div class="strow" style="margin-top:10px"><span><b>الزيارات اليومية</b></span></div>';const dn=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];r.dlist.forEach((x,i)=>{const dt=new Date(x.d+'T12:00:00');const lbl=i===0?'النهاردة':(i===1?'أمبارح':dn[dt.getDay()]+' '+dt.getDate()+'/'+(dt.getMonth()+1));h+='<div class="strow"><span>'+lbl+'</span><b>'+x.v+' زيارة · '+x.u+' جهاز</b></div>'})}
h+='<div class="strow" style="margin-top:10px"><span><b>العملاء (من الطلبات المحفوظة حاليًا)</b></span></div>';
if(r.custs&&r.custs.length){h+='<button class="btn sec" style="margin:4px 0 8px;font-size:13px;padding:6px 10px;width:auto" onclick="custCopy()">نسخ قائمة العملاء</button>';r.custs.forEach(c=>{h+='<div class="strow"><span>'+esc(nmShow(c.name))+' · '+esc(c.phone)+'</span><b>'+c.n+' · '+new Date(c.last).toLocaleDateString('ar-EG-u-nu-latn')+'</b></div>'})}else{h+='<div class="strow"><span>مفيش طلبات لسه</span></div>'}
window._custs=r.custs||[];if(r.rates){h+='<div class="strow" style="margin-top:10px"><span><b>تقييم العملاء</b></span><b>'+(r.rates.n?('★ '+r.rates.avg+' ('+r.rates.n+')'):'لسه مفيش')+'</b></div>';(r.rates.list||[]).forEach(x=>{h+='<div class="strow"><span>'+'★'.repeat(x.s)+(x.c?' · '+esc(x.c):'')+'</span><b>'+new Date(x.t).toLocaleDateString('ar-EG-u-nu-latn')+'</b></div>'})}
h+=(r.since?'<p class="fine">العدّ بدأ من '+new Date(r.since).toLocaleDateString('ar-EG-u-nu-latn')+'</p>':'')+'<button class="clr" onclick="statsReset()">تصفير الإحصائيات</button>';b.innerHTML+=h}

function dkGet(){var k=LS.get('sweets_dk');if(!k||k.length<24){var a=new Uint8Array(20);try{crypto.getRandomValues(a)}catch(e){for(var i=0;i<20;i++)a[i]=Math.random()*256}k=Array.prototype.map.call(a,function(x){return ('0'+x.toString(16)).slice(-2)}).join('');LS.set('sweets_dk',k)}return k}

function aLoginOk(r){LS.set('sweets_stok',r.token);$('a_pw').value='';$('a_code').value='';$('a_codebox').style.display='none';ordOpen();page('ord')}

function cShow(ok,who){const b=$('c_code');if(!ok){b.style.display='none';$('c_err').textContent='مقدرتش أبعت كود التفعيل. جرّب تاني.';return}b.style.display='block';b.scrollIntoView({block:'center'});b.textContent='اتبعت كود التفعيل على إيميلك'+(who?' لتفعيل حساب '+who:'')+' (صالح 24 ساعة). افتح إيميلك واكتب الكود تحت اسم الشخص عشان يتفعّل.'}

function cFocusPend(em){try{var rows=document.querySelectorAll('#c_list .urow');for(var i=0;i<rows.length;i++){if(rows[i].textContent.toLowerCase().indexOf(String(em).toLowerCase())>=0){var inp=rows[i].querySelector('input[id^=ca_]');if(inp){inp.scrollIntoView({block:'center'});inp.focus();return true}}}}catch(x){}return false}

async function cAdd0(){const n=$('c_name').value.trim(),e=$('c_em').value.trim(),p=$('c_pw').value;$('c_err').textContent='';$('c_code').style.display='none';const r=await apiPost({action:'acctadd',token:tok(),name:n,email:e,password:p,role:$('c_role').value});
if(r&&r.ok){$('c_name').value='';$('c_em').value='';$('c_pw').value='';await acmOpen();cShow(r.pending,n);setTimeout(function(){cFocusPend(e)},300)}
else if(r&&r.error==='dup'){const l=await apiPost({action:'acctlist',token:tok()});const em=e.toLowerCase();const u=(l&&l.ok&&l.users||[]).find(function(x){return String(x.email).toLowerCase()===em});
 if(u&&u.st==='pending'){await acmOpen();$('c_err').textContent='الإيميل ده مستني التفعيل بالفعل. الصق الكود تحت اسمه في القائمة، أو اضغط «كود جديد».';setTimeout(function(){cFocusPend(e)},300)}
 else if(u){$('c_err').textContent='الإيميل ده متسجل ومفعّل قبل كده.'}else{$('c_err').textContent=aerr(r)}}
else{$('c_err').textContent=aerr(r);$('c_err').scrollIntoView({block:'center'})}}

async function cAct0(id){const c=$('ca_'+id).value.trim();if(!c){$('c_err').textContent='اكتب كود التفعيل الأول';return}const r=await apiPost({action:'acctactivate',token:tok(),id:id,code:c});if(r&&r.ok)acmOpen();else{$('c_err').textContent=aerr(r);$('c_err').scrollIntoView({block:'center'})}}

function navPush(x){navSt.push(x);try{history.pushState({},'')}catch(e){}}

function navDrop(x){var i=navSt.lastIndexOf(x);if(i<0)return;navSt.splice(i,1);if(i===navSt.length){navSup++;try{history.back()}catch(e){}}}

function navPage(p){if(p==='pin'||p==='own'){var n=navSt.length;navSt.length=0;if(n){navSup++;try{history.go(-n)}catch(e){}}return}if(navSt[navSt.length-1]===p)return;var i=navSt.lastIndexOf(p);if(i>=0){var k=navSt.length-1-i;navSt.length=i+1;navSup++;try{history.go(-k)}catch(e){}}else navPush(p)}
function cartRoute(){var n=0;function go(){try{if(typeof show==='function'){show(true);return}try{var _u=shopHome();location.href=_u+(_u.indexOf('?')<0?'?':'&')+'go=cart';return}catch(e){}}catch(e){}if(++n<25)setTimeout(go,200)}go()}

function dtStr(ms){if(!ms)return'';var d=new Date(ms),p=function(n){return String(n).padStart(2,'0')};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())}

function dtMs(v){if(!v)return 0;var t=new Date(v+'T23:59:59').getTime();return isFinite(t)?t:0}

function offDraw(){var L=$('offl');L.innerHTML='';OFFL.forEach(function(x,i){var d=document.createElement('div');d.className='sc';d.innerHTML='<label>العنوان<input type="text" maxlength="60" value="'+esc(x.t||'')+'" oninput="OFFL['+i+'].t=this.value"></label><label>التفاصيل<textarea rows="2" maxlength="300" oninput="OFFL['+i+'].x=this.value">'+esc(x.x||'')+'</textarea></label><label>ينتهي في (اختياري)<input type="date" value="'+dtStr(x.exp)+'" onchange="OFFL['+i+'].exp=dtMs(this.value)"></label><label>صورة العرض (اختياري)<input type="file" onchange="offImg('+i+',this)"><small class="fine" style="display:block;margin-top:4px">لو الاختيار علّق على «جارٍ تحضير الوسائط»، اقفله وجرّب اللي تحته.</small><input type="file" accept="image/*" onchange="offImg('+i+',this)" style="margin-top:6px"><small class="fine" style="display:block;margin-top:2px">ده بيفتح معرض الصور.</small></label>'+(x.img?'<div style="display:flex;align-items:center;gap:8px;margin:2px 0 8px"><img src="'+esc(x.img)+'" alt="" style="width:88px;height:58px;object-fit:cover;border-radius:8px;border:1px solid #e6ebf5"><button class="btn sec" style="flex:0 0 auto;width:auto;padding:6px 12px;font-size:12.5px" onclick="OFFL['+i+'].img=\'\';offDraw()">شيل الصورة</button></div>':'<p class="fine" style="margin:0 0 8px">لو مرفعتش صورة، هيستخدم صورة صنف من أصنافك.</p>')+'<div style="display:flex;gap:8px;margin-top:6px"><button class="btn sec" style="flex:1" onclick="offPush('+i+',this)">ابعت إشعار</button><button class="btn sec" style="flex:1" onclick="OFFL.splice('+i+',1);offDraw()">حذف</button></div>';L.appendChild(d)});if(!OFFL.length)L.innerHTML='<p class="fine">مفيش عروض.</p>'}

function okBtn(b,txt,bad){if(!b)return;try{if(!b.dataset.ot)b.dataset.ot=b.textContent;b.classList.remove('okdone','faildone');b.classList.add(bad?'faildone':'okdone');b.textContent=(bad?'✗ ':'✓ ')+(txt||(bad?'فشل':'تم'));setTimeout(function(){try{b.classList.remove('okdone','faildone');if(b.dataset.ot)b.textContent=b.dataset.ot;delete b.dataset.ot}catch(e){}},2400)}catch(e){}}

async function offSave(quiet){var m=$('offmsg');var l=OFFL.map(function(x){return{id:x.id||'',t:String(x.t||'').trim(),x:String(x.x||'').trim(),exp:Number(x.exp)||0,img:String(x.img||'').trim()}}).filter(function(x){return x.t});m.textContent='بيحفظ...';var r=await apiPost({action:'offerset',token:tok(),items:l});if(r&&r.ok){OFFL=r.list;offDraw();m.textContent='اتحفظت ('+r.list.length+'). بتظهر للعملاء بعد أول تحديث.';return true}m.textContent='حصل خطأ، جرّب تاني.';return false}

function codDraw(){var L=$('codl');L.innerHTML='';CODL.forEach(function(x,i){var d=document.createElement('div');d.className='sc';d.innerHTML='<label>الكود<input type="text" maxlength="20" style="text-transform:uppercase" dir="ltr" value="'+esc(x.c||'')+'" oninput="CODL['+i+'].c=this.value"></label><label>نسبة الخصم %<input type="number" min="1" max="90" inputmode="numeric" value="'+(x.pct||'')+'" oninput="CODL['+i+'].pct=this.value"></label><label>ينتهي في (اختياري)<input type="date" value="'+dtStr(x.exp)+'" onchange="CODL['+i+'].exp=dtMs(this.value)"></label><button class="btn sec" style="margin-top:6px" onclick="CODL.splice('+i+',1);codDraw()">حذف الكود</button>';L.appendChild(d)});if(!CODL.length)L.innerHTML='<p class="fine">مفيش أكواد.</p>'}

function promoBlk(p){if(!p||!p.c)return'';return'<div class="rpromo"><b>🎁 هدية لطلبك الجاي</b>'+(p.m?'<div data-nt="1">'+esc(p.m)+'</div>':'')+'<div>استخدم الكود <span class="rpc">'+esc(p.c)+'</span> واحصل على خصم '+Number(p.pct)+'%</div>'+(p.exp?'<small>ينتهي: '+new Date(p.exp).toLocaleDateString('ar-EG-u-nu-latn',{day:'numeric',month:'numeric',year:'numeric'})+'</small>':'')+'</div>'}

function promoTxt(L,p){if(!p||!p.c)return;L.push('','🎁 هدية لطلبك الجاي');if(p.m)L.push(p.m);L.push('استخدم الكود '+p.c+' واحصل على خصم '+Number(p.pct)+'%');if(p.exp)L.push('ينتهي: '+new Date(p.exp).toLocaleDateString('ar-EG-u-nu-latn',{day:'numeric',month:'numeric',year:'numeric'}))}

function promoLoc(o){if(!PRM||!o||!o.lines)return null;var ids=o.lines.map(function(l){return l.id}),n=Date.now();for(var i=0;i<PRM.length;i++){var p=PRM[i];if(!p.items.some(function(x){return ids.indexOf(x)>=0}))continue;var c=PRC.find(function(z){return z.c===p.code&&(!z.exp||z.exp>n)});if(c)return{c:c.c,pct:c.pct,m:p.m||'',exp:c.exp||0}}return null}

function prmNm(id){var z=PRITEMS.find(function(t){return t.id===id});return z?z.name:id}

function prmMsg(t,ok){var m=$('prmmsg');m.textContent=t||'';m.style.display=t?'block':'none';m.className=ok===false?'prmerr':'prmok'}

function prmDraw(){var L=$('prml');L.innerHTML='';PRL.forEach(function(x,i){var d=document.createElement('div');d.className='sc prmcard';var c=PRC.find(function(z){return z.c===x.code});d.innerHTML='<div class="prmh"><b>🎁 '+esc(x.code)+'</b><span>'+(c?'خصم '+esc(c.pct)+'%':'كود غير موجود')+'</span></div><div class="prmi">'+x.items.map(function(id){return'<i>'+esc(prmNm(id))+'</i>'}).join('')+'</div>'+(x.m?'<p class="fine" style="margin:6px 0 0">'+esc(x.m)+'</p>':'')+'<div style="display:flex;gap:8px;margin-top:10px"><button class="btn sec" onclick="prmEdit('+i+')">تعديل</button><button class="btn sec" onclick="prmDel('+i+')">حذف</button></div>';L.appendChild(d)});if(!PRL.length&&!PRE)L.innerHTML='<p class="fine">مفيش إعلانات محفوظة لسه.</p>';$('prmaddb').style.display=(PRE||PRL.length>=10)?'none':'block';prmEd()}

function prmEd(){var E=$('prme');if(!PRE){E.innerHTML='';return}var x=PRE;var cb=PRITEMS.map(function(it){return'<label style="display:flex;gap:8px;align-items:center;margin:2px 0;font-weight:400"><input type="checkbox" '+(x.items.indexOf(it.id)>=0?'checked ':'')+'data-id="'+esc(it.id)+'" onchange="prmTog(this.dataset.id,this.checked)"> '+esc(it.name)+'</label>'}).join('');var op='<option value="">اختار الكود</option>',seen=false;PRC.forEach(function(c){if(c.c===x.code)seen=true;op+='<option value="'+esc(c.c)+'"'+(c.c===x.code?' selected':'')+'>'+esc(c.c)+' (خصم '+c.pct+'%)</option>'});if(x.code&&!seen)op+='<option value="'+esc(x.code)+'" selected>'+esc(x.code)+' (غير موجود)</option>';
E.innerHTML='<div class="sc prmed"><b>'+(x.idx>=0?'تعديل الإعلان':'إعلان جديد')+'</b><details open><summary>الأصناف اللي يظهر لها الإعلان ('+x.items.length+')</summary>'+cb+'</details><label>الكود اللي يتعلن عنه<select onchange="PRE.code=this.value">'+op+'</select></label>'+(PRC.length?'':'<p class="fine" style="color:#a1263d">مفيش أكواد خصم متسجلة. اعمل كود من «أكواد الخصم» الأول وارجع.</p>')+'<label>رسالة (اختياري)<textarea rows="2" maxlength="200" oninput="PRE.m=this.value">'+esc(x.m||'')+'</textarea></label><div style="display:flex;gap:8px;margin-top:8px"><button class="btn" onclick="prmSave()">احفظ الإعلان</button><button class="btn sec" onclick="prmCancel()">إلغاء</button></div></div>';E.scrollIntoView({block:'nearest'})}

async function prmPut(list){var r=await apiPost({action:'promoset',token:tok(),items:list.map(function(x){return{items:x.items,code:x.code,m:String(x.m||'').trim()}})});if(r&&r.ok){PRM=r.list;PRL=PRM.map(function(x){return{items:x.items.slice(),code:x.code,m:x.m||''}});return true}return false}

function custMode(m){try{CUST.mode=(m==='login')?'login':'reg';
 var f=document.getElementById('custform'),ob=document.getElementById('cust_open');if(!f)return;
 document.getElementById('c_pw2l').style.display=(CUST.mode==='login')?'none':'block';
 document.getElementById('c_go').textContent=(CUST.mode==='login')?'دخول':'إنشاء حساب';
 document.getElementById('c_switch').textContent=(CUST.mode==='login')?'إنشاء حساب جديد':'عندي حساب بالفعل — دخول';
 if(ob)ob.style.display='none';
 custMsg('','#a00');f.style.display='block';
 var p=document.getElementById('c_ph');if(p&&!p.value)setTimeout(function(){try{p.focus()}catch(e){}},60)}catch(e){}}

function custReset(){try{var f=document.getElementById('custform');if(f)f.style.display='none';
 var ob=document.getElementById('cust_open');if(ob)ob.style.display='';
 custMsg('','#a00');['c_ph','c_pw','c_pw2'].forEach(function(i){var e=document.getElementById(i);if(e)e.value=''})}catch(e){}}

function custMsg(t,c){try{var m=document.getElementById('c_msg');if(m){m.textContent=t||'';m.style.color=c||'#a00'}}catch(e){}}

function custPh(v){var d=String(v||'').replace(/[\u0660-\u0669]/g,function(x){return x.charCodeAt(0)-1632}).replace(/[\u06F0-\u06F9]/g,function(x){return x.charCodeAt(0)-1776}).replace(/\D/g,'');
 if(d.indexOf('0020')===0)d=d.slice(2);if(d.length===10&&d.charAt(0)==='1')d='0'+d;return d}

function custErr(r){if(!r)return'مقدرناش نوصل للمحل دلوقتي. جرّب تاني';
 var m={phone:'اكتب رقم موبايل مصري صحيح من 11 رقم',exists:'الرقم ده معمول بيه حساب. جرّب الدخول',pw:'رقم الموبايل أو كلمة السر غلط',weak:'كلمة السر لازم 6 خانات أو أكتر',wait:'استنى '+(r.retry||60)+' ثانية وجرّب تاني',blocked:'الحساب ده محظور. كلّم المحل',suspended:'الحساب ده موقوف مؤقتًا. كلّم المحل',code:'الكود غلط أو انتهى'};
 return m[r.error]||('حصلت مشكلة: '+(r.error||''))}

function custDone(t,ph){try{localStorage.setItem('sw_atok',t||'');localStorage.setItem('sw_aph',ph||'')}catch(e){}
 custMsg('تم ✓ بنفتحلك المتجر...','#14451f');
 try{setTimeout(function(){location.href=(SHOP.apiUrl||'').split('?')[0]+'?page=shop'},700)}catch(e){}}

function adFill(){var s=$('ad_item');if(!s)return;s.innerHTML='<option value="">اختار الصنف…</option>'+ITEMS.map(function(i){return '<option value="'+esc(i.id)+'">'+esc(i.name)+(i.category?' — '+esc(i.category):'')+'</option>'}).join('')}

function admOffersList(){var L=$('offl2');if(!L)return;var list=(typeof ADS!=='undefined'?ADS:[]).filter(function(x){return x&&((x.k==='a')?'a':'o')!=='a'});
 if(!list.length){L.innerHTML='<p class="fine">مفيش عروض (خصومات) لسه. اضغط «+ عرض جديد (خصم)».</p>';return}
 L.innerHTML=list.map(function(x){var i=ADS.indexOf(x);var it=adItem(x.itemId);var im=x.img||(it&&it.photos&&it.photos[0])||'';
  var pr=(x.p1&&x.p2)?('<b style="color:#8f1d49">'+x.p2+' ج</b> <s style="color:#9b7b86">'+x.p1+' ج</s>'):'<span class="fine">من غير سعر خصم</span>';
  return '<div class="adrow">'+(im?'<img src="'+esc(im)+'" alt="">':'')+'<div class="adt"><b>'+esc(x.t||'')+'</b><small>'+esc((it?it.name:'صنف محذوف'))+'</small>'+pr+'<span class="adst '+(x.pub?'live':'draft')+'">'+(x.pub?'منشور':'مسودة')+'</span></div>'
   +'<div><button class="btn sec" style="width:auto;padding:6px 10px;font-size:12px" onclick="admEditSlide('+i+')">تعديل</button></div></div>'}).join('')}

function adReset(){AD={id:'',itemId:'',t:'',sub:'',k:'o',p1:null,p2:null,img:'',imgData:'',pub:false,last:''};if($('ad_item'))$('ad_item').value='';if($('ad_t'))$('ad_t').value='';if($('ad_sub'))$('ad_sub').value='';if($('ad_k'))$('ad_k').value='o';if($('ad_p1'))$('ad_p1').value='';if($('ad_p2'))$('ad_p2').value='';var m=$('ad_imgmsg');if(m)m.textContent='';adUpd()}

function adItem(id){var it=null;ITEMS.forEach(function(x){if(x.id===id)it=x});return it}
 function adList(){var L=$('ad_list');if(!L)return;if(!ADS.length){L.innerHTML='<p class="fine">مفيش إعلانات لسه. اعمل واحد فوق.</p>';return}
L.innerHTML=ADS.map(function(x,i){if((x.k==='a'?'a':'o')!=='a')return '';var it=adItem(x.itemId);var im=x.img||(it&&it.photos&&it.photos[0])||'';
return '<div class="adrow">'+(im?'<img src="'+esc(im)+'" alt="">':'')+'<div class="adt"><b>'+esc(x.t||'')+'</b><small>'+esc((it?it.name:'صنف محذوف'))+'</small><span class="adst '+(x.pub?'live':'draft')+'">'+(x.pub?'منشور':'مسودة')+'</span><span class="adst '+(x.k==='a'?'draft':'live')+'">'+(x.k==='a'?'إعلان':'عرض')+'</span></div>'+
'<div style="display:flex;flex-direction:column;gap:6px"><button class="btn sec" style="width:auto;padding:6px 10px;font-size:12px" onclick="adMove('+i+',-1)">↑ فوق</button><button class="btn sec" style="width:auto;padding:6px 10px;font-size:12px" onclick="adMove('+i+',1)">↓ تحت</button><button class="btn sec" style="width:auto;padding:6px 10px;font-size:12px" onclick="adEdit('+i+')">تعديل</button><button class="btn sec" style="width:auto;padding:6px 10px;font-size:12px" onclick="adToggle('+i+')">'+(x.pub?'إلغاء النشر':'نشر')+'</button><button class="btn sec" style="width:auto;padding:6px 10px;font-size:12px" onclick="adDel('+i+')">حذف</button></div></div>'}).join('')}


/* r53: clear selected state for the unit toggle (✓ + solid maroon when chosen) */
function unitRender(){try{var i=document.getElementById('e_unit');var v=i?String(i.value||'').trim():'';var bs=document.querySelectorAll('#e_ubox .ubtn');for(var k=0;k<bs.length;k++){var b=bs[k];var u=b.getAttribute('data-u')||'';var on=(u===v);b.className='ubtn'+(on?' on':'');var lab=b.getAttribute('data-l')||'';b.textContent=(on?'\u2713 ':'')+lab;b.setAttribute('aria-pressed',on?'true':'false');}}catch(e){}}
return [setItems, parseJson, load, swRlOk, swRn, swReload, verFill, onNative, http, ndFix, appMeta, updShow, checkUpd, autoUi, cxDraw, apkUrl, apkFill, swUpdSt, getApk, refresh, remote, setCat, fq, fqs, waNum, rcptHtml, rcWa, rcCopy, payFrom, payStat, payRcpt, rcptOpen, payLoad, fbEsc, fbBadge, fbDraw, annDraw, socDraw2, socOpen, settGet, beep, payTxt, trkUi, trkNatPoll, trkFix, trkErr, dlvPick, dlvLoad, dlvDel, shopWa, __sessExp, __sessRestore, bioLogin0, pickOpen, pinOpen, pinBoot, pinOpen2, _pinBind, offerBio, swGo, unavRender, unavTicked, thumbs, shrink, addFiles, persist, aShow, custLoad, custMenuClose, statsLoad, dkGet, aLoginOk, cShow, cFocusPend, cAdd0, cAct0, navPush, navDrop, navPage, cartRoute, dtStr, dtMs, offDraw, okBtn, offSave, codDraw, promoBlk, promoTxt, promoLoc, prmNm, prmMsg, prmDraw, prmEd, prmPut, custMode, custReset, custMsg, custPh, custErr, custDone, adFill, admOffersList, adReset, adItem, adList, unitRender];
});
