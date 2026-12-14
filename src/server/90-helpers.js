/**
 * Ratings, tracking, telegram, backups and page helpers.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */









function rate_(b) {
  var d = String(b.d || '');
  if (!/^[A-Za-z0-9_-]{8,40}$/.test(d)) return {ok: false};
  var s = Math.floor(Number(b.s));
  if (!(s >= 1 && s <= 5)) return {ok: false, error: 's'};
  var c = String(b.c || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 120);
  var h = hash_('DV' + d).slice(0, 12);
  var l = ratesGet_();
  l = l.filter(function (x) { return x.h !== h; });
  l.push({h: h, s: s, c: c, t: Date.now(), n: String(b.n || '').replace(/[^\u0600-\u06FFA-Za-z ]/g, '').trim().split(' ')[0].slice(0, 14)});
  while (l.length > 40 || JSON.stringify(l).length > 7500) l.shift();
  setJson_('RATES', l);
  return {ok: true};
}

function trkKey_(id) { return 'TP_' + hash_('TK' + id).slice(0, 14); }

function trkClear_(id) { try { CacheService.getScriptCache().remove(trkKey_(id)); } catch (e) {} }

function ratesGet_() {
  var r = getJson_('RATES', []);
  if (Array.isArray(r)) return r;
  return (r && Array.isArray(r.list)) ? r.list : [];
}

function rview_() {
  var l = ratesGet_(), sum = 0;
  l.forEach(function (x) { sum += x.s; });
  var top = l.slice().sort(function (x, y) { return (y.s - x.s) || ((y.t || 0) - (x.t || 0)); }).slice(0, 20).map(function (x) { return {s: x.s, c: x.c || '', n: String(x.n || '').trim().split(/\s+/)[0].slice(0, 14), t: x.t || 0}; });
  return {ok: true, n: l.length, avg: l.length ? Math.round(sum / l.length * 10) / 10 : 0, list: top};
}

function ratesOut_() {
  var l = ratesGet_();
  var sum = 0;
  l.forEach(function (x) { sum += x.s; });
  return {n: l.length, avg: l.length ? Math.round(sum / l.length * 10) / 10 : 0, list: l.slice().reverse().slice(0, 20).map(function (x) { return {s: x.s, c: x.c, t: x.t}; })};
}
















/** Browser copies of the app pages (served for ?page=shop and ?page=admin). Same code as the app; no secrets inside. */
/** Live page source: the shop and admin pages are served from the same Drive files the APK downloads, so there is one copy of the UI. Falls back to the built-in source if Drive cannot be read. */
var PAGE_SRC_ = {shop: '', admin: ''}; // demo build: pages are served from this project

var PAGE_CACHE_ = {};

function pageLive_(which) {
  if (PAGE_CACHE_[which]) return PAGE_CACHE_[which];
  var id = PAGE_SRC_[which]; if (!id) return null;
  var urls = ['https://drive.usercontent.google.com/download?id=' + id + '&export=download&confirm=t', 'https://drive.google.com/uc?export=download&id=' + id];
  for (var i = 0; i < urls.length; i++) {
    try {
      var r = UrlFetchApp.fetch(urls[i], { muteHttpExceptions: true, followRedirects: true });
      if (r.getResponseCode() === 200) {
        var t = r.getContentText();
        if (t && t.length > 2000 && t.toLowerCase().indexOf('<html') >= 0) { PAGE_CACHE_[which] = t; return t; }
      }
    } catch (err) {}
  }
  return null;
}


function shopHelperJs_() {
  return [
    '(function(){',
    'function CSS(){try{if(document.getElementById("__sh1"))return;var st=document.createElement("style");st.id="__sh1";st.textContent="#lgnapk{margin-top:6px !important}#lgnapk .btn{padding:7px 12px !important;font-size:14px !important;min-height:0 !important;line-height:1.2 !important}#lgnapk .fine{font-size:11px !important;line-height:1.25 !important;margin-top:2px !important}#favback{display:block !important;visibility:visible !important;margin:6px 12px 10px !important}";(document.head||document.documentElement).appendChild(st)}catch(e){}}',
    'function FAV(){var o=window.favOpen;if(typeof o!=="function"||o.__fb)return;var w=function(){var r=o.apply(this,arguments);try{var cp=document.getElementById("catpage");if(cp&&!document.getElementById("favback")){var b=document.createElement("button");b.id="favback";b.type="button";b.className="back";b.textContent="\u2192 \u0631\u062c\u0648\u0639 \u0644\u0644\u0623\u0642\u0633\u0627\u0645";b.onclick=function(){try{window.navHome()}catch(e){}};cp.insertBefore(b,cp.firstChild)}}catch(e){}return r};w.__fb=1;window.favOpen=w}',
    'function DEL(){var o=window.mineDel;if(typeof o!=="function"||o.__dl)return;var w=async function(id,btn){var r=await o.apply(this,arguments);try{var msg=((document.getElementById("minemsg")||{}).textContent)||"";if(msg.indexOf("\u0627\u062a\u062d\u0630\u0641 \u0627\u0644\u0637\u0644\u0628")>=0){var a=[];try{a=JSON.parse(localStorage.getItem("sweets_my")||"[]")||[]}catch(e){a=[]}a=a.filter(function(x){return String(x&&x.id)!==String(id)});localStorage.setItem("sweets_my",JSON.stringify(a));try{window.mineOpen()}catch(e){}}}catch(e){}return r};w.__dl=1;window.mineDel=w}',
    'function VER(){try{var m=document.querySelector("meta[name=swbuild]");var b=m?m.content:"";if(!b)return;var i=window.Native&&window.Native.uiInfo?JSON.parse(window.Native.uiInfo()):null;var t=(i?"إصدار التطبيق "+i.shell:"متصفح")+" · الواجهة "+b;["verl","verl2"].forEach(function(id){var e=document.getElementById(id);if(e&&e.textContent!==t)e.textContent=t});if(i&&i.shown&&String(i.shown).indexOf(b)<0){var k="__swv1";if(!sessionStorage.getItem(k)){sessionStorage.setItem(k,"1");try{if(window.Native.uiRefresh){window.Native.uiRefresh("v"+Date.now())}else if(window.Native.uiReload){window.Native.uiReload()}}catch(e){}}}}catch(e){}}',
    'setInterval(function(){try{VER()}catch(e){}},15000);',
    'function ADMBACK(){try{if(!(window.__FROM==="admin"||location.search.indexOf("from=admin")>=0))return;if(document.getElementById("admbk"))return;var b=document.createElement("a");b.id="admbk";b.textContent="\u2190 \u0631\u062c\u0648\u0639 \u0644\u0644\u0623\u062f\u0645\u0646";b.style.cssText="position:fixed;inset-inline-start:10px;top:10px;z-index:99999;background:#12204a;color:#fff;padding:9px 14px;border-radius:14px;font:700 13px system-ui;text-decoration:none;box-shadow:0 2px 8px #0004";b.href=(window.__ADMU||(function(){try{var u=(window.SHOP&&SHOP.apiUrl)?SHOP.apiUrl:location.href;return u.split("?")[0]+"?page=admin"}catch(e){return location.href.split("?")[0]+"?page=admin"}})());document.body.appendChild(b)}catch(e){}}',
    'function ALL(){CSS();FAV();DEL();VER();ADMBACK()}',
    'try{ALL()}catch(e){}',
    'try{document.addEventListener("DOMContentLoaded",ALL)}catch(e){}',
    'try{document.addEventListener("click",function(){try{ALL()}catch(e){}},true)}catch(e){}',
    'setTimeout(ALL,1200);setTimeout(ALL,4000);',
    '})();'
  ].join('');
}


function shopHelperHtml_() { return '<scr' + 'ipt>' + shopHelperJs_() + '</scr' + 'ipt>'; }

function pwdEyeJs_() {
  return [
    '(function(){',
    'function add(el){try{if(!el||el.__eye)return;if(String(el.type||"").toLowerCase()!=="password")return;var nx=el.nextElementSibling;if(nx&&nx.tagName===\"BUTTON\"&&nx.querySelector(\"svg\"))return;el.__eye=1;var w=document.createElement("span");w.className="pweye";w.style.cssText="display:inline-flex;align-items:center;justify-content:center;min-width:38px;height:38px;margin:6px 4px 0 0;cursor:pointer;user-select:none;font-size:17px;border:1px solid #cfd8ec;border-radius:10px;background:#fff;vertical-align:middle";w.setAttribute("role","button");w.setAttribute("aria-label","\u0625\u0638\u0647\u0627\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631");w.textContent="\ud83d\udc41";w.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();var on=el.type==="password";el.type=on?"text":"password";w.textContent=on?"\ud83d\ude48":"\ud83d\udc41";w.setAttribute("aria-label",on?"\u0625\u062e\u0641\u0627\u0621 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631":"\u0625\u0638\u0647\u0627\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631")},true);el.insertAdjacentElement("afterend",w)}catch(e){}}',
    'function scan(){try{var a=document.querySelectorAll("input[type=password]");for(var i=0;i<a.length;i++)add(a[i])}catch(e){}}',
    'scan();document.addEventListener("DOMContentLoaded",scan);document.addEventListener("click",function(){setTimeout(scan,80)},true);setInterval(scan,2000);',
    'try{new MutationObserver(function(){scan()}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}',
    '})();'
  ].join('');
}


function pwdEyeHtml_() { return '<scr' + 'ipt>' + pwdEyeJs_() + '</scr' + 'ipt>'; }

function tgSend_(text) {
  try {
    var p = PropertiesService.getScriptProperties();
    var tok = p.getProperty('TG_TOKEN'), chat = p.getProperty('TG_CHAT');
    if (!tok || !chat) return false;
    var res = UrlFetchApp.fetch('https://api.telegram.org/bot' + tok + '/sendMessage', {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      payload: JSON.stringify({ chat_id: chat, text: String(text || '').slice(0, 3500), disable_web_page_preview: true })
    });
    return res.getResponseCode() === 200;
  } catch (e) { return false; }
}

function tgNewOrder_(o) {
  try {
    if (!o) return false;
    var lines = (o.lines || []).map(function (l) { return '• ' + (l.n || l.id) + ' × ' + l.q; }).join('\n');
    var t = '🛎️ طلب جديد\n' +
      'رقم: ' + String(o.id || '').slice(-6).toUpperCase() + '\n' +
      'الاسم: ' + (o.name || '') + '\n' +
      'التليفون: ' + (o.phone || '') + '\n' +
      lines + '\n' +
      (o.note ? 'ملاحظة: ' + String(o.note).slice(0, 200) + '\n' : '') +
      'الدفع: ' + (o.pm === 'cod' ? 'عند الاستلام' : 'الدفع الآن');
    return tgSend_(t);
  } catch (e) { return false; }
}

var BK_FOLDER_ = 'BK_FOLDER_ID';

var BK_LAST_ = 'BK_LAST_DAY';

var BK_ERR_ = 'BK_ERRLOG';

function bkFolderId_() {
  var p = props_();
  var id = p.getProperty(BK_FOLDER_);
  if (id) { try { var f = Drive.Files.get(id, { fields: 'id,trashed' }); if (f && !f.trashed) return id; } catch (e) {} }
  var nf = Drive.Files.create({ name: 'ROSE SWEETS - نسخ احتياطي', mimeType: 'application/vnd.google-apps.folder' });
  p.setProperty(BK_FOLDER_, nf.id);
  return nf.id;
}

function bkPut_(name, text) {
  var folder = bkFolderId_();
  var blob = Utilities.newBlob(text, 'application/json', name);
  var res = Drive.Files.create({ name: name, mimeType: 'application/json', parents: [folder] }, blob);
  return res.id;
}

function bkPrune_(folder, keep) {
  try {
    var r = Drive.Files.list({ q: "'" + folder + "' in parents and trashed = false", orderBy: 'name desc', pageSize: 100, fields: 'files(id,name)' });
    var fs = (r && r.files) || [];
    for (var i = keep; i < fs.length; i++) { try { Drive.Files.remove(fs[i].id); } catch (e) {} }
  } catch (e) {}
}

function bkDay_() { return Utilities.formatDate(new Date(), 'Africa/Cairo', 'yyyy-MM-dd'); }

function dailyBackup_(force) {
  try {
    var p = props_();
    var day = bkDay_();
    if (!force && p.getProperty(BK_LAST_) === day) return { ok: true, skipped: true };
    var orders = readOrders_();
    var cat = readCatalog_();
    var payload = { at: new Date().toISOString(), day: day, orders: orders || [], catalog: cat || '' };
    var text = JSON.stringify(payload);
    var name = 'ROSE-SWEETS-backup-' + day + '.json';
    var id = bkPut_(name, text);
    p.setProperty(BK_LAST_, day);
    p.setProperty('BK_LAST_ID', id);
    bkPrune_(p.getProperty(BK_FOLDER_), 14);
    return { ok: true, day: day, bytes: text.length, orders: (orders || []).length };
  } catch (e) { logErr_('dailyBackup_', e); return { ok: false, error: String(e) }; }
}

function logErr_(where, msg) {
  try {
    var p = props_(), raw = p.getProperty(BK_ERR_) || '[]', arr = [];
    try { arr = JSON.parse(raw) || []; } catch (e) { arr = []; }
    arr.push({ t: new Date().toISOString(), w: String(where || '').slice(0, 80), m: String(msg || '').slice(0, 260) });
    if (arr.length > 20) arr = arr.slice(arr.length - 20);
    p.setProperty(BK_ERR_, JSON.stringify(arr));
  } catch (e) {}
}

function bkMaybe_() {
  try { if (props_().getProperty(BK_LAST_) !== bkDay_()) dailyBackup_(false); } catch (e) {}
}

function ensureBackup_(x) { return bkMaybe_(); }

function runDailyBackup() { return dailyBackup_(true); }

function runBackupStats() { var p = props_(); return { lastDay: p.getProperty(BK_LAST_) || '', fileId: p.getProperty('BK_LAST_ID') || '', folder: p.getProperty('BK_FOLDER_') || '', errs: p.getProperty(BK_ERR_) || '[]' }; }

function updHtml_() {
  var css = '<style>#updb{position:fixed;left:0;right:0;bottom:70px;z-index:99998;display:none;align-items:center;gap:10px;background:#12204a;color:#fff;font:600 13px/1.5 sans-serif;padding:10px 14px;box-shadow:0 -2px 10px rgba(0,0,0,.25)}#updb b{flex:1;font-weight:600}#updb button{background:#fff;color:#12204a;border:0;border-radius:8px;padding:6px 12px;font:700 13px sans-serif}#updb i{font-style:normal;opacity:.75;font-size:20px;padding:0 4px;cursor:pointer}</style>';
  var js = [
    '<script>(function(){try{',
    'var S=Number(window.__VER||0); if(!S) return;',
    'var K="sweets_ver_seen", I=K+"_x", seen=0, init=null;',
    'try{ seen=Number(localStorage.getItem(K)||0)||0; init=localStorage.getItem(I); }catch(e){}',
    'if(!init){ try{ localStorage.setItem(K,String(S)); localStorage.setItem(I,"1"); }catch(e){} return; }',
    'if(S<=seen) return;',
    'function mk(){',
    '  if(document.getElementById("updb")) return;',
    '  var b=document.createElement("div"); b.id="updb";',
    '  b.innerHTML="<b>فيه تحديث جديد للمنيو</b><button id=\\"updgo\\">تحديث</button><i id=\\"updx\\">×</i>";',
    '  document.body.appendChild(b); b.style.display="flex";',
    '  document.getElementById("updgo").onclick=function(){ try{ localStorage.setItem(K,String(S)); }catch(e){} location.reload(); };',
    '  document.getElementById("updx").onclick=function(){ b.style.display="none"; };',
    '}',
    'if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mk); else mk();',
    '}catch(e){}})();</script>'
  ].join('');
  return css + js;
}

function pvHtml_() {
  var css = '<style>#pvb{position:fixed;top:0;left:0;right:0;z-index:99999;background:#7a1f2b;color:#fff;font:700 12px/1.5 sans-serif;padding:8px 12px;text-align:center}body{padding-top:38px!important}</style>';
  var js = [
    '<script>(function(){try{',
    'var RE=/"action"\\s*:\\s*"(place|order|pay|upload|ordermod|proof)"/;',
    'function bad(u,b){ try{ if(RE.test(String(b||""))) return true; }catch(e){} return /action=(place|order|pay|upload|ordermod|proof)/.test(String(u||"")); }',
    'var of=window.fetch; if(of){ window.fetch=function(u,o){ if(bad(u,o&&o.body)){ try{alert("دي معاينة — الطلبات متوقفة");}catch(e){} return Promise.reject(new Error("preview")); } return of.apply(this,arguments); }; }',
    'var OX=window.XMLHttpRequest; if(OX){ var oo=OX.prototype.open, os=OX.prototype.send; OX.prototype.open=function(m,u){ try{this.__u=u;}catch(e){} return oo.apply(this,arguments); }; OX.prototype.send=function(b){ if(bad(this.__u,b)){ try{alert("دي معاينة — الطلبات متوقفة");}catch(e){} try{this.abort();}catch(e){} return; } return os.apply(this,arguments); }; }',
    'function mk(){ if(document.getElementById("pvb"))return; var d=document.createElement("div"); d.id="pvb"; d.textContent="معاينة مسودة — مش منشورة. الطلبات متوقفة."; document.body.insertBefore(d,document.body.firstChild); }',
    'if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mk); else mk();',
    '}catch(e){}})();</script>'
  ].join('');
  return css + js;
}

function adminDraftHtml_() {
  var fns = [
    '<script>',
    'function draftMsg(t,c){try{var m=document.getElementById("dmsg");if(m){m.textContent=t;m.style.color=c||""}}catch(e){}}',
    'async function draftRefresh(){try{var r=await apiPost({action:"draftinfo",token:tok()});if(!r||!r.ok)return;window.__DINFO=r;draftMsg(r.has?("مسودة محفوظة ("+r.n+" صنف) — لسه مش منشورة. الحي فيه "+r.live+" صنف."):"مفيش مسودة. أي تعديل بتحفظه هيتحفظ كمسودة لحد ما تنشره.",r.has?"#a05a00":"");}catch(e){}}',
    'async function draftPublish(){try{if(!confirm("تنشر المسودة للعملاء دلوقتي؟"))return;draftMsg("بينشر...","");var r=await apiPost({action:"publish",token:tok()});if(!r||!r.ok){draftMsg((r&&r.error==="nodraft")?"مفيش مسودة تنشر.":"النشر فشل. جرّب تاني.","#a00");return;}draftMsg("اتنشرت. نسخة رقم "+r.v+" — العملاء هيشوفوها أول ما يفتحوا التطبيق.","#0a7");setTimeout(function(){location.reload()},1400);}catch(e){draftMsg("النشر فشل.","#a00")}}',
    'async function draftPreview(){try{draftMsg("بجهز رابط المعاينة...","");var r=await apiPost({action:"pvlink",token:tok()});if(!r||!r.ok||!r.url){draftMsg("مش قادر أعمل رابط معاينة.","#a00");return;}draftMsg("رابط المعاينة: "+r.url,"#12204a");try{window.open(r.url,"_blank")}catch(e){}}catch(e){draftMsg("مش قادر أعمل رابط معاينة.","#a00")}}',
    'async function draftDrop(){try{if(!confirm("تمسح المسودة وترجع للحي؟"))return;var r=await apiPost({action:"draftdrop",token:tok()});draftMsg("اتمسحت المسودة. اعمل تحديث للصفحة تشوف الحي.","#0a7");}catch(e){}}',
    '</script>'
  ].join('');
  var js = [
    '<script>(function(){',
    'function ins(){',
    '  var host=document.getElementById("ownmode"); if(!host||document.getElementById("dbar")) return;',
    '  var d=document.createElement("div"); d.id="dbar";',
    '  d.innerHTML="<div style=\\"display:flex;gap:8px;flex-wrap:wrap;margin:10px 0\\"><button class=\\"btn\\" id=\\"dpub\\" onclick=\\"draftPublish()\\">انشر النسخة للعملاء</button><button class=\\"btn sec\\" id=\\"dprev\\" onclick=\\"draftPreview()\\">اعرض المعاينة</button><button class=\\"btn sec\\" id=\\"ddrop\\" onclick=\\"draftDrop()\\">امسح المسودة</button></div><div class=\\"note\\" id=\\"dmsg\\"></div>";',
    '  host.parentNode.insertBefore(d, host.nextSibling);',
    '  if(window.draftRefresh) window.draftRefresh();',
    '}',
    'if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",ins); else ins();',
    'setTimeout(ins,2000);',
    '})();</script>'
  ].join('');
  return fns + js;
}

function btn3dHtml_() {
  return '<style id="btn3d">#bar .nv,.btn,.pbb,.payseg button,.okwa{box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(0,0,0,.06),0 3px 0 rgba(0,0,0,.16),0 5px 10px rgba(0,0,0,.13);transition:transform .08s ease,box-shadow .08s ease,filter .08s ease}#bar .nv:active,.btn:active,.pbb:active,.payseg button:active,.okwa:active{transform:translateY(2px);filter:brightness(.9) saturate(1.05);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -1px 0 rgba(0,0,0,.05),0 1px 0 rgba(0,0,0,.14),0 2px 5px rgba(0,0,0,.12)}.payseg button.on,.payseg button[aria-pressed=true],#bar .nv.on,#bar .nv.act,#bar .nv.sel,#bar .nv[aria-current]{transform:translateY(2px);filter:brightness(.93) saturate(1.1);box-shadow:inset 0 2px 5px rgba(0,0,0,.2),0 1px 0 rgba(0,0,0,.1)}.crow:has(input:checked){transform:translateY(1px);filter:brightness(.97);box-shadow:inset 0 2px 5px rgba(0,0,0,.14)}.btn:disabled,.pbb:disabled,.payseg button:disabled,#bar .nv:disabled,.btn.lock{transform:translateY(2px);filter:grayscale(.25) brightness(.88);box-shadow:inset 0 2px 5px rgba(0,0,0,.22),0 1px 0 rgba(0,0,0,.08);pointer-events:none}#bar .nv .bdg{box-shadow:none;transform:none}body{padding-bottom:calc(var(--navh,80px) + var(--payh,0px) + 26px)!important}#paybar{bottom:calc(var(--navh,80px) + 6px)!important}@media (prefers-reduced-motion:reduce){#bar .nv,.btn,.pbb,.payseg button,.okwa{transition:none}}</style>';
}

function navGuardJs_() {
  var js = [
    "<script>(function(){try{",
    "function $(i){return document.getElementById(i)}",
    "function tk(){try{return localStorage.getItem(\"sw_atok\")||\"\"}catch(e){return \"\"}}",
    "function lo(){var l=$(\"lgn\");return !!(l&&getComputedStyle(l).display!==\"none\")}",
    "function lgX(){try{if($(\"lgXbtn\"))return;var l=$(\"lgn\");if(!l)return;var d=document.createElement(\"button\");d.id=\"lgXbtn\";d.type=\"button\";d.textContent=\"✕ رجوع للمتجر\";d.style.cssText=\"position:fixed;top:10px;left:10px;z-index:99999;background:#12204a;color:#fff;border:0;border-radius:12px;padding:9px 14px;font:600 13px sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.3)\";d.onclick=function(ev){try{ev.preventDefault();ev.stopPropagation()}catch(e){};window.__ask=false;try{l.style.display=\"none\"}catch(e){};try{if(window.lgnHide)window.lgnHide()}catch(e){}};l.appendChild(d)}catch(e){}}",
    "function fix(){try{var l=$(\"lgn\"),b=$(\"bar\"),p=$(\"paybar\");if(!b)return;b.style.display=\"\";var h=Math.round(b.getBoundingClientRect().height)||0;var ph=0;if(p&&getComputedStyle(p).display!==\"none\")ph=Math.round(p.getBoundingClientRect().height)||0;var ct=$(\"cart\");if(!ph&&ct&&getComputedStyle(ct).display!==\"none\")ph=78;var R=document.documentElement.style;R.setProperty(\"--navh\",h+\"px\");R.setProperty(\"--payh\",ph+\"px\");if(!tk()){try{if(!window.GUEST)window.GUEST=true}catch(e){};if(l&&!window.__ask&&Date.now()<window.__bootUntil&&getComputedStyle(l).display!==\"none\"){try{l.style.display=\"none\"}catch(e){}}}if(l&&getComputedStyle(l).display!==\"none\"){b.style.zIndex=\"130\";lgX()}else{b.style.zIndex=\"\"}}catch(e){}}",
    "function gate(ev){try{var t=ev.target;if(!t||!t.closest)return;var bar=$(\"bar\");var tab=bar?t.closest(\"#bar .nv\"):null;var open=lo();if(open&&tab){try{$(\"lgn\").style.display=\"none\"}catch(e){};try{if(window.lgnHide)window.lgnHide()}catch(e){};window.__ask=false;if(tab.getAttribute(\"data-p\")!==\"mnu\")return}if(tab&&tab.getAttribute(\"data-p\")===\"mnu\"&&!tk()){ev.preventDefault();ev.stopPropagation();if(ev.stopImmediatePropagation)ev.stopImmediatePropagation();window.__ask=true;try{window.lgnShow(\"phone\")}catch(e){};return}if(!tk()&&t.closest(\"#pb_go\")){ev.preventDefault();ev.stopPropagation();if(ev.stopImmediatePropagation)ev.stopImmediatePropagation();window.__ask=true;try{window.lgnShow(\"phone\")}catch(e){};try{if(window.lgnMsg)window.lgnMsg(\"سجّل دخولك الأول وبعدين ابعت طلبك\")}catch(e){};return}}catch(e){}}",
    "function boot(){window.__bootUntil=Date.now()+3500;fix();try{var l=$(\"lgn\");if(l&&window.MutationObserver){new MutationObserver(fix).observe(l,{attributes:true,attributeFilter:[\"style\",\"class\"]})}}catch(e){}setInterval(fix,400);try{document.addEventListener(\"click\",gate,true)}catch(e){}}",
    "if(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",boot);else boot();",
    "}catch(e){}})();</script>"
  ].join("");
  return js;
}

function pageOut_(n, from) {
  var __pv = isPreview_();
  var html = pageSrc_(n === 'admin' ? 'admin' : 'shop');
  if (n !== 'admin') {
    try {
      var cat = __pv ? draftOrLive_() : doGet({parameter: {action: 'catalog'}}).getContent();
      if (cat && cat.length < 400000) {
        var lit = JSON.stringify(cat).replace(/<\//g, '<\\/').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029').replace(/:\/\//g, ':\\x2f\\x2f');
        html = html.replace('<head>', '<head><script>window.__CAT=' + lit + ';window.__VER=' + siteVer_() + ';window.__PV=' + (__pv ? 1 : 0) + ';</script>');
      }
    } catch (e) {}
  }
  try { if (n === 'admin') { var __dr = readDraft_(); html = html.replace('<head>', '<head><script>window.__VER=' + siteVer_() + ';' + (__dr ? 'window.__DRAFT=' + JSON.stringify(__dr).replace(/<\//g, '<\\/') + ';' : '') + '</script>'); } } catch (e) {}
  try { if (typeof __GO_ !== 'undefined' && __GO_) { html = html.replace('<head>', '<head><script>window.__GO=' + JSON.stringify(__GO_) + ';</script>'); } } catch (e) {}
  try { if (String(from || '') === 'admin') { var __au = ''; try { __au = ScriptApp.getService().getUrl() || ''; } catch (e2) {} html = html.replace('<head>', '<head><scr' + 'ipt>window.__FROM="admin";window.__ADMU=' + JSON.stringify(__au ? __au + '?page=admin' : '') + ';</scr' + 'ipt>'); } } catch (e) {}
  try { html = html.replace('</head>', pwdEyeHtml_() + (n !== 'admin' ? (shopHelperHtml_() + updHtml_() + navGuardJs_() + btn3dHtml_() + (__pv ? pvHtml_() : '')) : adminDraftHtml_()) + '</head>'); } catch (e) {}
  return HtmlService.createHtmlOutput(html).setTitle(n === 'admin' ? 'Rose Sweets - Admin' : 'Rose Sweets').addMetaTag('viewport', 'width=device-width, initial-scale=1').setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Called by the web page through google.script.run when a direct fetch is blocked by the browser. Same public handlers as the web app URL. */
function swRun(method, qs, body) {
  var p = {};
  String(qs || '').split('&').forEach(function (kv) {
    if (!kv) return;
    var i = kv.indexOf('=');
    var k = decodeURIComponent(i < 0 ? kv : kv.slice(0, i));
    p[k] = i < 0 ? '' : decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' '));
  });
  if (String(method) === 'POST') {
    var s = String(body || '');
    return doPost({parameter: p, postData: {contents: s, length: s.length, type: 'text/plain'}}).getContent();
  }
  if (p.page) delete p.page;
  return doGet({parameter: p}).getContent();
}



function delTestCust(){var us=custs_().filter(function(u){return u.id!=='01000000000'});saveCusts_(us);return us.length}


// == embedded pages: single source of truth, no Drive read at request time ==
var PAGE_SHOP_ = 
"";
