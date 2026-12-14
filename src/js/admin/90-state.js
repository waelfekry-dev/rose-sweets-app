/**
 * The one place shared page state lives: every top-level statement of the page, in original order.
 * Modules may read this state; they must not declare new top-level state of their own.
 */
window.__S=location.search;
try{var _q=JSON.parse(localStorage.getItem('sw_q')||'null');if(_q&&Date.now()-_q.t<120000)window.__S+='&'+_q.q;localStorage.removeItem('sw_q')}catch(e){}

const SHOP={name:"ROSE SWEETS",place:"",whatsapp:"",maxQty:20,maxPhotos:12,demo:false,apiUrl:"https:\x2f\x2fscript.google.com/macros/s/REPLACE_WITH_DEPLOYMENT_ID/exec"};

const BUNDLED_ITEMS=[];

const $=id=>document.getElementById(id);

$('t').textContent=SHOP.name;
$('pl').textContent=SHOP.place;

if(SHOP.demo)$('demo').style.display='none',$('demo').textContent='نسخة تجريبية: الصور والأصناف للتوضيح فقط، والأسعار والتوفر بيتأكدوا مع المحل. مفيش دفع في التطبيق.';else $('demo').style.display='none';

const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}},del(k){try{localStorage.removeItem(k)}catch(e){}}};

// ---------- data ----------
let ITEMS=[],byId={};

const BUNDLED_PH={};
BUNDLED_ITEMS.forEach(i=>BUNDLED_PH[i.id]=i.photos.slice());

const visible=()=>ITEMS.filter(i=>i.available);

const cats=()=>{const o=[];visible().forEach(i=>{if(!o.includes(i.category))o.push(i.category)});return o};

load();
setTimeout(verFill,600);
setInterval(verFill,15000);
const pend={};
let seq=0;

const apiGet=()=>http('GET',SHOP.apiUrl+(SHOP.apiUrl.includes('?')?'&':'?')+'action=catalog&t='+Date.now());

var __cbBtn=null,__cbT=0;

document.addEventListener('click',function(e){try{var b=e.target&&e.target.closest?e.target.closest('button'):null;if(!b)return;var oc=b.getAttribute('onclick')||'';if(!oc)return;if(/^page\(|^nav|Open[A-Za-z]*\(|^offAdd|^offDraw|^adAdd|^codAdd/.test(oc))return;__cbBtn=b;__cbT=Date.now()}catch(x){}},true);

const apiPost=o=>new Promise(function(res){var p=ndFix(o);function fin(t){var r=null;try{r=JSON.parse(t)}catch(e){}try{if(__cbBtn&&(Date.now()-__cbT)<6000){if(r&&r.ok)okBtn(__cbBtn,'تم');else okBtn(__cbBtn,'فشل',true);__cbBtn=null}}catch(e){}res(r)}function fb(){http('POST',SHOP.apiUrl,JSON.stringify(p)).then(fin)}try{if(window.google&&google.script&&google.script.run){google.script.run.withSuccessHandler(fin).withFailureHandler(fb).swRun('POST','',JSON.stringify(p));return}}catch(e){}fb()});

let refreshed=0;

let APPMETA=null;

setTimeout(autoUi,2500);

var CXD=null;

setTimeout(apkFill,900);
setInterval(apkFill,10000);

// ---------- customer view ----------
const q={};
let cat=0,inCart=false;
const catH=[];

const pv=i=>typeof i.price==='number'&&isFinite(i.price)&&i.price>0;

const price=i=>pv(i)?i.price+' ج'+(i.unit?' '+i.unit:''):'';

const KG=u=>/كيلو|كجم|كغ|kg/i.test(String(u||''));

const rd2=x=>Math.round(x*100)/100;

const A9='٠١٢٣٤٥٦٧٨٩';


const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));



let lastOrd=null;
const ref=id=>String(id).slice(-6).toUpperCase();

var rcCur=null;

let PAYINFO=null;

let ordData={};

let ANNL=[];

var FBL=[];

let SOCL=[];

var TRK={id:'',wid:null,last:0,n:0,wl:null};

let delArm=null;

// ---------- owner mode ----------
let ownerPin=null,editing=null,draft=null;
let staffMode=false;
const stok=()=>LS.get('sweets_stok')||'';

let TOKM=null;
const tok=()=>TOKM||LS.get('sweets_tok')||'';

const bioState=()=>{try{return window.Native&&Native.bioState?Native.bioState():'none'}catch(e){return 'none'}};

let pairMode=false;

;
;
_pinBind();
try{document.addEventListener(String.fromCharCode(68,79,77,67,111,110,116,101,110,116,76,111,97,100,101,100),_pinBind);}catch(e){}

let outAsk=0;

$('e_file').addEventListener('change',e=>{const f=Array.from(e.target.files||[]);e.target.value='';if(f.length)addFiles(f)});

$('e_file2').addEventListener('change',e=>{const f=Array.from(e.target.files||[]);e.target.value='';if(f.length)addFiles(f)});

// ---- per-person accounts (all checks are server-side; the app only shows the screens) ----
const myTok=()=>tok()||stok();

// own account
let meOwner=false;

// owner: people
const ST={invited:'مستني الدعوة',pending:'مستني التفعيل',active:'شغّال'};

/* in-app back navigation: phone back steps back inside the app, exits only from the main page */
var navSt=[];
var navSup=0;

window.addEventListener('popstate',function(){if(navSup>0){navSup--;return}var t=navSt.pop();if(!t)return;if(t==='rcpt'){$('rcpt').classList.remove('show');return}page(navSt[navSt.length-1]||(tok()?'own':'pin'))});

try{load()}catch(e){}

try{if(SHOP.apiUrl){refresh().catch(function(){});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-refreshed>60000)refresh()})}}catch(e){}

try{pinOpen()}catch(e){try{page('pin')}catch(x){}}

setTimeout(function(){try{if(!document.querySelector('.page.show'))page('pin')}catch(e){}},2500);

window.addEventListener('error',function(){try{if(!document.querySelector('.page.show'))page('pin')}catch(e){}});


try{LS.set('sweets_noc','1')}catch(e){}

try{setTimeout(function(){try{google.script.url.getLocation(function(l){try{if(l&&l.parameter&&l.parameter.bio&&bioState()==='on'&&$('pinbio')&&$('pinbio').offsetParent)bioLogin()}catch(e){}})}catch(e){}},700)}catch(e){}


/* cart deep link: ?go=cart opens the cart; after login the customer lands in it */var WANTCART=false;
try{setTimeout(function(){try{google.script.url.getLocation(function(l){try{if(l&&l.parameter&&String(l.parameter.go||'')==='cart'){WANTCART=true;cartRoute()}}catch(e){}})}catch(e){}},700)}catch(e){}
/* ===== v3.7: offers + discount codes (manager) ===== */
var OFFL=[],CODL=[];

var PRM=null,PRC=[],PRL=[],PRITEMS=[];

(function(){var _o=rcptOpen;rcptOpen=function(id){_o(id);if(PRM===null)prmLoad().then(function(){if($('rcpt').classList.contains('show')&&rcCur&&rcCur.id===id)$('rcptb').innerHTML=rcptHtml(rcCur)})}})();

var PRE=null;

(function(){
var PSTAT='',PBUSY=0;
function T(){try{return tok()||stok()}catch(e){return''}}
window.regPush=async function(q){
 if(!(window.Native&&Native.pushOn))return;var t=T();if(!t||PBUSY)return;PBUSY=1;
 try{var r=await bioCall('pushOn');
  if(r&&r.t){var a=await apiPost({action:'pushreg',token:t,ftoken:r.t});PSTAT=(a&&a.ok)?'ok':'srv'}
  else PSTAT=(r&&r.e)?'tok':'none'}catch(e){PSTAT='err'}
 PBUSY=0;pstRender()};
window.pushKick=function(){regPush();if(!window._pki)window._pki=setInterval(function(){if(T())regPush(true)},600000)};
window.pstRender=function(){var b=$('pst');if(!b)return;
 if(!(window.Native&&Native.pushOn)){b.innerHTML='';return}
 var ov='off';try{ov=Native.overlayState()}catch(e){}
 var h='<div class="sc" style="margin:0 0 8px"><h3 style="margin:0 0 6px">تنبيه الطلبات الجديدة</h3>';
 h+=PSTAT==='ok'?'<div>التنبيه شغال على الموبايل ده ✅</div>':PSTAT===''?'<div>جاري تشغيل التنبيه...</div>':'<div style="color:#a00">التنبيه مش شغال لسه. اسمح بالإشعارات للتطبيق ودوس «إعادة المحاولة».</div>';
 h+='<div style="margin-top:6px">';
 if(PSTAT!=='ok'&&PSTAT!=='')h+='<button class="btn sec" style="width:auto;margin:0 0 6px 6px" onclick="regPush()">إعادة المحاولة</button>';
 if(PSTAT==='ok'&&tok())h+='';
 h+='</div><div style="margin-top:8px">'+(ov==='on'?'العرض فوق التطبيقات شغال ✅ (الطلب الجديد هيظهر قدامك فوق أي تطبيق).':'عشان الطلب الجديد يظهر فوق أي تطبيق تاني: دوس الزر، هتفتح الإعدادات، شغّل «السماح بالعرض فوق التطبيقات» لـ Rose Sweets، وارجع للتطبيق.<br><button class="btn" style="width:auto;margin-top:6px" onclick="Native.overlayAsk()">تفعيل العرض فوق التطبيقات</button>')+'</div></div>';
 b.innerHTML=h};
window.pushTest=async function(){var r=await apiPost({action:'pushtest',token:tok()});alert(r&&r.ok?(r.cred?(r.sent?'اتبعت تنبيه تجربة':'مفيش موبايل مسجل لسه'):'السيرفر مش جاهز'):'ماقدرناش نبعت التجربة')};
function shopHome(){try{if(window.Native)return 'index.html'}catch(e){}return (SHOP.apiUrl||'').split('?')[0]+'?page=shop'}
window.shopGo=function(){try{location.href=shopHome()}catch(e){}return false};
window.roseBack=function(){try{
 if(navSt&&navSt.length){history.back();return true}
 var cur=document.querySelector('.page.show');
 if(cur&&cur.id!=='pin'&&cur.id!=='own'){page('own');return true}
 shopGo();return true}catch(e){try{shopGo()}catch(x){}return true}};
try{if(/[?&]bio=1/.test(window.__S))setTimeout(function(){try{if(bioState()==='on'&&$('pinbio')&&$('pinbio').offsetParent)bioLogin()}catch(e){}},700)}catch(e){}
setTimeout(function(){try{pstRender();if(T())pushKick()}catch(e){}},2500);
window.shopPlace=function(){try{var a=document.getElementById('shopbtn');if(!a)return;var cur=document.querySelector('.page.show')||document.body;var t=cur.querySelector('h3,h2,.h3')||document.querySelector('#hd');var h=a.offsetHeight||40,y=90;if(t){var r=t.getBoundingClientRect();if(r.height>10)y=Math.round(r.top+(r.height-h)/2)}if(y<72)y=72;var mx=(window.innerHeight||700)-h-12;if(y>mx)y=Math.max(72,mx);a.style.top=y+'px';a.style.bottom='auto';var bd=document.getElementById('swbadge');if(bd)bd.style.display=(cur&&cur.id==='pin')?'none':''}catch(e){}};
document.addEventListener('DOMContentLoaded',function(){try{var a=document.createElement('a');a.id='shopbtn';a.href=(function(){try{var u=shopHome();return u.indexOf('index.html')>=0?u:u+(u.indexOf('?')>=0?'&':'?')+'from=admin'}catch(e){return shopHome()}})();a.target='_self';a.textContent='المتجر';a.style.cssText='position:fixed;left:10px;top:90px;z-index:50;background:#B0285A;color:#fff;padding:11px 18px;border-radius:17px;font-size:14px;font-weight:700;line-height:1.1;text-decoration:none;opacity:.93;box-shadow:0 4px 12px #a0205055';a.onclick=function(){try{if(window.Native){location.href=shopHome();return false}}catch(e){}return true};document.body.appendChild(a);try{shopPlace()}catch(e){};window.addEventListener('resize',shopPlace);try{var _pg=window.page;if(typeof _pg==='function'){window.page=function(){var r=_pg.apply(this,arguments);try{setTimeout(shopPlace,40)}catch(e){};return r}}}catch(e){}}catch(e){}});
})();



// ---- r44/r46: customer entry on the admin login page (customers arrive here from the shop QR) ----
var CUST={mode:'login'};

// ---- paste-code helper (r5): fills the emailed code from the clipboard; the typed field stays as backup ----
(function(){
var RX=/^(a_code|r_code|f_code|s_code|ca_.+)$/;
function pick(t){t=String(t||'').toUpperCase();var m=t.match(/(?:^|[^A-Z0-9])([A-Z0-9]{8})(?![A-Z0-9])/g);if(!m)return '';for(var i=0;i<m.length;i++){var c=m[i].replace(/[^A-Z0-9]/g,'');if(/[0-9]/.test(c)&&/[A-Z]/.test(c))return c}return ''}
function vis(e){return e&&e.getClientRects().length>0}
function msg(e,t,col){try{var m=e._pm;if(!m){m=document.createElement('div');m.style.cssText='margin:4px 0 8px;font-size:14px;font-weight:700;line-height:1.7';e._pm=m;var b=e._pb&&e._pbtn;(b||e).parentNode.insertBefore(m,((b||e).nextSibling))}m.textContent=t;m.style.color=col||'#a00'}catch(x){}try{swToast(t)}catch(x){}}
function getClip(cb){var done=0;function fin(t,why){if(done)return;done=1;cb(t,why)}
 try{if(window.Native&&Native.clipText){fin(String(Native.clipText()||''),'');return}}catch(x){}
 try{if(navigator.clipboard&&navigator.clipboard.readText){navigator.clipboard.readText().then(function(t){fin(String(t||''),'')},function(){fin(null,'denied')});setTimeout(function(){fin(null,'timeout')},4000);return}}catch(x){}
 fin(null,'none')}
function fill(e,quiet){try{if(!quiet)msg(e,'بيقرا الحافظة...','#555');
 getClip(function(t,why){if(t===null){if(!quiet){msg(e,'الموبايل منع قراءة الحافظة. اضغط مطوّلاً على الخانة واختار «لصق».');try{e.focus()}catch(x){}}return}
 var c=pick(t);if(c){e.value=c;try{e.dispatchEvent(new Event('input',{bubbles:true}))}catch(x){}msg(e,'اتلصق الكود '+c+' ✅ دوس «تفعيل/تأكيد»','#070')}
 else if(!quiet){msg(e,'الحافظة مفيهاش كود (8 حروف وأرقام). انسخ الكود من الإيميل الأول وارجع.');try{e.focus()}catch(x){}}})}catch(x){if(!quiet)msg(e,'تعذّر اللصق ['+String(x&&x.message||x).slice(0,40)+']. اضغط مطوّلاً على الخانة واختار «لصق».')}}
function addBtn(e){if(e._pb)return;e._pb=1;var b=document.createElement('button');b.type='button';b.className='btn sec';b.style.cssText='margin:6px 0;padding:8px 14px;font-size:14px';b.textContent='📋 الصق الكود من الحافظة';b.onclick=function(){fill(e,false)};e._pbtn=b;e.parentNode.insertBefore(b,e.nextSibling)}
document.addEventListener('focusin',function(ev){var e=ev.target;if(e&&e.tagName==='INPUT'&&RX.test(e.id||''))addBtn(e)});
function scan(){var l=document.querySelectorAll('input');for(var i=0;i<l.length;i++){var e=l[i];if(RX.test(e.id||'')&&vis(e)){addBtn(e)}}}
setInterval(scan,1500);
document.addEventListener('visibilitychange',function(){if(document.hidden)return;setTimeout(function(){var l=document.querySelectorAll('input');for(var i=0;i<l.length;i++){var e=l[i];if(RX.test(e.id||'')&&vis(e)&&!e.value){fill(e,true);break}}},600)});
window.pasteCode=fill;window.pickCode=pick;
})();


// ---- admin self-update (r9): checks on open and on return, reloads itself when a newer admin is on Drive; visible version badge ----
(function(){
var T={run:0,t:0,tries:{},tm:0};
function mine(){var m=document.querySelector('meta[name=swbuild]');return m?m.content:''}
var bd=document.createElement('div');bd.id='swbadge';bd.style.cssText='position:fixed;bottom:40px;right:6px;font-size:10px;color:#888;opacity:.75;pointer-events:none;z-index:99';bd.textContent='واجهة المدير '+mine();document.body.appendChild(bd);
function busy(){try{var l=document.querySelectorAll('input,textarea');for(var i=0;i<l.length;i++){var e=l[i];if(e.value&&!/^(checkbox|radio|hidden|button|submit)$/.test(e.type)&&e.getClientRects().length>0)return true}}catch(x){}return false}
function remote(){return new Promise(function(res){try{if(!(window.Native&&Native.request)){res(null);return}var id='r'+(++seq);pend[id]=function(x){try{var h=String(x||'');if(h.length<20000||h.indexOf('bioCall')<0){res(null);return}var m=h.slice(0,4000).match(/name="swbuild"\s+content="([^"]*)"/);res(m?m[1]:null)}catch(e){res(null)}};Native.request(id,'GET','https:\x2f\x2fdrive.usercontent.google.com/download?id=DEMO_FILE_ID&export=download&confirm=t&sw='+Date.now(),'');setTimeout(function(){if(pend[id]){delete pend[id];res(null)}},25000)}catch(e){res(null)}})}
function apply(){clearTimeout(T.tm);if(busy()){T.tm=setTimeout(apply,15000);return}
 try{var b=document.getElementById('swbadge');if(b){b.textContent='فيه تحديث، بيتطبّق...';b.style.color='#a0285a'}}catch(e){}
 setTimeout(function(){if(busy()){T.tm=setTimeout(apply,15000);return}if(swRlOk())swReload();else{try{var b2=document.getElementById('swbadge');if(b2){b2.textContent='واجهة المدير '+mine();b2.style.color='#888'}}catch(e){}}},1000)}
async function chk(force){
 if(!(window.Native&&Native.uiRefresh))return;
 var n=Date.now();if(T.run||(!force&&n-T.t<60000))return;T.run=1;T.t=n;
 try{
  await new Promise(function(res){var id='r'+(++seq);pend[id]=function(){res()};Native.uiRefresh(id);setTimeout(function(){res()},30000)});
  var rb=await remote(),m=mine();
  if(rb&&m&&swRn(rb)>swRn(m)){T.tries[rb]=(T.tries[rb]||0)+1;if(T.tries[rb]<=3)apply();else{var b=document.getElementById('swbadge');if(b){b.textContent='واجهة المدير '+m+' (في '+rb+' ماتحمّلتش)';b.style.color='#a00'}}}
 }catch(e){}
 T.run=0}
setTimeout(function(){chk(true)},1500);
document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(chk,800)});
window.swAdminChk=chk;
})();

var ADS=[],AD={id:'',itemId:'',t:'',sub:'',img:'',imgData:'',pub:false,last:''};
 (function(){ function rd(x){return String(x==null?'':x).replace(/[0-9۰-۹]/g,function(ch){var n=ch.charCodeAt(0);return String(n>=1776?n-1776:n-1632)}).replace(/[^0-9]/g,'')} window.rdD=rd; function E(id){return document.getElementById(id)} function M(t,err){var m=E('dv_m');if(!m){try{alert(t)}catch(e){}return}m.textContent=t||'';m.style.color=err?'#a00':'#0a6b2e';m.style.fontWeight='700';m.style.fontSize='15px';m.setAttribute('aria-live','polite');try{m.scrollIntoView({block:'nearest'})}catch(e){}} function addBtn(){var b=null;Array.prototype.forEach.call(document.querySelectorAll('button'),function(x){if((x.getAttribute('onclick')||'').indexOf('dlvAdd')>=0)b=x});return b} window.dlvAdd=async function(){ var nEl=E('dv_n'),pEl=E('dv_p'),cEl=E('dv_c'),btn=addBtn(); if(!nEl||!cEl){M('الصفحة مش محمّلة صح. اعمل تحديث للصفحة وجرّب تاني.',1);return} if(typeof apiPost!=='function'||typeof tok!=='function'){M('الصفحة قديمة. اعمل تحديث للصفحة وجرّب تاني.',1);return} var n=String(nEl.value||'').trim(),p=pEl?rd(pEl.value):'',c=rd(cEl.value); if(n.length<2){M('اكتب اسم المندوب الأول',1);try{nEl.focus()}catch(e){}return} if(c&&(c.length<4||c.length>8)){M('الكود لازم من 4 لـ 8 أرقام، أو سيبه فاضي ونجيبه إحنا',1);try{cEl.focus()}catch(e){}return} if(p&&p.length<8){M('رقم الموبايل مش كامل. اكتبه كله أو سيبه فاضي',1);try{pEl.focus()}catch(e){}return} if(cEl.value!==c)cEl.value=c; if(pEl&&pEl.value!==p)pEl.value=p; if(btn)btn.disabled=true; M('بيضيف...',0); var r=null,ex=null; try{r=await apiPost({action:'courieradd',token:tok(),name:n,phone:p,code:c})}catch(x){ex=x} if(btn)btn.disabled=false; if(ex){M('مفيش اتصال بالسيرفر. اتأكد من النت وجرّب تاني.',1);return} if(!r){M('السيرفر مش بيرد. جرّب تاني بعد لحظات.',1);return} if(!r.ok){var k=r.error||''; if(k==='codeused')M('الكود ده مستخدم لمندوب تاني. اختار كود غيره.',1); else if(k==='code')M('الكود لازم من 4 لـ 8 أرقام.',1); else if(k==='name')M('اكتب اسم المندوب.',1); else if(k==='phone')M('رقم الموبايل مش صح. اكتبه كامل أو سيبه فاضي.',1); else if(k==='auth')M('انتهت صلاحية الدخول. اقفل الإدارة وادخل تاني.',1); else if(k==='scope')M('الإضافة دي للمدير بس.',1); else if(k==='busy'||k==='wait'||k==='lock')M('السيرفر مشغول. جرّب تاني بعد لحظات.',1); else M('مقدرتش أضيف. جرّب تاني. ('+k+')',1); return} var cu=r.courier||{}; nEl.value='';if(pEl)pEl.value='';cEl.value=''; M('اتضاف ✓ '+String(cu.name||n)+' — كوده '+String(cu.code||c)+'. ابعتهوله.',0); try{await dlvLoad()}catch(x){} }; function bind(id){var e=E(id);if(!e)return;function f(){var v=rd(e.value);if(v!==e.value)e.value=v}e.addEventListener('input',f);e.addEventListener('blur',f)} bind('dv_c');bind('dv_p'); })();
 
/* r49 safety net: never leave the screen blank (no visible page) */
(function(){var DEF='pin',shown=false;function heal(){try{if(document.querySelector('.page.show'))return;try{if(typeof page==='function')page(DEF)}catch(e){}if(!document.querySelector('.page.show')){var d=document.getElementById('__eb');if(!d){d=document.createElement('div');d.id='__eb';d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99999;background:#a00;color:#fff;font:12px/1.5 sans-serif;padding:6px 10px;direction:ltr;text-align:left';document.body.appendChild(d)}d.textContent='ERR '+(window.__lastErr||'blank');}}catch(e){}}
window.addEventListener('error',function(e){try{window.__lastErr=String((e&&e.message)||'')+' @'+((e&&e.lineno)||'')}catch(x){};heal()});
window.addEventListener('unhandledrejection',function(e){try{window.__lastErr='promise '+(e&&e.reason&&e.reason.message||'')}catch(x){};heal()});
setInterval(heal,2500);})();


/* r50: the shop button sits inside the header row, never floating over content */
(function(){
function place(){
  try{
    var a=document.getElementById('shopbtn'); if(!a) return;
    var row=document.querySelector('#hd .hrow'); if(!row) return;
    if(a.parentNode!==row) row.appendChild(a);
    a.style.cssText='position:static;top:auto;left:auto;bottom:auto;z-index:auto;flex:none;background:#fff;color:#B0285A;padding:7px 12px;border-radius:12px;font-size:12.5px;font-weight:800;line-height:1;text-decoration:none;box-shadow:0 1px 4px #00000022;opacity:1;white-space:nowrap;margin:0';
    var bd=document.getElementById('swbadge');
    var cur=document.querySelector('.page.show');
    if(bd){ if(cur&&cur.id==='pin'){bd.style.display='none';} else {bd.style.display='block';bd.style.position='static';bd.style.bottom='auto';bd.style.right='auto';bd.style.margin='18px 10px 26px';bd.style.textAlign='center';bd.style.fontSize='10px';} }
  }catch(e){}
}
window.shopPlace=function(){};
function boot(){setTimeout(place,40);setTimeout(place,300);setTimeout(place,900);}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
setInterval(place,1500);
})();

(function(){function hook(){try{var i=document.getElementById('e_unit');if(i&&!i.__uh){i.__uh=1;i.addEventListener('input',unitRender)}var e=window.edit;if(typeof e==='function'&&!e.__uw){var w=function(){var r=e.apply(this,arguments);setTimeout(unitRender,0);return r};w.__uw=1;window.edit=w}}catch(x){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){hook();setTimeout(hook,400);setTimeout(unitRender,600)});else{hook();setTimeout(hook,400);setTimeout(unitRender,600)}
setInterval(function(){hook();unitRender()},2000);})();


/* r54: confirm before deleting an item (two taps, no native dialog needed) */
(function(){
var armed=0,tm=0;
function reset(){armed=0;clearTimeout(tm);try{var b=document.getElementById('e_del');if(b){b.textContent='حذف الصنف';b.style.color='';b.style.borderColor=''}}catch(e){}}
var od=window.delItem;
if(typeof od==='function'){window.delItem=function(){var b=document.getElementById('e_del');
 if(!armed){armed=1;tm=setTimeout(reset,6000);if(b){b.textContent='متأكد؟ اضغط تاني للحذف';b.style.color='#a00';b.style.borderColor='#a00'}try{document.getElementById('e_msg').textContent='الحذف بيشيل الصنف من المتجر. اضغط «متأكد» خلال 6 ثواني.'}catch(e){}return}
 reset();return od.apply(this,arguments)}}
var oe=window.edit;
if(typeof oe==='function'){window.edit=function(){var r=oe.apply(this,arguments);reset();return r}}
})();
