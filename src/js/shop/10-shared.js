/** Helpers used by more than one module (kept in one place on purpose). */
RoseApp.module('shop/shared', function () {

function clean(a){if(!Array.isArray(a))return null;const out=[],seen={};
a.forEach(x=>{if(!x||typeof x!=='object')return;const name=String(x.name||'').trim().slice(0,60),category=String(x.category||'').trim().slice(0,40);if(!name||!category)return;
let id=String(x.id||'').replace(/[^\w-]/g,'').slice(0,40)||('i'+out.length+Date.now().toString(36));if(seen[id])return;seen[id]=1;
const p=x.price===null||x.price===''||x.price===undefined?null:Number(x.price);
const ph=(Array.isArray(x.photos)?x.photos:[]).map(String).filter(u=>/^https:\/\//.test(u)||/^data:image\/jpeg;base64,/.test(u)||/^[\w-]+\.jpg$/.test(u)).slice(0,SHOP.maxPhotos);
out.push({id,category,name,notes:(function(t){return(/[A-Za-z]/.test(t)&&!/[\u0600-\u06FF]/.test(t))?'':t})(String(x.notes||'').trim().slice(0,100)),price:(p!==null&&isFinite(p)&&p>=0)?p:null,unit:String(x.unit||'').trim().slice(0,20),available:x.available!==false&&x.available!=='false',photos:ph})});
return (out.length||!a.length)?out:null}

function setItems(a){ITEMS=a;byId=Object.fromEntries(a.map(i=>[i.id,i]));try{hbgSet()}catch(e){}try{offRender()}catch(e){}}

function hbgSet(){var l=[];ITEMS.forEach(function(i){var p=i.photos&&i.photos[0];if(p&&l.length<8)l.push(String(p).replace(/sz=w\d+/,'sz=w360'))});var sig=l.join('|');if(sig===HB.sig)return;HB.sig=sig;HB.list=l;HB.k=-1;hbgNext();if(!HB.t)HB.t=setInterval(function(){if(!document.hidden)hbgNext()},6500)}

function hbgNext(){var b=document.getElementById('hbg');if(!b)return;if(!HB.list.length){for(var q=0;q<b.children.length;q++){b.children[q].style.backgroundImage='';b.children[q].className=''}return}var el=b.children,n=(HB.k+1)%HB.list.length,u=HB.list[n];var im=new Image();im.onload=function(){HB.k=n;var a=el[n%2],o=el[(n+1)%2];a.style.backgroundImage='url("'+u+'")';a.classList.remove('off');a.classList.remove('on');void a.offsetWidth;a.classList.add('on');o.classList.remove('on');o.classList.add('off')};im.src=u}

function parseJson(t){try{const j=JSON.parse(t);return clean(Array.isArray(j)?j:j&&j.items)}catch(e){return null}}

function load(){let a=null;try{if(window.__DRAFT){a=parseJson(window.__DRAFT)}}catch(e){};try{if(!window.Native&&window.__CAT)LS.set('sweets_cache',window.__CAT)}catch(e){}const own=LS.get('sweets_own');if(!SHOP.apiUrl&&own)a=parseJson(own);if(!a){const c=LS.get('sweets_cache');if(c){a=parseJson(c);PAYINFO=payFrom(c);shopFrom(c);annFrom(c);setSetup(c)}}setItems(a||clean(SHOP.apiUrl?[]:BUNDLED_ITEMS))}

function pingOnce(){try{if(!SHOP.apiUrl)return;if(LS.get('sweets_noc'))return;let d=LS.get('sweets_did');if(!d){d=(window.crypto&&crypto.randomUUID)?crypto.randomUUID().replace(/-/g,''):String(Math.random()).slice(2)+String(Date.now());LS.set('sweets_did',d)}apiPost({action:'ping',d:d}).catch(()=>{})}catch(e){}}

function onNative(id,t) {const f=pend[id];if(f){delete pend[id];f(t)}}

function http(method,url,body){return new Promise(res=>{if(window.Native&&Native.request){const id='r'+(++seq);pend[id]=res;Native.request(id,method,url,body||'')}else{const gs=()=>{try{if(url.indexOf('script.google.com/macros')>=0&&window.google&&google.script&&google.script.run){const qs=url.indexOf('?')>=0?url.slice(url.indexOf('?')+1):'';google.script.run.withSuccessHandler(t=>res(t)).withFailureHandler(()=>res(null)).swRun(method,qs,body||'');return true}}catch(e){}return false};const ac=window.AbortController?new AbortController():null;const tm=setTimeout(()=>{if(ac)ac.abort()},15000);fetch(url,{method,body,signal:ac?ac.signal:undefined}).then(r=>r.text()).then(t=>{clearTimeout(tm);if(t&&/^\s*[\[{]/.test(t))res(t);else if(!gs())res(t)}).catch(()=>{clearTimeout(tm);if(!gs())res(null)})}})}

function swRlOk(){try{var n=Date.now(),a=JSON.parse(localStorage.getItem('sw_rl')||'[]').filter(function(x){return n-x<3600000});if(a.length>=3||(a.length&&n-a[a.length-1]<300000))return false;a.push(n);localStorage.setItem('sw_rl',JSON.stringify(a));return true}catch(e){return false}}
function swRn(s){var m=/r(\d+)/.exec(String(s||''));return m?parseInt(m[1],10):0}

function swReload(){try{if(window.Native&&Native.uiReload){Native.uiReload();return}}catch(e){}location.reload()}
function verInfo(){try{var i=window.Native&&Native.uiInfo?JSON.parse(Native.uiInfo()):null;alert(i?('نسخة التطبيق: '+i.shell+'\nنسخة الواجهة المعروضة: '+(i.shown||'?')+'\nنسخة الواجهة المحفوظة: '+(i.want||'?')+'\nطريقة التحديث: '+(i.mode||'?')+'\nآخر فحص: '+(i.diag||'لسه')):'مفتوح في المتصفح · نسخة الواجهة 4.2-r188')}catch(x){}}

function verFill(){try{var i=window.Native&&Native.uiInfo?JSON.parse(Native.uiInfo()):null;var t='إصدار التطبيق '+(i?i.shell:'متصفح')+' · الواجهة 4.2-r188';var e=document.getElementById('verl');if(e){e.textContent=t;e.onclick=verInfo}var e2=document.getElementById('verl2');if(e2){e2.textContent=t;e2.onclick=verInfo}}catch(x){}}

function appMeta(t){try{const j=JSON.parse(t),m=j&&j.app;if(!m||typeof m!=='object')return null;const c=Number(m.code),id=String(m.id||'');if(!(c>=1&&c<1e6&&Math.floor(c)===c)||!/^[A-Za-z0-9_-]{20,60}$/.test(id))return null;return{code:c,id}}catch(e){return null}}

function appCur(){try{return window.Native&&Native.appVer?Number(Native.appVer())||0:0}catch(e){return 0}}

function updShow(){const cur=appCur();const nw=!!(APPMETA&&cur&&APPMETA.code>cur);updBn(nw)}

async function checkUpd(){const b=$('updbtn'),m=$('updmsg');b.disabled=true;m.textContent='بيتحقق...';let ok=false;try{ok=await refresh()}catch(e){}
if(!ok){b.disabled=false;m.textContent='مفيش اتصال بالنت دلوقتي. جرّب تاني.';return}
let r='';try{r=await appUpd()}catch(e){}b.disabled=false;
m.textContent=r==='apk'?'فيه نسخة جديدة من التطبيق. هتتحمل دلوقتي وتظهرلك شاشة تثبيت، اضغط تثبيت.':r==='ui'?'اتحدّث، هيتفتح من جديد...':'كل حاجة محدّثة ✓'}

function apkUrl(){return 'https:\x2f\x2fdrive.usercontent.google.com/download?id='+encodeURIComponent(APPMETA.id)+'&export=download&confirm=t'}

function getApk(){if(!(APPMETA&&APPMETA.code>appCur()))return false;updBn(false);if(window.Native&&Native.installApk){swUpdSt('p0');try{Native.installApk(apkUrl())}catch(e){swUpdSt('fail')}}else openUrl(apkUrl());return false}

function swUpdSt(x){var m={fail:'التحميل فشل. اتأكد من النت وجرّب تاني.',bad:'الملف مش سليم. جرّب تاني كمان شوية.',perm:'اسمح لـ Rose Sweets بتثبيت التطبيقات من الصفحة اللي هتفتح، وارجع واضغط تحديث تاني.',ready:'التحميل خلص. اضغط تثبيت.'};if(x.charAt(0)==='p'&&m[x]===undefined){swToast('بيتحمّل التحديث... '+x.slice(1)+'%');return}swToast(m[x]||x)}

function refresh(){if(!SHOP.apiUrl)return Promise.resolve(false);return apiGet().then(t=>{const a=t&&parseJson(t);if(!a)return false;LS.set('sweets_cache',t);PAYINFO=payFrom(t)||PAYINFO;shopFrom(t);annFrom(t);setSetup(t);APPMETA=appMeta(t);remote(a);payShow();updShow();refreshed=Date.now();return true})}

function remote(a){setItems(a);try{cartRestore()}catch(e){}try{mnuFill()}catch(e){}for(const k in q)if(!byId[k]||!byId[k].available)delete q[k];list();renderCatList();if(inCart)show(true);upd()}
function setCat(i){if(i===cat)return;catH.push(cat);if(catH.length>40)catH.shift();cat=i}

function fq(n,u){n=Number(n);if(!isFinite(n))return String(n);if(!KG(u))return String(n);var w=Math.floor(n+1e-9),h=Math.abs(n-w-0.5)<1e-9;return ((w>0||!h)?String(w):'')+(h?'½':'')}

function fqs(n,u){return KG(u)?fq(n,u)+' كيلو':String(n)}

function mapUrl(l){return 'https:\x2f\x2fmaps.google.com/?q='+l.lat.toFixed(5)+','+l.lng.toFixed(5)}

function locShow(){try{var lb=$('loc_lab');if(lb)lb.textContent=(typeof LANG!=='undefined'&&LANG==='en')?'📍 Location':'📍 الموقع'}catch(e){}const on=!!loc;$('locbox').style.display=on?'block':'none';$('locbtn').style.display=on?'none':'block';if(on)$('loctx').textContent='تم تحديد موقعك'+(loc.acc>0&&loc.acc<100000?' (دقة تقريبية '+loc.acc+' متر)':'')+'. '}

function newSec(){const a=new Uint8Array(24);(window.crypto||{getRandomValues:x=>{for(let i=0;i<x.length;i++)x[i]=Math.random()*256}}).getRandomValues(a);return Array.from(a,b=>b.toString(16).padStart(2,'0')).join('')}

function newOid(){const a=new Uint8Array(15);(window.crypto||{getRandomValues:x=>{for(let i=0;i<x.length;i++)x[i]=Math.random()*256}}).getRandomValues(a);return 'o'+Array.from(a,b=>b.toString(36).padStart(2,'0')).join('').slice(0,22)}

function stTxt(o){var s=o.st||'open';return s==='done'?'اتسلم':s==='cx'?'اتلغى':s==='open'?'جديد':'اتأكد'}

function myAdd(o){const a=myGet().filter(x=>x.id!==o.id);a.unshift(o);LS.set('sweets_my',JSON.stringify(a.slice(0,5)))}

function mineInfo(){var L=$('minelist');if(!L)return;var d=$('mineinfo');if(!d){d=document.createElement('div');d.id='mineinfo';d.style.cssText='margin:6px 0;padding:10px;border-radius:12px;background:#fff7e0;font-size:14px';L.parentNode.insertBefore(d,L)}var h='';if(LOYC&&LOYI)h+='<div>نقاطك: <b>'+(LOYI.pts||0)+'</b> · كل '+LOYC.rx+' نقطة = خصم '+LOYC.ry+' ج</div>';if(LOYI&&LOYI.sub&&LOYI.sub>Date.now())h+='<div>اشتراك التوصيل المجاني شغال لحد '+new Date(LOYI.sub).toLocaleDateString('ar-EG-u-nu-latn')+'</div>';d.innerHTML=h+(h?'<a href="#" onclick="acctOpen();return false">تفاصيل نقاطي واشتراكي</a>':'');d.style.display=h?'block':'none'}

function rateHtml(o){if(o.ro){return '<small style="display:block;margin-top:4px">تقييمك: '+'★'.repeat(o.ro.s)+'☆'.repeat(5-o.ro.s)+(o.ro.c?' · '+esc(o.ro.c):'')+'</small>'}var i=esc(o.id);return '<div class="rate5" data-id="'+i+'" data-s="0" style="margin-top:8px;padding-top:6px;border-top:1px dashed #ddd"><small>قيّم الطلب:</small> <span class="stars" style="font-size:26px;letter-spacing:4px;cursor:pointer">'+[1,2,3,4,5].map(function(n){return '<span onclick="rateStar(this,'+n+')" data-n="'+n+'" style="color:#bbb">★</span>'}).join('')+'</span><input maxlength="120" placeholder="تعليق (اختياري)" style="width:100%;margin-top:4px"><button onclick="rateSend(this)" disabled style="margin-top:4px;opacity:.55">ابعت التقييم</button><small class="rmsg" style="display:block"></small></div>'}

function trkLib(cb,fail){if(window.L){cb();return}var l=document.createElement('link');l.rel='stylesheet';l.href='https:\x2f\x2funpkg.com/leaflet@1.9.4/dist/leaflet.css';l.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';l.crossOrigin='';document.head.appendChild(l);var sc=document.createElement('script');sc.src='https:\x2f\x2funpkg.com/leaflet@1.9.4/dist/leaflet.js';sc.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';sc.crossOrigin='';sc.onload=cb;sc.onerror=fail;document.head.appendChild(sc)}

function trkG(){if(TK.la==null)return false;openUrl('https:\x2f\x2fwww.google.com/maps?q='+TK.la+','+TK.ln);return false}

function trkMiniStop(){try{clearInterval(TM.t)}catch(e){}TM.t=null;try{if(TM.map)TM.map.remove()}catch(e){}TM.map=null;TM.mk=null;TM.dm=null;TM.sec='';TM.first=true}

function trkMiniStart(id){trkMiniStop();var k=myGet().find(function(x){return x.id===id});var note=function(t){var e=$('trkminote');if(e)e.textContent=t};
if(!k||!k.sec){var m0=$('trkmini');if(m0)m0.style.display='none';note('مكان المندوب بيبان على الموبايل اللي اتعمل منه الطلب.');return}
TM.id=id;TM.sec=k.sec;TM.first=true;TM.deadline=Date.now()+7200000;
trkLib(function(){var el=$('trkmini');if(!el)return;if(!TM.map){TM.map=L.map('trkmini',{zoomControl:false,attributionControl:false}).setView([30.0444,31.2357],12);L.tileLayer('https:\x2f\x2ftile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(TM.map)}try{TM.map.invalidateSize()}catch(e){}trkMiniPoll();TM.t=setInterval(trkMiniPoll,20000)},function(){var m0=$('trkmini');if(m0)m0.style.display='none';note('الخريطة مش بتحمّل دلوقتي. اضغط «تابع المندوب» أو حدّث الصفحة.')})}

async function trkMiniPoll(){var note=function(t){var e=$('trkminote');if(e)e.textContent=t};if(!TM.sec||!TM.map)return;
if(Date.now()>TM.deadline){trkMiniStop();note('وقفنا تحديث الموقع. افتح التتبع تاني لو محتاج.');return}
var r=null;try{r=await apiPost({action:'trkget',id:TM.id,sec:TM.sec})}catch(e){}
if(!r||!r.ok){note('مفيش اتصال بالنت، بنحاول تاني.');return}
var mp=$('trkmini');
if(!r.on){if(mp)mp.style.display='none';note('المندوب لسه مبدأش التتبع');return}
if(r.la==null){if(mp)mp.style.display='none';note('المندوب بدأ ومستنيين أول موقع');return}
if(mp)mp.style.display='block';
TM.la=r.la;TM.ln=r.ln;var gl=$('trkming');if(gl)gl.style.display='inline-block';
var ll=[r.la,r.ln];
if(!TM.mk){TM.mk=L.marker(ll,{icon:L.divIcon({html:'<div style="width:32px;height:32px;border-radius:50%;background:#8f1d49;border:3px solid #fff;box-shadow:0 1px 6px rgba(0,0,0,.4);font-size:17px;line-height:26px;text-align:center">🛵</div>',className:'',iconSize:[32,32],iconAnchor:[16,16]})}).addTo(TM.map)}else TM.mk.setLatLng(ll);
if(r.dst&&!TM.dm){TM.dm=L.circleMarker([r.dst.la,r.dst.ln],{radius:8,color:'#8f1d49',fillColor:'#f5c542',fillOpacity:.9}).addTo(TM.map).bindTooltip('مكانك')}
if(TM.first){TM.first=false;if(TM.dm){try{TM.map.fitBounds(L.latLngBounds([ll,[r.dst.la,r.dst.ln]]),{padding:[30,30],maxZoom:17})}catch(e){TM.map.setView(ll,15)}}else TM.map.setView(ll,16)}
else if(!TM.map.getBounds().contains(ll))TM.map.panTo(ll);
note(r.age==null?'المندوب في الطريق':(r.age<45?'آخر تحديث دلوقتي':(r.age<120?'آخر تحديث قبل '+r.age+' ثانية':'آخر تحديث قبل '+Math.round(r.age/60)+' دقيقة')))}

async function trkPoll(){if(Date.now()-TK.t0>7200000){trkClose();return}var r=await apiPost({action:'trkget',id:TK.id,sec:TK.sec});var st=document.getElementById('trkst');if(!st)return;
if(!r||!r.ok){st.textContent='مفيش اتصال بالنت';return}
if(!r.on){st.textContent='المندوب لسه ما بدأش يشارك موقعه (أو الطلب اتسلّم).';return}
if(r.la==null){st.textContent='المندوب بدأ ومستنيين أول موقع...';return}
TK.la=r.la;TK.ln=r.ln;var ll=[r.la,r.ln];var g1=document.getElementById('trkg');if(g1)g1.style.display='block';
if(!TK.map){st.textContent='مكان المندوب: '+r.la.toFixed(5)+' , '+r.ln.toFixed(5)+(r.age==null?'':' — آخر تحديث قبل '+(r.age<120?r.age+' ثانية':Math.round(r.age/60)+' دقيقة'));return}
if(!TK.mk){TK.mk=L.marker(ll,{icon:L.divIcon({html:'<div style="width:34px;height:34px;border-radius:50%;background:#8f1d49;border:3px solid #fff;box-shadow:0 1px 6px rgba(0,0,0,.4);font-size:18px;line-height:28px;text-align:center">🛵</div>',className:'',iconSize:[34,34],iconAnchor:[17,17]})}).addTo(TK.map)}else TK.mk.setLatLng(ll);
if(r.dst&&!TK.dm){TK.dm=L.circleMarker([r.dst.la,r.dst.ln],{radius:9,color:'#8f1d49',fillColor:'#f5c542',fillOpacity:.9}).addTo(TK.map).bindTooltip('مكانك')}
if(TK.first){TK.first=false;if(TK.dm)TK.map.fitBounds(L.latLngBounds([ll,[r.dst.la,r.dst.ln]]),{padding:[40,40],maxZoom:17});else TK.map.setView(ll,16)}else if(!TK.map.getBounds().contains(ll))TK.map.panTo(ll);
st.textContent=r.age==null?'المندوب في الطريق':(r.age<45?'المندوب في الطريق (متحدّث دلوقتي)':'آخر تحديث من '+(r.age<120?r.age+' ثانية':Math.round(r.age/60)+' دقيقة'))}

function rvStars(){var h='';for(var i=1;i<=5;i++)h+='<span data-n="'+i+'" onclick="rvPick('+i+')" style="cursor:pointer;color:'+(i<=RVS?'#f5a400':'#bbb')+'">★</span>';$('rv_st').innerHTML=h;rateUi()}

function rateUi(){var dn=!!LS.get('sweets_rdone'),ed=' <a href="#" onclick="rateEdit();return false">عدّل تقييمي</a>',ok='شكراً، تم إرسال تقييمك ✅'+ed;var s1=window.rSget?rSget():0,b=$('rbtn');if(b){b.disabled=dn||!s1;b.textContent=dn?'تم التقييم ✅':'ابعت تقييمك';b.style.opacity=b.disabled?'.55':'1'}var m=$('rmsg');if(m&&dn)m.innerHTML=ok;var b2=$('rv_b');if(b2){b2.disabled=dn||!RVS;b2.textContent=dn?'تم التقييم ✅':'ابعت تقييمك';b2.style.opacity=b2.disabled?'.55':'1'}var m2=$('rv_m');if(m2&&dn)m2.innerHTML=ok}

function rvOpen2(){setTimeout(function(){rvOpen()},300)}

function hcLoad(cb){if(window.html2canvas)return cb();if(_hcl){_hcl.push(cb);return}_hcl=[cb];var s=document.createElement('script');s.src='https:\x2f\x2fcdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';s.onload=function(){var q=_hcl;_hcl=null;q.forEach(function(f){try{f()}catch(e){}})};s.onerror=function(){_hcl=null;alert('حصلت مشكلة في تحميل مكتبة الصور، جرب تاني')};document.head.appendChild(s)}

function rcImg(dl){var b=$('rcptb');if(!b||!b.innerHTML)return;hcLoad(function(){html2canvas(b,{backgroundColor:'#ffffff',scale:2}).then(function(cv){cv.toBlob(function(bl){if(!bl)return;if(!dl&&window.navigator&&navigator.canShare){try{var f=new File([bl],'receipt.png',{type:'image/png'});if(navigator.canShare({files:[f]})){navigator.share({files:[f],title:'\u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629'}).catch(function(){});return}}catch(e){}}var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='receipt-'+Date.now()+'.png';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},900)},'image/png')}).catch(function(){alert('حصلت مشكلة في تجهيز الصورة، جرب تاني')})})}


function shopFrom(t){try{const j=JSON.parse(t),s=j&&j.shop;if(s&&typeof s==='object'){if(typeof s.name==='string'&&s.name){SHOP.name=s.name.slice(0,60);$('t').textContent=SHOP.name}if(typeof s.whatsapp==='string')SHOP.whatsapp=s.whatsapp.replace(/[\s\-()]/g,'')}}catch(e){}}

function socDraw(list){var b=document.getElementById('hsoc');if(!b)return;b.textContent='';var pop=document.createElement('div');pop.className='spop';var n=0;(list||[]).forEach(function(x){if(!x||!SOC_IC[x.p]||typeof x.u!=='string'||x.u.indexOf('https:\x2f\x2f')!==0)return;var a=document.createElement('a');a.href=x.u;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',SOC_LB[x.p]);a.style.background=SOC_CO[x.p];a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+SOC_IC[x.p]+'"/></svg>';if(x.p==='snapchat')a.querySelector('svg').style.fill='#000';pop.appendChild(a);n++});if(n){var bt=document.createElement('button');bt.className='sbtn';bt.setAttribute('aria-label','\u062a\u0627\u0628\u0639\u0646\u0627');bt.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.6l6.8-4M8.6 13.4l6.8 4" stroke="#fff" stroke-width="1.6" fill="none"/></svg><span>\u062a\u0627\u0628\u0639\u0646\u0627</span>';bt.onclick=function(e){e.stopPropagation();if(pop.classList.contains('on')){pop.classList.remove('on');return}var r=bt.getBoundingClientRect();pop.style.top=(r.bottom+8)+'px';pop.style.left=Math.max(6,Math.min(innerWidth-pop.offsetWidth-6,r.left+r.width/2-pop.offsetWidth/2))+'px';pop.classList.add('on');pop.style.left=Math.max(6,Math.min(innerWidth-pop.offsetWidth-6,r.left+r.width/2-pop.offsetWidth/2))+'px'};document.addEventListener('click',function(){pop.classList.remove('on')});b.appendChild(bt);document.body.appendChild(pop)}b.parentNode.style.visibility=n?'visible':'hidden'}

function socFrom(t){try{var j=JSON.parse(t);window.__SOC=(j&&j.social)||[];socDraw(j&&j.social)}catch(e){}}

function audFrom(t){try{var j=JSON.parse(t),x=j&&j.aud,v=localStorage.getItem('sw_aud_v')||'';if(!x||!x.v){if(v){localStorage.removeItem('sw_aud_v');localStorage.removeItem('sw_aud_d');localStorage.removeItem('sw_aud_m');window.swAudChg&&window.swAudChg()}return}if(String(x.v)===v)return;if(window._audB)return;window._audB=1;apiPost({action:'audget'}).then(function(r){window._audB=0;if(r&&r.ok&&r.d&&r.m){try{localStorage.setItem('sw_aud_d',r.d);localStorage.setItem('sw_aud_m',r.m);localStorage.setItem('sw_aud_v',String(r.v));window.swAudChg&&window.swAudChg()}catch(e){}}}).catch(function(){window._audB=0})}catch(e){}}
function swGoAdmin(q){try{localStorage.setItem('sw_q',JSON.stringify({q:q,t:Date.now()}))}catch(e){}var done=0;function nav(){if(done)return;done=1;if(location.hostname.indexOf('googleusercontent.com')>-1||location.hostname.indexOf('script.google.com')>-1){try{window.top.location.href='https://script.google.com/macros/s/REPLACE_WITH_DEPLOYMENT_ID/exec?page=admin';return}catch(e){}}location.href='admin.html'}try{swToast('بيجهّز شاشة المدير على آخر نسخة...');if(window.Native&&Native.uiRefresh){var id='r'+(++seq);pend[id]=nav;Native.uiRefresh(id);setTimeout(nav,12000);return}}catch(e){}nav()}

function lkGet(){var k=LS.get('sweets_lk');if(!k||k.length<16){k=newSec();LS.set('sweets_lk',k)}return k}

function loyFrom(t){try{var j=JSON.parse(t);LOYC=(j&&j.loy&&j.loy.rx&&j.loy.ry)?j.loy:null;if(!LOYC)LOYI=null}catch(e){}try{loyBox()}catch(e){}}

async function cinfoLoad(){try{if(!SHOP.apiUrl)return;var ph=phNorm(($('o_phone')||{}).value)||LS.get('sweets_ph');if(!ph)return;var r=await apiPost({action:'cinfo',phone:ph,lk:lkGet()});if(r&&r.ok){LOYI=r;loyBox()}}catch(e){}}

function xtGet(){var g=function(k){return LS.get(k)||''};return {addr:g('sweets_addr')}}

function xtBox(){var n=$('note');if(!n||$('xtbox'))return;var b=document.createElement('div');b.id='xtbox';b.style.cssText='margin:8px 0;padding:10px;border-radius:12px;background:#f1f5ff;border:1px solid #cdd8f5;font-size:14px';
b.innerHTML='<label class="crow" onclick="xtMode(this,0)"><span class="cl">توصيل</span><span class="csw"><input type="radio" name="xt_m" value="d" checked></span></label><label class="crow" onclick="xtMode(this,1)"><span class="cl">استلام من المحل</span><span class="csw"><input type="radio" name="xt_m" value="p"></span></label><label class="crow" id="row_addr"><span class="cl">العنوان</span><input id="xt_addr" maxlength="120" placeholder="العنوان (بيتحفظ على الموبايل)"><i>›</i></label><label class="crow"><span class="cl">وقت التوصيل</span><input id="xt_time" maxlength="40" placeholder="مثال: بكرة 5 العصر"><i>›</i></label><label class="crow"><span class="cl">ده طلب هدية 🎁</span><span class="csw"><input type="checkbox" id="xt_gift"></span></label><label class="crow" id="gmrow" style="display:none"><span class="cl">رسالة الكارت</span><input id="xt_gmsg" maxlength="80" placeholder="رسالة قصيرة"><i>›</i></label>';
n.parentNode.insertBefore(b,n);$('xt_addr').value=LS.get('sweets_addr')||'';try{if(typeof LANG!=='undefined'&&LANG==='en'){$('xt_addr').placeholder='Address (saved on this phone)';$('xt_time').placeholder='e.g. tomorrow 5 pm';$('xt_gmsg').placeholder='Short message';var _nn=$('note');if(_nn)_nn.placeholder='Note (optional): time or landmark';if(window.enNode)enNode(b)}}catch(e){}$('xt_gift').onchange=function(){var g=document.getElementById('gmrow');if(g)g.style.display=this.checked?'flex':'none'};
b.querySelectorAll('input[name=xt_m]').forEach(function(r){r.onchange=function(){var a=document.getElementById('row_addr');if(a)a.style.display=(this.value==='p'&&this.checked)?'none':'flex'}})}

function noteFull(){var n=$('note').value.trim();if(!$('xtbox'))return n;var L=[],pk=document.querySelector('input[name=xt_m]:checked');var pickup=pk&&pk.value==='p';L.push(pickup?'[استلام من المحل]':'[توصيل]');var a=($('xt_addr').value||'').trim();if(!pickup&&a){L.push('العنوان: '+a);try{LS.set('sweets_addr',a)}catch(e){}}var t=($('xt_time').value||'').trim();if(t)L.push('الموعد: '+t);if($('xt_gift').checked){L.push('[هدية]'+(($('xt_gmsg').value||'').trim()?' الكارت: '+$('xt_gmsg').value.trim():''))}if(n)L.push(n);return L.join('\n').slice(0,300)}

function loyBox(){try{xtBox()}catch(e){}var n=$('note');if(!n)return;var b=$('loybox');if(!b){b=document.createElement('div');b.id='loybox';b.style.cssText='margin:8px 0;padding:10px;border-radius:12px;background:#fff7e0;border:1px dashed #d9a400;font-size:14px;display:none';n.parentNode.insertBefore(b,n)}
if(window.__EMPTY){b.style.display='none';return}var c=LOYC;if(!c){b.style.display='none';return}var pts=(LOYI&&LOYI.pts)||0;var prev=$('usept')&&$('usept').checked;b.style.display='block';
if(pts>=c.rx){var _E2=(typeof LANG!=='undefined'&&LANG==='en');b.innerHTML='<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="usept"'+(prev?' checked':'')+'>'+( _E2?('<span>Use my points: you have <b>'+pts+'</b> points, every '+c.rx+' points = '+c.ry+' EGP off this order.</span>'):('<span>استخدم نقاطي: معاك <b>'+pts+'</b> نقطة، وكل '+c.rx+' نقطة = خصم '+c.ry+' ج على الطلب ده.</span>'))+'</label>'}
else{var _EN=(typeof LANG!=='undefined'&&LANG==='en');b.innerHTML=_EN?('<span>Your points: <b>'+pts+'</b>. You earn '+c.ppo+' points per delivered order, and every '+c.rx+' points = '+c.ry+' EGP off.</span>'):('<span>نقاطك: <b>'+pts+'</b>. كل طلب بيتسلّم بتكسب '+c.ppo+' نقطة، وكل '+c.rx+' نقطة = خصم '+c.ry+' ج.</span>')}try{if(typeof LANG!=='undefined'&&LANG==='en'&&window.enNode)enNode(b)}catch(e){}}

function annFrom(t){try{loyFrom(t)}catch(e){}try{offFrom(t)}catch(e){}try{audFrom(t)}catch(e){}socFrom(t);try{const j=JSON.parse(t),a=j&&j.ann;ANN=(a&&Array.isArray(a.list)&&a.list.length)?a.list.filter(function(x){return typeof x==='string'&&x}).join('   \u2726   '):((a&&typeof a.text==='string'&&a.text)?a.text:'')}catch(e){ANN=''}renderAnn()}

function renderAnn(){const b=$('annb');if(!b)return;
if(!ANN){if(String(b.textContent||'').trim()){b.style.display='block';return}b.style.display='none';b.textContent='';return}
b.setAttribute('dir','rtl');
b.style.cssText='display:block;box-sizing:border-box;width:auto;margin:12px;min-width:0;overflow:hidden;background:#FFF3CD;color:#5a4300;padding:9px 0;border-radius:12px';
var parts=String(ANN).split('\u2726').map(function(x){return x.replace(/\s+/g,' ').trim()}).filter(Boolean);
var txt=parts.join('  \u2726  ')+'  \u2726  ';
var wrap=document.createElement('div');wrap.className='annmv';
var a=document.createElement('span'),c=document.createElement('span');
a.textContent=txt;c.textContent=txt;
wrap.appendChild(a);wrap.appendChild(c);
b.textContent='';b.appendChild(wrap);
var cw=wrap.scrollWidth||wrap.offsetWidth||(txt.length*7);if(cw>0)cw=cw/2;var dur=Math.max(20,Math.min(240,Math.round(cw/40)));
wrap.style.animationDuration=dur+'s';
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){wrap.style.animation='none'}
}

function payFrom(t){try{const j=JSON.parse(t),p=j&&j.pay;if(!p||typeof p!=='object')return null;const o={};if(typeof p.vf==='string'&&p.vf)o.vf=p.vf;if(typeof p.link==='string'&&p.link)o.link=p.link;if(typeof p.qr==='string'&&p.qr)o.qr=p.qr;if(p.pnow===false)o.pnow=false;if(p.pcod===false)o.pcod=false;return(o.vf||o.link||o.qr||o.pnow===false||o.pcod===false)?o:null}catch(e){return null}}

function qrLoad(cb){if(window.QRCode)return cb();if(_qrl){_qrl.push(cb);return}_qrl=[cb];var s=document.createElement('script');s.src='https:\x2f\x2fcdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';s.onload=function(){var q=_qrl;_qrl=null;q.forEach(function(f){try{f()}catch(e){}})};s.onerror=function(){_qrl=null};document.head.appendChild(s)}

function rcQr(){var el=$('rqrc');if(!el)return;try{var old=el.querySelector('canvas');if(old&&old.parentNode)old.parentNode.removeChild(old);var n=Math.round(Math.sqrt(QRB_.length)),qs=6,pad=24,px=n*qs,sz=px+pad*2;var cv=document.createElement('canvas');cv.width=sz;cv.height=sz;cv.style.cssText='display:block;margin:10px auto 0;width:'+sz+'px;height:'+sz+'px';var c=cv.getContext('2d');c.fillStyle='#ffffff';c.fillRect(0,0,sz,sz);c.fillStyle='#12204a';for(var r=0;r<n;r++){for(var k=0;k<n;k++){if(QRB_.charAt(r*n+k)==='1')c.fillRect(pad+k*qs,pad+r*qs,qs,qs);}}el.appendChild(cv);}catch(e){}}
function rcptShow(o){if(!o)return;_rcId=o.id;try{var _h=document.getElementById('ioshint');if(_h)_h.style.display='none'}catch(e){}if(navSt[navSt.length-1]!=='rcpt')navPush('rcpt');mineData[o.id]=o;$('rcptb').innerHTML=rcptHtml(o);rcQr();$('rcpt').className='ov rov show'}

function th(u){return String(u||'').replace(/sz=w\d+/,'sz=w480')}

function pmRender(){var a=$('pm_cod'),b=$('pm_now');if(!a||!b)return;var p=PAYINFO||{};var codOk=p.pcod!==false,nowOk=p.pnow!==false;if(!codOk&&!nowOk){codOk=true;nowOk=true}a.style.display=codOk?'':'none';b.style.display=nowOk?'':'none';if(PM==='cod'&&!codOk)PM='now';if(PM==='now'&&!nowOk)PM='cod';a.classList.toggle('on',PM==='cod'&&codOk);b.classList.toggle('on',PM==='now'&&nowOk)}

function payShow(){pmRender();const b=$('paybox');if(!b)return;const p=PAYINFO,hasM=true;if(PM!=='now'){b.innerHTML='';return}if(!hasM){b.innerHTML='<div class="note" style="background:#FFF3CD;color:#5a4300">المحل لسه ما حددش وسيلة دفع. ابعت طلبك والمحل هيتواصل معاك يأكد الدفع.</div>';return}if(payProof){b.innerHTML='<div class="note" style="background:#E8F7EE;color:#0b6b3a">✅ تم تسجيل التحويل'+(payProof.img?' مع صورة الإيصال':'')+'. طلبك هيفضل «في انتظار التأكيد» لحد ما المحل يأكد استلام المبلغ. <a href="#" onclick="payOpen();return false">تعديل بيانات التحويل</a></div>';return}b.innerHTML='<div class="note" style="background:#E7F0FF;color:#12204a"><a href="#" onclick="payOpen();return false"><b>افتح صفحة الدفع</b></a> عشان تشوف طرق الدفع وتدفع قبل ما تبعت الطلب.</div>'}


function payInv(o,tot){const allp=o.lines.length&&o.lines.every(l=>l.p!=null);if(!allp){const rw=o.lines.map(l=>'<tr><td>'+esc(l.n)+'</td><td>'+fqs(l.q,l.u)+(KG(l.u)?'':(l.u&&!/^[\d0-9]+$/.test(String(l.u))?' '+esc(l.u):''))+'</td><td>'+(l.p!=null?rd2(l.p*l.q)+' ج':'')+'</td></tr>').join('');return '<div style="margin-bottom:4px">'+esc(o.name||'')+' · '+esc(o.phone||'')+'</div><table class="rt" style="width:100%"><thead><tr><th>الصنف</th><th>الكمية</th><th>السعر</th></tr></thead><tbody>'+rw+'</tbody></table><div class="rtot"><span>الإجمالي</span><span></span></div><div class="rtot"><span>رسوم التوصيل</span><span>المحل بيحددها</span></div><div class="rnote" style="margin-top:6px">المحل هيأكد لك الإجمالي. اسأله عن المبلغ قبل ما تحوّل.</div>'}const rows=o.lines.map(l=>'<tr><td>'+esc(l.n)+'</td><td>'+fqs(l.q,l.u)+'</td><td>'+rd2(l.p*l.q)+' ج</td></tr>').join('');let h='<div style="margin-bottom:4px">'+esc(o.name||'')+' · '+esc(o.phone||'')+'</div><table class="rt" style="width:100%"><thead><tr><th>الصنف</th><th>الكمية</th><th>الإجمالي</th></tr></thead><tbody>'+rows+'</tbody></table>';let dsc=0,pdv=0;h+='<div class="rtot"><span>إجمالي الأصناف</span><span>'+tot+' ج</span></div>';if(o.disc&&o.disc.pct>0){dsc=Math.round(tot*o.disc.pct)/100;h+='<div class="rtot"><span>خصم '+o.disc.pct+'% (كود '+esc(o.disc.c)+')</span><span>-'+dsc+' ج</span></div>'}if(o.pd>0){pdv=Math.min(o.pd,Math.max(0,tot-dsc));h+='<div class="rtot"><span>خصم النقاط</span><span>-'+pdv+' ج</span></div>'}h+='<div class="rtot"><span>رسوم التوصيل</span><span>المحل بيحددها</span></div><div class="rtot"><b>المطلوب تحويله الآن</b><b>'+Math.round((tot-dsc-pdv)*100)/100+' ج</b></div>';return h}

function keepRender(){const kl=$('keepl');if(!kl||!ced)return;kl.innerHTML='';ced.keep.forEach((l,i)=>{const d=document.createElement('div');d.style.cssText='margin-top:8px;padding:8px;border:1px dashed #B0285A;border-radius:8px';const x=document.createElement('div');x.textContent=l.n+' × '+fqs(l.q,(byId[l.id]||{}).unit)+' (الصنف ده مبقاش متاح دلوقتي، بس لسه في طلبك ومش هيتشال إلا لو شيلته بنفسك)';const r=document.createElement('button');r.className='clr';r.textContent='شيل الصنف ده من الطلب';r.onclick=()=>{ced.keep.splice(i,1);keepRender();show(true)};d.append(x,r);kl.append(d)})}

function exitEdit(){if(!ced)return;const sv=ced.saved;ced=null;for(const x in q)delete q[x];Object.assign(q,sv.q);$('note').value=sv.note;$('o_name').value=sv.name;$('o_phone').value=sv.phone;$('locw').style.display='';$('o_go').textContent='ابعت الطلب عن طريق التطبيق';$('dirh').textContent='ابعت الطلب للمحل مباشرة';$('dirp').textContent=window.__dirp0||$('dirp').textContent;$('dirw').style.display='';const ow1=$('o_wa');if(ow1)ow1.style.display=SHOP.whatsapp?'':'none';$('editbar').style.display='none';show(false);list()}

function waNum(p){p=String(p==null?'':p).replace(/[\u0660-\u0669]/g,function(d){return d.charCodeAt(0)-1632}).replace(/[\u06F0-\u06F9]/g,function(d){return d.charCodeAt(0)-1776}).replace(/\D/g,'');if(p.slice(0,2)==='00')p=p.slice(2);if(/^200\d{10}$/.test(p))p=p.slice(2).replace(/^0/,'20');if(/^20\d{10}$/.test(p))return p;if(/^0\d{10}$/.test(p))return '2'+p;if(/^1\d{9}$/.test(p))return '20'+p;return p}

function openUrl(u){try{var w=window.open(u,'_blank','noopener');if(w)return}catch(e){}try{if(window.top&&window.top!==window){window.top.location.href=u;return}}catch(e2){}location.href=u}

function waMe(){return 'https:\x2f\x2fwa.me/'+waNum(SHOP.whatsapp)}

function unavShow(){var s=$('unavsec'),a=$('unavar');if(s)s.style.display=unavOpen?'block':'none';if(a)a.textContent=unavOpen?'▴':'▾'}

function secRender(){var el=$('secl');if(!el)return;var c=cats();var h='';
c.forEach(function(x,i){var its=visible().filter(function(v){return v.category===x&&v.available!==false});var wp=its.filter(function(v){return v.photos&&v.photos[0]})[0];var ph=(wp&&wp.photos[0])||'';
h+='<button class="srow'+(i==cat?' on':'')+'" onclick="secPick('+i+')">'+(ph?'<img src="'+esc(th(ph))+'" alt="">':'<img alt="">')+'<span class="nm">'+esc(x)+'</span><span class="ct">'+its.length+' صنف</span><span class="ar">\u2039</span></button>'});
var ua=(ITEMS||[]).filter(function(i){return i.available===false});
if(ua.length)h+='<button class="srow" onclick="secUnav()"><span class="nm">غير متاح دلوقتي</span><span class="ct">'+ua.length+' صنف</span><span class="ar">\u2039</span></button>';
el.innerHTML=h||'<div class="empty">مفيش أقسام</div>'}

function secOpen(){try{secRender()}catch(e){}navOpenPage('secp');page('secp')}

function srlShort(x){var m=SRLSHORT[x];if(m)return m;if(x.length>14&&x.indexOf(' ')>0)return x.split(' ')[0];return x}

function srlBuild(){var r=document.getElementById('srail');if(!r)return;var c=(typeof cats==='function')?cats():[];if(!c.length)return;r.innerHTML=c.map(function(x,i){var its=visible().filter(function(v){return v.category===x&&v.available!==false});var wp=its.filter(function(v){return v.photos&&v.photos[0]})[0];var ph=(wp&&wp.photos[0])||'';return '<button class="srl'+(i==cat?' on':'')+'" title="'+esc(x)+'" aria-label="'+esc(x)+'" onclick="catOpen('+i+');window.scrollTo(0,0)">'+'<span class="srlim">'+(ph?'<img src="'+esc(th(ph))+'" alt="" loading="lazy" decoding="async">':'')+'</span>'+'<span class="srlnm">'+esc(srlShort(x))+'</span></button>'}).join('');var bar=document.getElementById('bar');r.style.bottom=(bar&&bar.offsetHeight?bar.offsetHeight+20:76)+'px';}
function srlMark(){var r=document.getElementById('srail');if(!r)return;var b=r.querySelectorAll('.srl');for(var i=0;i<b.length;i++)b[i].classList.toggle('on',i==cat);}

function prefOpen(){try{var m=$('prefm');if(m){var on=true;try{on=localStorage.getItem('sw_mute')==='1'}catch(e){}m.textContent=on?'مكتوم':'شغال'}}catch(e){}navOpenPage('pref');page('pref')}

function mnuFill(){var l=$('mnul');if(!l)return;var c=cats();if(!c.length){l.innerHTML='<p class=fine>جاري تحميل المنيو...</p>';return}
l.innerHTML=c.map(function(x,i){var n=visible().filter(function(v){return v.category===x}).length;return '<button class="'+(i==cat?'on':'')+'" onclick="catOpen('+i+');window.scrollTo(0,0)"><span>'+esc(x)+'</span><small>'+n+' صنف</small></button>'}).join('')}

function tabs(){}
function srchMatch(i,w){const h=nz(i.name+' '+i.notes+' '+i.category+' '+(i.en||'')+' '+(i.catEn||'')+' '+(EN_ALIAS[i.name]||'')+' '+(EN_CAT[i.category]||''));return w.every(x=>h.includes(x))}

function tzInit(){var n=0;try{n=Number(LS.get('sweets_tz'))||0}catch(e){}if(n<0||n>2)n=0;tzSet(n)}
function __h2r(h){h=String(h).replace('#','');if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}

function __rgb2hsl(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2,d=mx-mn;if(d){s=l>0.5?d/(2-mx-mn):d/(mx+mn);if(mx===r)h=((g-b)/d+(g<b?6:0))/6;else if(mx===g)h=((b-r)/d+2)/6;else h=((r-g)/d+4)/6;}return [h*360,s,l];}

function __hsl2rgb(h,s,l){h=((h%360)+360)%360/360;function f(p,q,t){if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;}if(s===0){var v=Math.round(l*255);return [v,v,v];}var q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;return [Math.round(f(p,q,h+1/3)*255),Math.round(f(p,q,h)*255),Math.round(f(p,q,h-1/3)*255)];}

function __isRose(r,g,b){var x=__rgb2hsl(r,g,b);return x[1]>=0.12&&x[0]>=305&&x[0]<=360;}

function __parseC(v){var m=String(v).match(/rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);if(!m)return null;return [Math.round(+m[1]),Math.round(+m[2]),Math.round(+m[3])];}

function __thSweep(name){
  var tgt=__h2r(__thMap[name]||__thMap.rose);var th=__rgb2hsl(tgt[0],tgt[1],tgt[2])[0];
  var css='rgb('+tgt[0]+', '+tgt[1]+', '+tgt[2]+')';
  var all=document.querySelectorAll('*');var n=0;
  for(var i=0;i<all.length;i++){
    var e=all[i],cs;try{cs=getComputedStyle(e)}catch(err){continue}
    var props=[['backgroundColor','thb'],['color','thf'],['borderTopColor','thbt']];
    for(var k=0;k<props.length;k++){
      var src=e.dataset[props[k][1]];if(src===undefined){src=cs[props[k][0]];e.dataset[props[k][1]]=src;}
      var rgb=__parseC(src);if(!rgb||!__isRose(rgb[0],rgb[1],rgb[2]))continue;
      var hsl=__rgb2hsl(rgb[0],rgb[1],rgb[2]);var nc=__hsl2rgb(th,hsl[1],hsl[2]);
      e.style.setProperty(props[k][0].replace(/[A-Z]/g,function(c){return '-'+c.toLowerCase()}),'rgb('+nc[0]+','+nc[1]+','+nc[2]+')','important');n++;
    }
    var bg=cs.backgroundImage;
    if(bg&&bg.indexOf('gradient')>=0){
      var srcb=e.dataset.thbg;if(srcb===undefined){srcb=bg;e.dataset.thbg=bg;}
      var out=srcb.replace(/rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)[^)]*\)/g,function(all2,a,b,c){var r=Math.round(+a),g=Math.round(+b),bl=Math.round(+c);if(!__isRose(r,g,bl))return all2;var hsl=__rgb2hsl(r,g,bl);var nc=__hsl2rgb(th,hsl[1],hsl[2]);return 'rgb('+nc[0]+','+nc[1]+','+nc[2]+')';});
      if(out!==srcb){e.style.setProperty('background-image',out,'important');n++;}
    }
  }
  return n;
}

function __thCur(){try{return LS.get('sweets_th')||'rose'}catch(e){return 'rose'}}

function __thHook(){try{__thSweep(__thCur())}catch(e){}if(window.__thObs)return;try{window.__thObs=new MutationObserver(function(){clearTimeout(window.__thT);window.__thT=setTimeout(function(){try{__thSweep(__thCur())}catch(e){}},140)});window.__thObs.observe(document.body,{childList:true,subtree:true})}catch(e){}}


function thInit(){var n='rose';try{n=LS.get('sweets_th')||'rose'}catch(e){}thSet(n);try{__thHook()}catch(e){}}
function csetOpen(){try{navOpenPage('cset')}catch(e){}try{page('cset')}catch(e){}thInit();try{var m=$('prefm');if(m){var on=false;try{on=localStorage.getItem('sw_mute')==='1'}catch(e){}m.textContent=on?'مكتوم':'شغال'}}catch(e){}}

function phNorm(v){v=String(v||'').replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[\u06F0-\u06F9]/g,function(c){return c.charCodeAt(0)-1776}).replace(/[\s\-().]/g,'');if(v.charAt(0)==='+')v=v.slice(1);else if(v.slice(0,2)==='00')v=v.slice(2);var m=/^20(1\d{9})$/.exec(v);if(m)v='0'+m[1];return /^01[0125]\d{8}$/.test(v)?v:''}

async function setgUpd(){const b=$('sgub'),m=$('sgum');b.disabled=true;m.textContent='بيتحقق من التحديث...';let r='';try{r=await appUpd()}catch(e){}b.disabled=false;const cur=appCur();m.textContent=r==='apk'?'فيه نسخة جديدة من التطبيق. هتتحمل دلوقتي وتظهرلك شاشة تثبيت، اضغط تثبيت.':r==='ui'?'اتحدّث، هيتفتح من جديد...':r==='net'?'مفيش اتصال بالنت دلوقتي. جرّب تاني.':'التطبيق على آخر نسخة ✓'+(cur?' (رقم النسخة '+cur+')':'')}

function stepsHtml(o){if(o.st==='cx')return '';const a=o.st==='done'?5:o.st==='out'?4:o.st==='ready'?3:o.st==='prep'?2:1;const n=['استلمنا الطلب','بيتجهّز','اتجهّز','خرج للتوصيل','اتسلّم'];return '<div class="stp">'+n.map((t,i)=>'<div class="'+(i<a?'on':'')+(i===a-1?' cur':'')+'"><i>'+(i<a?'✓':(i+1))+'</i>'+t+'</div>').join('')+'</div>'}

function list(){const L=$('list');const c=cats();
if(QRY){const W=nz(QRY).split(/\s+/).filter(Boolean);const A=visible().filter(i=>srchMatch(i,W));L.innerHTML=A.length?A.map(cardHtml).join(''):'<div class="empty">مفيش أصناف مطابقة</div>';return}
const fvn=favItems().length;const fvt=fvn?`<div class="card tile" onclick="favOpen()"><b>❤ المفضلة</b><small>${fvn} صنف</small></div>`:'';
const si=c.findIndex(x=>nz(x).indexOf('تشكيل')>=0);let big='';
if(si>=0){const items=visible().filter(v=>v.category===c[si]);const wp=items.find(v=>v.photos&&v.photos[0]);const ph=(wp&&wp.photos[0])||'';
big=`<div class="card bigtile" onclick="catOpen(${si})">${ph?`<img src="${esc(th(ph))}" alt="${esc(c[si])}" decoding="async">`:''}<span class="bt"><b>${esc(c[si])}</b><small>${items.length} صنف</small></span></div>`}
L.innerHTML=(fvt+big)||'<div class="empty">مفيش أصناف متاحة دلوقتي</div>'}

function renderCatList(){const el=$('catlist');if(!el)return;if(!(ITEMS||[]).length){el.innerHTML='<div class="note">جاري تحميل المنيو...</div>';return}
if(QRY){const W=nz(QRY).split(/\s+/).filter(Boolean);const A=visible().filter(i=>srchMatch(i,W));el.innerHTML=A.length?A.map(cardHtml).join(''):'<div class="empty">مفيش أصناف مطابقة</div>';const _h0=$('cath');if(_h0)_h0.textContent='نتيجة البحث';return}
const c=cats()[cat];const _h1=$('cath');if(_h1)_h1.textContent=c||'';const L=FAVMODE?favItems():visible().filter(i=>i.category===c);el.innerHTML=L.length?L.map(cardHtml).join(''):'<div class="empty">مفيش أصناف متاحة دلوقتي</div>'}

function upd(){const c=cnt();const b=$('nvc');if(b){b.textContent=c||'';b.classList.toggle('on',c>0)}const h=$('hbdg');if(h){h.textContent=c||'';h.classList.toggle('on',c>0)}}

function navPush(x){navSt.push(x);try{history.pushState({},'')}catch(e){}}

function navDrop(x){var i=navSt.lastIndexOf(x);if(i<0)return;navSt.splice(i,1);if(i===navSt.length){navSup++;try{history.back()}catch(e){}}}

function navOpenPage(id){var t=navSt[navSt.length-1];if(t===id)return;if(t==='mnu'){navSt[navSt.length-1]=id;$('mnu').classList.remove('on')}else navPush(id)}

function navTop(){for(var i=navSt.length-1;i>=0;i--)if(PGV.indexOf(navSt[i])>=0)return navSt[i];return null}

function showNavTop(){var p=navTop()||'home';inCart=(p==='cart');page(p)}

function navReset(p){var n=navSt.length;navSt.length=0;if(n){navSup++;try{history.go(-n)}catch(e){}}inCart=false;page(p)}

function setSetup(c){try{var j=typeof c==='string'?JSON.parse(c):c;if(j&&typeof j.setup==='boolean')SETUP=j.setup}catch(e){}}

function gate(){page('home')}

function aerrc(r){if(!r)return'مفيش اتصال بالإنترنت';switch(r.error){case'wait':return'استنى '+r.retry+' ثانية وجرّب تاني';case'pw':return'الإيميل أو كلمة السر غلط';case'code':return'الكود غلط أو انتهى';case'weak':return'الرقم السري لازم يكون 6 أرقام بالظبط، من غير حروف، ومش متكرر ولا سهل. وللمدير 12 خانة أو أكتر';case'same':return'كلمة السر مستخدمة قبل كده، اختار غيرها';case'mail':return'ماقدرناش نبعت الإيميل دلوقتي، جرّب بعد شوية';case'soon':return'الكود اتبعت من أقل من دقيقتين، استنى شوية وشوف إيميلك';case'mailcap':return'وصلنا للحد اليومي للأكواد، جرّب بكرة';case'email':return'اكتب إيميل صحيح';case'name':return'اكتب اسم المحل';case'whatsapp':return'رقم الواتساب غلط';case'vf':return'رقم فودافون كاش غلط';case'link':return'لينك الدفع لازم يبدأ بـ https';case'done':return'المحل متسجل قبل كده. سجّل دخولك';default:return'حصل خطأ، جرّب تاني'}}

function cartRestore(){try{var j=LS.get('sweets_ck');if(!j)return;if(!Object.keys(byId).length)return;LS.set('sweets_ck','');var c=JSON.parse(j);if(!c||Date.now()-c.t>600000)return;var n=0;for(var k in c.q){if(byId[k]&&byId[k].available&&Number(c.q[k])>0){q[k]=Number(c.q[k]);n++}}if($('note')&&c.note&&!$('note').value)$('note').value=c.note;if(n){list();upd();swToast('السلة رجعت زي ما هي ✅')}}catch(e){}}

function autoUi(){try{if(!(window.Native&&Native.uiRefresh))return;var n=Date.now(),l=Number(localStorage.getItem('sw_aui')||0);if(n-l<120000)return;localStorage.setItem('sw_aui',String(n));var id='r'+(++seq);pend[id]=function(x){try{var r=JSON.parse(x);if(r&&r.ok&&r.changed){if(Object.keys(q).length===0){if(swRlOk())swReload()}else{var u=document.getElementById('uibar');if(!u){u=document.createElement('div');u.id='uibar';u.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99999;background:#14451f;color:#fff;padding:10px;text-align:center;font-size:14px';u.innerHTML='فيه تحديث جديد للتطبيق. <button style="margin-inline-start:8px;padding:4px 12px" onclick="cartKeep();localStorage.setItem(\'sw_aui\',\'0\');swReload()">حدّث دلوقتي</button> <small>(السلة هتفضل)</small>';document.body.appendChild(u)}}}}catch(e){}};Native.uiRefresh(id);setTimeout(function(){delete pend[id]},40000)}catch(e){}}

function paybarUpd(){var b=document.getElementById('paybar');if(!b)return;var ok=false;try{var c=document.getElementById('cart');ok=!!(c&&c.className.indexOf('show')>=0)&&cnt()>0&&!!SHOP.apiUrl&&!window.__EMPTY}catch(e){ok=false}b.className=ok?'on':'';
try{var nb=document.getElementById('bar');var navTop=nb?Math.round(nb.getBoundingClientRect().top):(window.innerHeight-82);var navH=Math.max(0,window.innerHeight-navTop);b.style.bottom=navH+'px';var ct=document.getElementById('cart');var bh=parseFloat(getComputedStyle(b).height)||66;if(ct)ct.style.paddingBottom=(ok?(bh+navH+18):0)+'px';var mb=document.getElementById('musb');if(mb)mb.style.bottom=(ok?(navH+bh+12):(navH+10))+'px'}catch(e){}
if(!ok)return;
var e=Object.entries(q),priced=e.length&&e.every(function(x){return pv(byId[x[0]])}),sub=e.reduce(function(s,x){return s+byId[x[0]].price*x[1]},0);
var t=document.getElementById('pb_tot');if(t)t.textContent=priced?rd2(sub)+' ج':'';
var m=document.getElementById('pb_pm');if(m)m.textContent=PM==='now'?'الدفع الآن':'الدفع عند الاستلام';
var g=document.getElementById('pb_go');if(g)g.textContent=ced?'احفظ التعديل':'تأكيد الطلب';try{var _og=document.getElementById('o_go');if(_og)_og.style.display='none'}catch(e){}}

function trkShow(o){try{if(o&&o.id&&o.sec)myAdd({id:o.id,sec:o.sec,st:o.st})}catch(e){}var b=$('trk_out');if(!b||!o)return;var t=o.st==='cx'?'الطلب اتلغى':(o.st==='done'?'اتسلّم':o.st==='out'?'خرج للتوصيل':o.st==='ready'?'اتجهّز':o.st==='prep'?'بيتجهز':'استلمنا طلبك');
b.innerHTML='<div class="sumcard"><div class="srow"><span>رقم الطلب</span><b style="direction:ltr">'+esc(ref(o.id))+'</b></div><div class="srow"><span>الحالة</span><b>'+esc(t)+'</b></div><div class="srow stot"><span>الإجمالي</span><b>'+(o.tot!=null?esc(rd2(o.tot)+' ج'):'حسب التأكيد')+'</b></div></div>'+(o.st==='cx'?'':'<div class="tcard">'+stepsHtml(o)+'</div>')+(o.st==='out'?'<div class="tcard" style="padding:10px 12px"><b>🛵 مكان المندوب</b><div id="trkmini" style="height:190px;border-radius:12px;overflow:hidden;margin:8px 0;background:#eee"></div><div id="trkminote" class="fine" role="status">بنجيب مكان المندوب...</div><div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn" style="flex:1;min-width:140px;padding:10px 12px;font-size:13px" onclick="trkMapOpen(\x27'+esc(o.id)+'\x27)">🗺 افتح الخريطة كاملة</button><button class="btn sec" id="trkming" style="flex:1;min-width:140px;padding:10px 12px;font-size:13px;display:none" onclick="try{openUrl(\x27https://www.google.com/maps?q=\x27+trkMiniQ());return false}catch(e){return true}">📍 افتح في خرائط جوجل</button></div></div>':'');if(o.st==='out')trkMiniStart(o.id);else trkMiniStop()}

function trkMiniQ(){return TM.la!=null?(TM.la+','+TM.ln):''}

function LANDI(){try{const c=cats();if(!c||!c.length)return -1;return c.findIndex(function(x){return String(x).indexOf('تشكيل')>=0})}catch(e){return -1}}

function page(p){if(p==='home'){const _li=LANDI();if(_li>=0){p='catpage';FAVMODE=false;cat=_li;const _h=$('cath');if(_h)_h.textContent=cats()[cat]||'';try{renderCatList()}catch(e){}}}
['home','cart','mine','catpage','secp','setg','cset','offp','acct','rvp','priv','trk','pref','socm','prof','chpw','fbk','myinfo','help'].forEach(x=>{const e=$(x);if(e)e.className='page'+(x==p?' show':'')});try{if(p!=='priv'&&p!=='trk'&&!AUTH.tok()&&!GUEST){const _l=$('lgn');if(_l&&_l.style.display==='none')lgnShow()}}catch(e){}const _li2=LANDI();const _land=(p==='catpage'&&cat===_li2&&_li2>=0);
document.querySelectorAll('#bar .nv').forEach(b=>b.classList.toggle('on',b.dataset.p===p||(_land&&b.dataset.p==='home')||(p==='secp'&&b.dataset.p==='mnu')));
try{const _bk=document.querySelector('#catpage .back');if(_bk)_bk.style.display=_land?'none':'';const _ls=$('landsrch');if(_ls)_ls.style.display=_land?'':'none'}catch(e){}const bar=$('bar');if(bar)bar.style.display='';try{paybarUpd()}catch(e){}window.scrollTo(0,0)}

function emptyUi(n){var em=!n;var ce=$('cempty');if(ce)ce.style.display=em?'block':'none';var rw=$('rows');if(rw)rw.style.display=em?'none':'';['note','adch','locw','crow_cod','codewrap','o_cm'].forEach(function(k){var e2=$(k);if(e2&&em)e2.style.display='none'});var xb=document.getElementById('xtbox');if(xb)xb.style.display=em?'none':'';var cl=$('clrcart');if(cl)cl.style.display=em?'none':'';var vl=$('verl');if(vl)vl.style.display=em?'none':'';window.__EMPTY=em;var lb=$('loybox');if(lb)lb.style.display=em?'none':'';}

function main(){if(ced){const m=$('o_msg');m.style.color='#a00';m.textContent='ده تعديل لطلب مبعوت. اضغط «احفظ التعديل».';return}if(cnt()==0)return;if(!inCart){show(true);return}
let t='السلام عليكم، عايز أطلب من '+SHOP.name+':\n'+Object.entries(q).map(([id,n])=>'- '+byId[id].name+' × '+fqs(n,byId[id].unit)).join('\n');
const n=$('note').value.trim();if(n)t+='\nملاحظات: '+n;t+=PM==='now'?'\nالدفع: هدفع دلوقتي (فودافون كاش أو اللينك)':'\nالدفع: عند الاستلام';
if(lastOrd&&lastOrd.ambig){if(!lastOrd.waOk){lastOrd.waOk=true;const m=$('o_msg');m.style.color='#a00';m.textContent='الطلب المباشر (رقم '+ref(lastOrd.id)+') ممكن يكون وصل المحل. لو كمّلت على واتساب هنكتب الرقم في الرسالة عشان المحل ما يكررش الطلب. اضغط زر واتساب تاني للمتابعة.';return}t+='\nرقم الطلب من التطبيق: '+ref(lastOrd.id)+' (ممكن يكون وصل مباشرة)'}
if(loc)t+='\nموقعي: '+mapUrl(loc);
openUrl(waMe()+'?text='+encodeURIComponent(t))}

function PSL(a,e){return (typeof LANG!=='undefined'&&LANG==='en')?e:a}

function pUnit(i){var u=String((i&&i.unit)||'').trim();if(u==='1'||u==='\u0661'||u==='1.0'||u==='01')return '';return u}

function pDraw(){var i=byId[PSID];if(!i)return;var n=q[PSID]||0;
var im=$('ps_img');if(im){var p=i.photos[0]||'';im.src=p?th(p):'';im.parentNode.style.display=p?'':'none'}
var c=$('ps_cnt');if(c)c.textContent=(i.photos.length>1)?(i.photos.length+' '+PSL('صور','photos')):'';
var nm=$('ps_n');if(nm)nm.textContent=i.name||'';
var pr=$('ps_p');if(pr){var u=pUnit(i);pr.textContent=pv(i)?(rd2(i.price)+' '+(PSL('ج','EGP'))+(u?' / '+u:'')):''}
var nt=$('ps_nt');if(nt){nt.textContent=i.notes?(PSL('ملاحظات: ','Notes: ')+i.notes):'';nt.style.display=i.notes?'':'none'}
var qb=$('ps_q');if(qb){var st=stepOf(PSID);qb.innerHTML='<b>'+PSL('الكمية','Quantity')+'</b><div class="pc"><button aria-label="-" onclick="pCh(-'+st+')" '+(n?'':'disabled')+'>\u2212</button><span>'+(n?fqs(n,i.unit):0)+'</span><button aria-label="+" onclick="pCh('+st+')" '+(n>=SHOP.maxQty?'disabled':'')+'>+</button></div>'}
var b=$('ps_b');if(b){var lab=PSL('أضف للسلة','Add to cart');b.textContent=pv(i)?(lab+' \u00b7 '+rd2(n?i.price*n:i.price)+' '+PSL('ج','EGP')):lab}}

function galT(i,k){$('gt').textContent=i.name+' · '+(k+1)+' / '+i.photos.length}

function auMyB(){var m=document.querySelector('meta[name=swbuild]');return m?m.content:''}

function auBusy(){try{var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return true;var ids=['note','o_name','o_phone','o_code','rnote','pay_ref','xt_addr','xt_time','xt_gift','xt_gmsg','rv_c','ac_n','ac_p','ac_a'];for(var i=0;i<ids.length;i++){var e=document.getElementById(ids[i]);if(e&&e.value&&e.type!=='checkbox'&&e.type!=='radio'&&e.type!=='hidden'&&e.getClientRects().length>0)return true}}catch(e){}return false}

function auRemoteBuild(){return new Promise(function(res){try{if(!(window.Native&&Native.request)){res(null);return}var id='r'+(++seq);pend[id]=function(x){try{if(!x){res(null);return}var h=String(x);if(h.length<20000||h.indexOf('adminGo')<0){res(null);return}var m=h.slice(0,4000).match(/name="swbuild"\s+content="([^"]*)"/);res(m?m[1]:null)}catch(e){res(null)}};Native.request(id,'GET','https:\x2f\x2fdrive.usercontent.google.com/download?id=DEMO_FILE_ID&export=download&confirm=t&sw='+Date.now(),'');setTimeout(function(){if(pend[id]){delete pend[id];res(null)}},25000)}catch(e){res(null)}})}

async function autoUpd(force){
  if(!(window.Native&&Native.uiRefresh))return;
  if(AU.session)return;AU.session=1;
  var n=Date.now();if(AU.run||(!force&&n-AU.t<90000))return;AU.run=1;AU.t=n;
  try{
    var r=await new Promise(function(res){var id='r'+(++seq);pend[id]=function(x){try{res(JSON.parse(x))}catch(e){res({e:'err'})}};Native.uiRefresh(id);setTimeout(function(){if(pend[id]){delete pend[id];res({e:'net'})}},30000)});
    var rb=await auRemoteBuild(),mine=auMyB();
    var need=(rb&&mine)?(swRn(rb)>swRn(mine)):!!(r&&r.ok&&r.changed);
    if(need){var key=String(rb||'x');AU.tries[key]=(AU.tries[key]||0)+1;if(AU.tries[key]>2)need=false}
    if(need){try{var id2='r'+(++seq);Native.uiRefresh(id2)}catch(e){}}
  }catch(e){}
  AU.run=0}

function auApply(){clearTimeout(AU.tm);if(auBusy()){AU.tm=setTimeout(auApply,20000);return}
  try{swToast('فيه تحديث جديد، بيتطبّق دلوقتي...');cartKeep()}catch(e){}
  setTimeout(function(){if(auBusy()){AU.tm=setTimeout(auApply,20000);return}if(swRlOk())swReload()},1200)}

function lgnHide(){const d=$('lgn');if(d)d.style.display='none';try{var _nv2=$('bar');if(_nv2)_nv2.style.display=''}catch(e){}}

function lgnDone(t,p){AUTH.set(t,p);lgnHide();try{refresh()}catch(e){}try{swToast('أهلًا بيك 👋')}catch(e){}try{if(WANTBTN)replayWanted();else if(WANTCART)cartRoute()}catch(e){}}

function lgnErr(r){if(!r)return'مقدرش أوصل للمحل دلوقتي. جرّب تاني';const m={phone:'اكتب رقم موبايل مصري صحيح من 11 رقم',email:'اكتب إيميل صحيح',exists:'الرقم ده معمول بيه حساب. سجّل دخولك',pw:'رقم الموبايل أو كلمة السر غلط',code:'الكود غلط أو انتهى. اطلب كود جديد',wait:'استنى '+(r.retry||60)+' ثانية وجرّب تاني',mail:'ماقدرناش نبعت الإيميل دلوقتي، جرّب بعد شوية',soon:'الكود اتبعت من أقل من دقيقتين، استنى شوية وشوف إيميلك',mailcap:'وصلنا للحد اليومي للأكواد، جرّب بكرة',login:'سجّل دخولك الأول',blocked:'الحساب ده محظور. كلّم المحل',suspended:'الحساب ده موقوف مؤقتًا. كلّم المحل',weak:'كلمة السر لازم تكون 6 خانات أو أكتر'};return m[r.error]||('حصلت مشكلة: '+(r.error||''))}

function lgnRender(){const b=$('lgnb');if(!b)return;const s=LG.step;let h='';
const msg='<p class="fine" id="lgnm" style="color:#a00;min-height:18px"></p>';
if(s==='phone'){h='<div class="lgph"><span class="ccin">+20</span><input type="tel" id="lg_ph" maxlength="14" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx"></div><button class="btn" style="width:100%;margin-top:12px" onclick="lgnPhone()">التالي</button>'+msg}
else if(s==='password'){h='<h3 style="margin:6px 0">أهلًا بيك من تاني</h3><p class="fine">اكتب كلمة السر لرقم <b style="direction:ltr;display:inline-block">'+esc(LG.ph)+'</b></p><div style="position:relative"><input type="password" id="lg_pw" maxlength="200" autocomplete="current-password" placeholder="كلمة السر" style="text-align:left;direction:ltr;padding-right:40px"><button type="button" tabindex="-1" onclick="pwEye(this)" style="position:absolute;top:50%;transform:translateY(-50%);right:6px;background:none;border:0;cursor:pointer;padding:4px;color:#8f1d49"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button></div><button class="btn" style="width:100%;margin-top:10px" onclick="lgnLogin()">دخول</button>'+msg+'<p class="fine"><a href="#" onclick="lgnShow(\'forgot\');return false" style="color:#8f1d49">نسيت كلمة السر؟</a> · <a href="#" onclick="lgnShow(\'phone\');return false" style="color:#8f1d49">غيّر الرقم</a></p>'}
else if(s==='mustchpw'){h='<h3 style="margin:6px 0">لازم تغيّر كلمة السر</h3><p class="fine">المحل جهّزلك كلمة سر مؤقتة. اختار كلمة سر جديدة عشان تكمّل.</p><div style="position:relative"><input type="password" id="lg_pw" maxlength="200" autocomplete="new-password" placeholder="كلمة سر جديدة (6 خانات أو أكتر)" style="text-align:left;direction:ltr;padding-right:40px"><button type="button" tabindex="-1" onclick="pwEye(this)" style="position:absolute;top:50%;transform:translateY(-50%);right:6px;background:none;border:0;cursor:pointer;padding:4px;color:#8f1d49"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></button></div><input type="password" id="lg_pw2" maxlength="200" autocomplete="new-password" placeholder="تأكيد كلمة السر" style="text-align:left;direction:ltr;margin-top:8px"><button class="btn" style="width:100%;margin-top:10px" onclick="lgnMustChpw()">حفظ ودخول</button>'+msg}
else if(s==='newpw'){h='<h3 style="margin:6px 0">اعمل حساب جديد</h3><p class="fine">اختار كلمة سر لحسابك على رقم <b style="direction:ltr;display:inline-block">'+esc(LG.ph)+'</b>، وبعد كده تدخل بيها على طول.</p><div style="position:relative"><input type="password" id="lg_pw" maxlength="200" autocomplete="new-password" placeholder="كلمة سر (6 خانات أو أكتر)" style="text-align:left;direction:ltr;padding-right:40px"><button type="button" tabindex="-1" onclick="pwEye(this)" style="position:absolute;top:50%;transform:translateY(-50%);right:6px;background:none;border:0;cursor:pointer;padding:4px;color:#8f1d49">'+EYE+'</button></div><input type="password" id="lg_pw2" maxlength="200" autocomplete="new-password" placeholder="تأكيد كلمة السر" style="text-align:left;direction:ltr;margin-top:8px"><button class="btn" style="width:100%;margin-top:10px" onclick="lgnNew()">إنشاء الحساب</button>'+msg+'<p class="fine"><a href="#" onclick="lgnShow(\'phone\');return false" style="color:#8f1d49">رجوع</a></p>'}
else if(s==='forgot'){h='<h3 style="margin:6px 0">نسيت كلمة السر</h3><p class="fine">كلّم المحل على واتساب <b style="direction:ltr;display:inline-block">'+esc(SHOP.whatsapp||'01000000000')+'</b> وهما يحطّولك كلمة سر جديدة، وبعدها ادخل بيها عادي.</p><button type="button" class="btn" style="width:100%;margin-top:10px" onclick="shopWa()">واتساب المحل</button>'+msg+'<p class="fine"><a href="#" onclick="lgnShow(\'password\');return false" style="color:#8f1d49">رجوع</a></p>'}

b.innerHTML=h;}


function fOk(e){if(!e)return;e.classList.remove('bad');var a=e.closest('label')||e.closest('.row')||e;var n=a.nextElementSibling;if(n&&n.classList&&n.classList.contains('fe')&&n.dataset.f===e.id)n.remove()}

function fErr(id,t,k,nf){var e=document.getElementById(id);if(!e)return false;e.classList.add('bad');e.dataset.k=k||'nz';var a=e.closest('label')||e.closest('.row')||e;var n=a.nextElementSibling;if(!(n&&n.classList&&n.classList.contains('fe')&&n.dataset.f===id)){n=document.createElement('small');n.className='fe';n.dataset.f=id;n.setAttribute('role','alert');a.insertAdjacentElement('afterend',n)}n.textContent=t;if(!nf){try{e.scrollIntoView({block:'center',behavior:'smooth'})}catch(x){}try{e.focus({preventScroll:true})}catch(x){}}return true}

function fVal(e){var v=String(e.value||'');var k=e.dataset.k;if(k==='name')return nmOk(v);if(k==='ph')return !!phNorm(v);if(k==='pw6')return v.length>=6;if(k==='em')return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim());if(k==='mt'){var p=document.getElementById('lg_pw');return !!v&&(!p||p.value===v)}return v.trim().length>0}

function nmOk(v){v=String(v||'').replace(/\s+/g,' ').trim();if(v.length<2)return false;if((v.match(/[A-Za-z\u0621-\u064A]/g)||[]).length<2)return false;if((v.match(/\d|[٠-٩]/g)||[]).length>=5)return false;return true}

function ordChk(){var nm=document.getElementById('o_name'),ph=document.getElementById('o_phone');var bn=!nmOk(nm.value),pv=phNorm(ph.value),bp=!pv;if(!bn)fOk(nm);if(!bp)fOk(ph);if(bn)fErr('o_name',nm.value.trim()?'اكتب اسمك بحرفين على الأقل، من غير رقم الموبايل':'اكتب الاسم','name');if(bp)fErr('o_phone',ph.value.trim()?'رقم غير صحيح':'اكتب رقم التليفون','ph',bn);var pk=document.querySelector('input[name=xt_m]:checked'),pickup=!!(pk&&pk.value==='p'),ad=document.getElementById('xt_addr'),ba=!!(ad&&!pickup&&!String(ad.value||'').trim());if(ad&&!ba)fOk(ad);if(ba)fErr('xt_addr','اكتب عنوان التوصيل','addr',bn||bp);return bn||bp||ba}


function lgnMsg(t,c){const m=$('lgnm');if(m){m.textContent=t;m.style.color=c||'#a00'}}
function cartRoute(){var n=0;function go(){try{if(typeof show==='function'){show(true);return}if(typeof page==='function'){inCart=true;page('cart');return}}catch(e){}if(++n<25)setTimeout(go,200)}go()}
function lgnGo(m){try{LG.pref=m}catch(e){}try{lgnPhone()}catch(e){}}
function lgnPref(){var b=$('lgnb');if(!b)return;var s=LG.step;if(s!=='phone'&&s!=='password'&&s!=='newpw')return;if(b.querySelector('#lgnpref'))return;var d=document.createElement('div');d.id='lgnpref';d.style.cssText='display:flex;gap:8px;margin:6px 0 12px';function mk(l,m,on){var x=document.createElement('button');x.type='button';x.className='btn';x.style.cssText='flex:1;font-size:13px;padding:11px 4px;'+(on?'':'background:#fff;color:#8f1d49;border:1.5px solid #8f1d49;box-shadow:none');x.textContent=l;x.onclick=function(){lgnGo(m)};return x}d.appendChild(mk('تسجيل الدخول','login',LG.pref!=='new'));d.appendChild(mk('اعمل حساب جديد','new',LG.pref==='new'));b.insertBefore(d,b.firstChild)}
function gateOk(el){if(!el||!el.closest)return false;if(el.closest('#lgn')||el.closest('.lgn')||el.closest('#lgnapk')||el.closest('#webapp')||el.closest('#priv'))return false;if(el.closest('#o_wa')||el.closest('#dirw'))return false;var o=(el.getAttribute&&(el.getAttribute('onclick')||''))||'';if(o.indexOf('webApk')>=0||o.indexOf('adminGo')>=0||o.indexOf('lgnGo')>=0||o.indexOf('lgnShow')>=0||o.indexOf('sendWa')>=0)return false;if(el.tagName==='A'){var h=(el.getAttribute('href')||'');if(h.indexOf('privacy')>=0||h.indexOf('terms')>=0||h.indexOf('usercontent')>=0||h.indexOf('drive.google')>=0||h.indexOf('.apk')>=0||h.indexOf('wa.me')>=0||h.indexOf('whatsapp')>=0)return false}return true}
function replayWanted(){var el=WANTBTN,p=WANTP;WANTBTN=null;WANTP='';if(!el)return;try{REPLAY=true;if(el.isConnected){el.click()}else if(p){try{page(p)}catch(e){}}}catch(e){}setTimeout(function(){REPLAY=false},80)}

/* Android Back: close the top-most thing first, otherwise do exactly what the on-screen back button does. Home returns false so the app may exit. */
function roseBack(){try{
const pss=$('ps');if(pss&&pss.classList.contains('show')){pClose();return true}
const ov=$('ov');if(ov&&ov.classList.contains('show')){gal(false);return true}
const rc=$('rcpt');if(rc&&rc.classList.contains('show')){rcptClose();return true}
const m=$('mnu');if(m&&m.classList.contains('on')){mnu(false);return true}
const b=document.querySelector('.page.show .back');if(b&&b.offsetParent!==null){b.click();return true}
if(document.querySelector('.page.show')&&document.querySelector('.page.show').id==='home'){const n=cats().length;while(catH.length){const p=catH.pop();if(p!==cat&&p<n){cat=p;tabs();list();window.scrollTo(0,0);return true}}}
return false}catch(e){return false}}

function promoTxt(L,p){if(!p||!p.c)return;L.push('','🎁 هدية لطلبك الجاي');if(p.m)L.push(p.m);L.push('استخدم الكود '+p.c+' واحصل على خصم '+Number(p.pct)+'%');if(p.exp)L.push('ينتهي: '+new Date(p.exp).toLocaleDateString('ar-EG-u-nu-latn',{day:'numeric',month:'numeric',year:'numeric'}))}

function offStop(){if(OT){clearInterval(OT);OT=null}if(ORT){clearTimeout(ORT);ORT=null}}

function offIdx(){var w=$('osw');if(!w||w.children.length<2)return 0;var step=Math.abs(w.children[1].offsetLeft-w.children[0].offsetLeft)||w.clientWidth||1;return Math.min(w.children.length-1,Math.round(Math.abs(w.scrollLeft)/step))}

function offGo(i){var w=$('osw');if(!w||!w.children.length)return;var n=w.children.length;if(i<0)i=n-1;if(i>=n)i=0;var step=(n>1)?Math.abs(w.children[1].offsetLeft-w.children[0].offsetLeft):0;if(!step)step=w.clientWidth||1;var rtl=false;try{rtl=(getComputedStyle(w).direction==='rtl')}catch(e){}var x=(rtl?-1:1)*i*step;try{w.scrollTo({left:x,behavior:'smooth'})}catch(e){w.scrollLeft=x}}

function offAuto(){offStop();var w=$('osw');if(!w||w.children.length<2)return;OT=setInterval(function(){var w2=$('osw');if(!w2||w2.children.length<2)return;offGo(offIdx()+1)},4000)}

function offHold(){offStop()}

function offResume(){offStop();ORT=setTimeout(function(){ORT=null;offAuto()},400)}

function offHas(x){if(!(x&&String(x.t||'').trim()&&x.pub!==false&&(!x.exp||x.exp>Date.now())))return false;if(x.img||String(x.x||'').trim())return true;var it=x.itemId?byId[x.itemId]:null;if(!it)return false;return !!(it.photos&&it.photos[0])}

function offFrom(t){var j=JSON.parse(t);OFFERS=Array.isArray(j.offers)?j.offers.filter(offHas).slice(0,24):[];offRender()}

function offRender(){try{offStop()}catch(e){}var s=$('offstrip');if(s)s.style.display='none';var box=$('offslider'),w=$('osw'),d=$('osd');if(!box||!w||!d)return;if(!OFFERS.length){offStop();box.style.display='none';return}
var imgs=[];try{imgs=ITEMS.map(function(x){return x.photos&&x.photos[0]}).filter(Boolean).slice(0,6)}catch(e){}
var L=OFFERS;
w.innerHTML=L.map(function(o,i){var aid=(o.itemId&&byId[o.itemId])?String(o.itemId):'';var im=o.img?String(o.img):((aid&&byId[aid].photos&&byId[aid].photos[0])?th(byId[aid].photos[0]):'');var on=aid?('adOpen(\''+aid.replace(/'/g,'')+'\')'):'offOpen()';if(o.dz&&o.img)return '<div class="osl'+(i?'':' on')+'" onclick="'+on+'"><img class="full" src="'+esc(o.img)+'" alt="" decoding="async"'+(i?' loading="lazy"':' fetchpriority="high"')+'></div>';return '<div class="osl'+(i?'':' on')+'" onclick="'+on+'">'+(im?'<img class="bg" src="'+esc(im)+'" alt=""><img class="fg" src="'+esc(im)+'" alt="" loading="lazy">':'')+'<div class="sh"></div><div class="tx"><b>'+esc(o.t||'')+'</b>'+(aid&&o.sub?'<small>'+esc(o.sub)+'</small>':'')+'<span>'+((o.k==='a')?'متوفر الآن':((Number(o.p1)>0&&Number(o.p2)>0&&Number(o.p2)<Number(o.p1))?('خصم '+Math.round((1-o.p2/o.p1)*100)+'%'):(aid?'اطلبها دلوقتي':'شوف العرض')))+'</span></div></div>'}).join('');
d.innerHTML=L.map(function(_,i){return '<i'+(i?'':' class="on"')+'></i>'}).join('');
box.style.display='';
w.onscroll=function(){var i=offIdx();[].forEach.call(d.children,function(c,j){c.className=(j===i)?'on':''});[].forEach.call(w.children,function(c,j){c.classList.toggle('on',j===i)})};
w.ontouchstart=offHold;w.ontouchend=offResume;w.ontouchcancel=offResume;w.onpointerdown=offHold;w.onpointerup=offResume;w.onpointercancel=offResume;w.onmouseenter=offHold;w.onmouseleave=offResume;
document.onvisibilitychange=function(){if(document.hidden)offHold();else offResume()};
offAuto();try{moveStrip()}catch(e){}}

function moveStrip(){try{var cp=document.getElementById('catpage');if(!cp)return;var nb=document.getElementById('annb');if(nb){var a0=cp.querySelector('.sc')||cp.querySelector('#catlist')||cp.firstElementChild;if(a0&&a0!==nb)cp.insertBefore(nb,a0);else cp.appendChild(nb);if(String(nb.textContent||'').trim())nb.style.display='block';}var box=document.getElementById('offslider');if(!cp||!box)return;var anchor=cp.querySelector('.sc')||cp.querySelector('#catlist')||cp.firstElementChild;if(anchor&&anchor!==box)cp.insertBefore(box,anchor);else cp.appendChild(box);}catch(e){}}

function rtLog(id,sv,c){try{var a=JSON.parse(LS.get('sweets_rt')||'[]');if(!Array.isArray(a))a=[];if(a.some(function(x){return x.i===id}))return;a.unshift({i:id,s:sv,c:c||'',t:Date.now()});LS.set('sweets_rt',JSON.stringify(a.slice(0,20)))}catch(e){}}

function adOpen(id){try{var it=byId[id];if(!it||it.available===false){offOpen();return}pOpen(id)}catch(e){try{offOpen()}catch(x){}}}

function profRow(ic,label,act){return '<div onclick="'+act+'" style="display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid #f0e7ea;cursor:pointer">'
 +'<div style="width:38px;height:38px;border-radius:10px;background:#f2f3f5;display:flex;align-items:center;justify-content:center;font-size:18px;flex:0 0 auto">'+ic+'</div>'
 +'<div style="flex:1;font-size:15px;color:#22303c;font-weight:600">'+label+'</div>'
 +'<div style="color:#8b98a5;font-size:18px;flex:0 0 auto">&#8250;</div></div>'}

function profCard(rows){return '<div style="background:#fff;border-radius:16px;margin:0 12px 14px;overflow:hidden;box-shadow:0 1px 6px rgba(0,0,0,.06)">'+rows.join('')+'</div>'}

function avaGet(){try{return String(LS.get(AVK)||'')}catch(e){return ''}}

function avaSync(){if(AVS)return;AVS=1;var ph='';try{ph=String(LS.get('sweets_ph')||'')}catch(e){};if(!ph)return;
 try{apiPost({action:'avaget',ph:ph,tok:AUTH.tok()||undefined}).then(function(r){if(r&&r.ok&&r.img){try{LS.set(AVK,r.img)}catch(e){};var el=$('profav');if(el)el.innerHTML=avaInner()}}).catch(function(){})}catch(e){}}

function avaInner(){var a=avaGet();if(a)return '<img src="'+a+'" style="width:100%;height:100%;object-fit:cover;display:block" alt="">';try{avaSync()}catch(e){}
 return '<svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.4 0-8 2.6-8 5.8V22h16v-2.2C20 16.6 16.4 14 12 14Z"/></svg>'}

function avaSave(f){var fr=new FileReader();fr.onload=function(){var im=new Image();im.onload=function(){
 var S=200,cv=document.createElement('canvas');cv.width=S;cv.height=S;var ct=cv.getContext('2d');
 var w=im.width,h=im.height,m=Math.min(w,h);ct.drawImage(im,(w-m)/2,(h-m)/2,m,m,0,0,S,S);
 var d='';try{d=cv.toDataURL('image/jpeg',0.82)}catch(e){d=''}
 if(!d)return;try{LS.set(AVK,d)}catch(e){}
 var el=$('profav');if(el)el.innerHTML=avaInner();
 var ph='';try{ph=String(LS.get('sweets_ph')||'')}catch(e){}
 try{apiPost({action:'avaset',ph:ph,img:d,tok:AUTH.tok()||undefined})}catch(e){}
 };im.src=fr.result};fr.readAsDataURL(f)}

function myinfoOpen(){if(!AUTH.tok()){try{lgnShow('phone')}catch(e){}return}
 try{navOpenPage('myinfo')}catch(e){};try{page('myinfo')}catch(e){}
 var m=$('mi_msg');if(m){m.textContent='بنجيب بياناتك...';m.style.color=''}
 var ph='';try{ph=String(LS.get('sweets_ph')||'')}catch(e){}
 if($('mi_p'))$('mi_p').value=ph;
 try{apiPost({action:'custget',ph:ph,tok:AUTH.tok()||undefined}).then(function(r){
   if(r&&r.ok){if($('mi_n'))$('mi_n').value=String(r.name||'');if($('mi_a'))$('mi_a').value=String(r.addr||'');if(m){m.textContent=''}}
   else if(m){m.style.color='#a00';m.textContent='مقدرناش نجيب البيانات، جرّب تاني.'}
 }).catch(function(){if(m)m.textContent='مفيش اتصال.'})}catch(e){}}

async function dataSync(el){try{swToast('بنجيب أحدث بيانات...')}catch(e){}
 try{await refresh()}catch(e){}
 try{swToast('اتحدّثت ✓')}catch(e){try{alert('اتحدّت')}catch(e2){}}
 try{profOpen()}catch(e){}}

function fbkOpen(){try{navOpenPage('fbk')}catch(e){}try{page('fbk')}catch(e){}var m=$('fbk_msg');if(m){m.textContent='';m.style.color=''}}

function chpwOpen(){if(!AUTH.tok()){try{lgnShow('phone')}catch(e){}return}try{navOpenPage('chpw')}catch(e){}try{page('chpw')}catch(e){}var m=$('cpw_msg');if(m){m.textContent='';m.style.color=''}}

 function codeReset(){CODE=null;var i=$('o_code');if(i)i.value='';var m=$('o_cm');if(m)m.textContent=''}

function accGet(){try{var a=JSON.parse(LS.get('sweets_acc')||'{}');if(!a||typeof a!=='object')a={};a.a=Array.isArray(a.a)?a.a.filter(function(x){return typeof x==='string'&&x}).slice(0,5):[];return{n:String(a.n||''),p:String(a.p||''),a:a.a}}catch(e){return{n:'',p:'',a:[]}}}

function accPut(a){LS.set('sweets_acc',JSON.stringify(a))}

function acRender(){var a=accGet();if($('ac_n')&&!$('ac_n').dataset.t){$('ac_n').value=a.n;$('ac_p').value=a.p;$('ac_n').dataset.t='1'}var L=$('ac_al');if(!L)return;L.innerHTML='';a.a.forEach(function(x,i){var d=document.createElement('div');d.className='acad';var s=document.createElement('span');s.textContent=x;var b=document.createElement('button');b.textContent='✕';b.setAttribute('aria-label','حذف العنوان');b.onclick=function(){var g=accGet();g.a.splice(i,1);accPut(g);acRender()};d.append(s,b);L.appendChild(d)});if(!a.a.length)L.innerHTML='<p class="fine" style="padding:0">مفيش عناوين محفوظة.</p>'}

function adUse(i){var a=accGet(),x=a.a[i];if(!x)return;var t=$('note'),line='العنوان: '+x;if(t.value.indexOf(line)<0)t.value=(t.value?t.value+'\n':'')+line;t.value=t.value.slice(0,300)}

function xCart(){var a=accGet();var n=$('o_name'),p=$('o_phone');if(n&&!n.value&&a.n)n.value=a.n;if(p&&!p.value&&a.p)p.value=a.p;var h=$('adch');if(h){h.innerHTML='';if(a.a.length){var s=document.createElement('small');s.className='fine';s.style.cssText='display:block;padding:0 12px';s.textContent='عناوينك المحفوظة (اضغط عشان تضيفه في الملاحظات):';h.appendChild(s);var w=document.createElement('div');w.style.cssText='display:flex;flex-wrap:wrap;gap:6px;padding:4px 12px';a.a.forEach(function(x,i){var b=document.createElement('button');b.type='button';b.className='tab';b.style.cssText='white-space:normal;text-align:right;flex:0 1 auto';b.textContent=x;b.onclick=function(){adUse(i)};w.appendChild(b)});h.appendChild(w)}}
var t=$('tot');if(!t||!CODE)return;var e=Object.entries(q);if(!e.length)return;var priced=e.every(function(z){return pv(byId[z[0]])}),html;if(priced){var s0=rd2(e.reduce(function(s,z){return s+byId[z[0]].price*z[1]},0)),d=Math.round(s0*CODE.pct)/100;html='<div class="tot"><span>خصم '+CODE.pct+'%</span><span>-'+d+' ج</span></div><div class="tot"><span>بعد الخصم</span><span>'+(Math.round((s0-d)*100)/100)+' ج</span></div></div>'}else html='<p class="fine">خصم '+CODE.pct+'% هيتحسب على الإجمالي لما المحل يأكد الأسعار.</p>';var fp=t.querySelector('p.fine');if(fp)fp.insertAdjacentHTML('beforebegin',html);else t.insertAdjacentHTML('beforeend',html)}

function ntRender(){var o=LS.get('sweets_ntoff')==='1',s=!!ftk();if($('nt_o'))$('nt_o').textContent='إشعارات العروض: '+(o?'شغّالة':'مقفولة');if($('nt_s'))$('nt_s').textContent='إشعارات حالة الطلب: '+(s?'شغّالة':'مقفولة')}

function ntMsg(t,bad){var m=$('ntm');if(m){m.style.color=bad?'#a00':'';m.textContent=t}}

function swMine(){try{mineOpen()}catch(e){}}

function lgRender(){if($('lg_ar')){$('lg_ar').className=LANG==='ar'?'on':'';$('lg_en').className=LANG==='en'?'on':''}}

function enBuild(){ENK=Object.keys(ENM).sort(function(a,b){return b.length-a.length});ENR=ENK.map(function(k){return new RegExp('(?<![\\u0600-\\u06FF])'+k.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')+'(?![\\u0600-\\u06FF])','g')});ENPH=ENK.map(function(k){return k.indexOf(' ')>=0||/[:：]$/.test(k)})}

function enNames(){var sig=-1;try{sig=Object.keys(byId).length}catch(e){}if(sig!==ENNs||!ENNm){ENNs=sig;ENC={};var n=[];try{Object.keys(byId).forEach(function(i){var z=byId[i];if(z&&z.name)n.push(String(z.name));if(z&&z.category)n.push(String(z.category))})}catch(e){}ENNm=n.filter(function(v,i){return v.length>=4&&/[\u0600-\u06FF]/.test(v)&&n.indexOf(v)===i&&ENM[v]===undefined}).sort(function(a,b){return b.length-a.length})}return ENNm}

function enTr(s){
if(!ENR||!/[\u0600-\u06FF]/.test(s))return s;
if(ENC[s]!==undefined)return ENC[s];
var k=s.trim(),o=s,j,i;
if(k&&ENM[k]!==undefined){o=(/^\s/.test(s)?' ':'')+ENM[k]+(/\s$/.test(s)?' ':'');ENC[s]=o;return o}
var nm=enNames();
for(j=0;j<nm.length;j++){if(o.indexOf(nm[j])>=0)o=o.split(nm[j]).join('\uE000'+j+'\uE001')}
for(i=0;i<ENR.length;i++){if(ENPH[i])o=o.replace(ENR[i],ENM[ENK[i]])}
for(i=0;i<ENRX.length;i++)o=o.replace(ENRX[i][0],ENRX[i][1]);
o=o.replace(/[\u0660-\u0669]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0x0660+48)});
o=o.replace(/\uE000(\d+)\uE001/g,function(m,x){return nm[+x]||''}).replace(/\s{2,}/g,' ').replace(/\b1 items\b/g,'1 item').replace(/ ([.,:)])/g,'$1');
ENC[s]=o;return o}
function enMaps(){if(ENIT)return;ENIT={};ENCAT={};var put=function(it){if(!it)return;if(it.en&&it.name)ENIT[String(it.name).trim()]=String(it.en).trim();if(it.catEn&&it.category)ENCAT[String(it.category).trim()]=String(it.catEn).trim()};try{var src=(typeof byId!=='undefined'&&byId)?byId:{};Object.keys(src).forEach(function(k){put(src[k])})}catch(e){}try{if(!Object.keys(ENIT).length&&window.__CAT){var j=JSON.parse(window.__CAT);(j.items||[]).forEach(put)}}catch(e){}try{if(!Object.keys(ENIT).length&&typeof ITEMS!=='undefined'&&ITEMS)ITEMS.forEach(put)}catch(e){}}

function enItem(v){try{enMaps()}catch(e){return ''}var k=String(v||'').trim();if(!k)return '';if(ENCAT&&ENCAT[k])return ENCAT[k];if(ENIT&&ENIT[k])return ENIT[k];return ''}

function enNode(n){try{var _e=(n.nodeType===3?n.parentElement:n);if(_e&&_e.closest&&_e.closest('#annb,.offc,.rv_l,[data-nt]'))return}catch(e){}if(n.nodeType===3){var v=n.nodeValue;if(/[\u0600-\u06FF]/.test(v)){var t=enItem(v)||enTr(v);if(t!==v)n.nodeValue=t}}else if(n.nodeType===1){var tg=n.tagName;if(tg==='SCRIPT'||tg==='STYLE'||n.hasAttribute('data-nt'))return;['placeholder','aria-label','title','alt'].forEach(function(a){var v=n.getAttribute(a);if(v&&/[\u0600-\u06FF]/.test(v)){var t=enTr(v);if(t!==v)n.setAttribute(a,t)}});if(tg==='INPUT'&&(n.type==='button'||n.type==='submit')&&/[\u0600-\u06FF]/.test(n.value))n.value=enTr(n.value);for(var c=n.firstChild;c;c=c.nextSibling)enNode(c)}}

function enOn(){var d=document.documentElement;d.lang='en';d.dir='ltr';var st=document.createElement('style');st.id='enstyle';st.textContent=[
'html[dir=ltr] body{direction:ltr;text-align:left}',
'html[dir=ltr] input,html[dir=ltr] textarea,html[dir=ltr] select{direction:ltr;text-align:left}',
'html[dir=ltr] .page,html[dir=ltr] .sgc,html[dir=ltr] .rbox,html[dir=ltr] .note,html[dir=ltr] .ow,html[dir=ltr] .offc{text-align:left}',
'html[dir=ltr] .rt th,html[dir=ltr] .rt td{text-align:left}',
'html[dir=ltr] .back{text-align:left}',
'html[dir=ltr] #rst{direction:ltr}',
'html[dir=ltr] .mnu .box button:not(.shopcard button)::after{content:"\\203A";margin-right:0;margin-left:6px}',
'html[dir=ltr] .mnu .shopcard>span{white-space:normal !important;display:block;line-height:1.35}',
'html[dir=ltr] .mnu .box{padding:14px}',
'html[dir=ltr] .mnu .box button small{text-align:right}',
'html[dir=ltr] .fe{text-align:left}',
'html[dir=ltr] .empty{text-align:center}',
'html[dir=ltr] .fine{text-align:left}',
'html[dir=ltr] #verl{text-align:center}',
'html[dir=ltr] .mqt{direction:ltr}',
'html[dir=ltr] .q{direction:ltr}',
'html[dir=ltr] .card .info,html[dir=ltr] .row,html[dir=ltr] .row b{text-align:left}',
'html[dir=ltr] #musb{left:auto;right:12px}',
'html[dir=ltr] #xtbox>div{flex-wrap:wrap}',
'html[dir=ltr] #xtbox label{white-space:normal}'
].join('\n');document.head.appendChild(st);
var A=window.alert;window.alert=function(m){A.call(window,enTr(String(m)))};var C=window.confirm;window.confirm=function(m){return C.call(window,enTr(String(m)))};
['toLocaleDateString','toLocaleTimeString','toLocaleString'].forEach(function(f){var o=Date.prototype[f];Date.prototype[f]=function(l,p){if(typeof l==='string'&&l.slice(0,2)==='ar')l='en-GB';return o.call(this,l,p)}});
enNode(document.body);var q=false;new MutationObserver(function(ms){if(q)return;q=true;try{ms.forEach(function(m){if(m.type==='characterData')enNode(m.target);else if(m.type==='attributes')enNode(m.target);else m.addedNodes.forEach(enNode)})}catch(e){}q=false}).observe(document.body,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['placeholder','aria-label','title','alt']});
lgRender()}
return [clean, setItems, hbgSet, hbgNext, parseJson, load, pingOnce, onNative, http, swRlOk, swRn, swReload, verInfo, verFill, appMeta, appCur, updShow, checkUpd, apkUrl, getApk, swUpdSt, refresh, remote, setCat, fq, fqs, mapUrl, locShow, newSec, newOid, stTxt, myAdd, mineInfo, rateHtml, trkLib, trkG, trkMiniStop, trkMiniStart, trkMiniPoll, trkPoll, rvStars, rateUi, rvOpen2, hcLoad, rcImg, shopFrom, socDraw, socFrom, audFrom, swGoAdmin, lkGet, loyFrom, cinfoLoad, xtGet, xtBox, noteFull, loyBox, annFrom, renderAnn, payFrom, qrLoad, rcQr, rcptShow, th, pmRender, payShow, payInv, keepRender, exitEdit, waNum, openUrl, waMe, unavShow, secRender, secOpen, srlShort, srlBuild, srlMark, prefOpen, mnuFill, tabs, srchMatch, tzInit, __h2r, __rgb2hsl, __hsl2rgb, __isRose, __parseC, __thSweep, __thCur, __thHook, thInit, csetOpen, phNorm, setgUpd, stepsHtml, list, renderCatList, upd, navPush, navDrop, navOpenPage, navTop, showNavTop, navReset, setSetup, gate, aerrc, cartRestore, autoUi, paybarUpd, trkShow, trkMiniQ, LANDI, page, emptyUi, main, PSL, pUnit, pDraw, galT, auMyB, auBusy, auRemoteBuild, autoUpd, auApply, lgnHide, lgnDone, lgnErr, lgnRender, fOk, fErr, fVal, nmOk, ordChk, lgnMsg, cartRoute, lgnGo, lgnPref, gateOk, replayWanted, roseBack, promoTxt, offStop, offIdx, offGo, offAuto, offHold, offResume, offHas, offFrom, offRender, moveStrip, rtLog, adOpen, profRow, profCard, avaGet, avaSync, avaInner, avaSave, myinfoOpen, dataSync, fbkOpen, chpwOpen, codeReset, accGet, accPut, acRender, adUse, xCart, ntRender, ntMsg, swMine, lgRender, enBuild, enNames, enTr, enMaps, enItem, enNode, enOn];
});
