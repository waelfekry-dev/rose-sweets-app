/**
 * Promo codes, ads, shop info, couriers and drafts.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */

function normCode_(c) { return String(c || '').replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 1632); }).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20); }

function codeFind_(c) {
  var k = normCode_(c); if (!k) return null;
  var n = now_(), l = getJson_('CODES', []);
  for (var i = 0; i < l.length; i++) if (l[i].c === k && (!l[i].exp || l[i].exp > n)) return l[i];
  return null;
}

function promoFor_(lines) {
  try {
    var ps = getJson_('PROMOS', []);
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i], hit = false;
      for (var j = 0; j < lines.length; j++) if (p.items.indexOf(lines[j].id) >= 0) hit = true;
      if (!hit) continue;
      var cf = codeFind_(p.code);
      if (cf) return {c: cf.c, pct: cf.pct, m: p.m || '', exp: cf.exp || 0};
    }
  } catch (e) {}
  return null;
}

function adsAll_() { var a = getJson_('ADS', []); return Array.isArray(a) ? a : []; }

/** Ads that the owner published. Drafts never leave the server. */
function adsLive_() {
  return adsAll_().filter(function (x) { return x && x.pub === true && x.itemId && x.t; }).map(function (x) {
    return {id: x.id, t: x.t, x: '', exp: 0, img: x.img || '', itemId: x.itemId, sub: x.sub || '', k: (x.k === 'a' ? 'a' : 'o'), p1: (x.p1 || 0), p2: (x.p2 || 0)};
  });
}

var SLIDE_IMG_ = {}; // demo build: slide photos are managed from the admin page

function offersLive_() {
  var n = now_();
  var ads = adsLive_(), have = {}; ads.forEach(function (a) { have[a.itemId] = 1; });
  var offs = getJson_('OFFERS', []).filter(function (x) { return (!x.exp || x.exp > n) && !(x.itemId && have[x.itemId]); }).map(function (x) { return {id: x.id, t: x.t, x: x.x, exp: x.exp || 0, img: x.img || '', itemId: x.itemId || '', sub: ''}; });
  var allo = ads.concat(offs); allo.forEach(function (x) { var u = SLIDE_IMG_[x.id]; if (u) { x.img = u; x.dz = 1; } }); return allo;
}

function pushReg_(b, info) {
  var f = String(b.ftoken || '');
  if (!/^[A-Za-z0-9_:\-]{50,400}$/.test(f)) return {ok: false, error: 'bad'};
  var l = pushList_().filter(function (d) { return d.h !== info.h && d.f !== f; });
  l.push({h: info.h, f: f, t: now_()});
  if (l.length > PUSH_MAX) l = l.slice(l.length - PUSH_MAX);
  setJson_('PUSH', l);
  return {ok: true};
}

function pushUnreg_(h) { setJson_('PUSH', pushList_().filter(function (d) { return d.h !== h; })); }


/** Owner runs this once to approve the push permission (external requests). Returns only ok/no, never the token. */
function pushAuth() { Logger.log(fcmAccess_() ? "push ok" : "push no credential or rejected"); }


/** Owner-published info about the newest app file: {code, name, url}. Public by design (a version number and a download link). */
function appMeta_() {
  var m = getJson_('APPMETA', null), d0 = {code: 20, name: 'app-demo.apk', id: 'DEMO_APK_FILE_ID'};
  if (!m || typeof m !== 'object' || Number(m.code) < d0.code) m = d0;
  var c = Number(m.code), id = String(m.id || '');
  if (!(c >= 1 && c < 1000000 && Math.floor(c) === c) || !/^[A-Za-z0-9_-]{20,60}$/.test(id)) return null;
  return {code: c, name: String(m.name || '').replace(/[^\w.\- ]/g, '').slice(0, 20), id: id};
}

/** Run from the editor by the owner (no web action). Publishes or clears (null) the newest-app info: version code and Drive file id. */
function setAppMeta(code, name, id) {
  if (code === null || code === undefined) { props_().deleteProperty('APPMETA'); return; }
  setJson_('APPMETA', {code: code, name: name, id: id});
  if (!appMeta_()) { props_().deleteProperty('APPMETA'); throw new Error('bad app info'); }
}

/** Payment info shown to customers (owner sets it with the setpay action). */
function payInfo_() {
  var p = getJson_('PAY', null);
  if (!p || typeof p !== 'object') return null;
  var out = {};
  if (typeof p.vf === 'string' && p.vf) out.vf = p.vf;
  if (typeof p.link === 'string' && p.link) out.link = p.link;
  if (typeof p.qr === 'string' && p.qr) out.qr = p.qr;
  out.pnow = p.pnow !== false;
  out.pcod = p.pcod !== false;
  return out;
}

/** Shop display info (owner sets it with the setshop action). */
function shopInfo_() {
  var p = getJson_('SHOPINFO', null);
  if (!p || typeof p !== 'object') return null;
  var out = {};
  if (typeof p.name === 'string' && p.name) out.name = p.name;
  if (typeof p.whatsapp === 'string' && p.whatsapp) out.whatsapp = p.whatsapp;
  return (out.name || out.whatsapp) ? out : null;
}

/** Current customer-facing announcement (owner sets it with the annset action). */
var SOCIAL_OK_ = {facebook:1, whatsapp:1, instagram:1, tiktok:1, youtube:1, x:1, telegram:1, snapchat:1};

function socialList_() {
  var l = getJson_('SOCIAL', []);
  if (!Array.isArray(l)) return [];
  return l.filter(function (x) { return x && SOCIAL_OK_[x.p] && typeof x.u === 'string' && /^https:\/\//.test(x.u); }).slice(0, 12);
}

function annList_() {
  var l = getJson_('ANNS', null);
  if (Array.isArray(l)) return l.filter(function (x) { return typeof x === 'string' && x; }).slice(0, 10);
  var p = getJson_('ANN', null);
  return (p && typeof p === 'object' && typeof p.text === 'string' && p.text) ? [p.text] : [];
}

function annGet_() {
  var l = annList_();
  if (!l.length) return null;
  var p = getJson_('ANN', null);
  return {text: l.join('   \u2726   '), list: l, t: (p && p.t) || 0};
}

// ---------- v119: couriers (delivery men) ----------
function couriers_() { return getJson_('COURIERS', []); }

function saveCouriers_(l) { setJson_('COURIERS', l); }

function courierById_(id) { var l = couriers_(); for (var i = 0; i < l.length; i++) if (String(l[i].id) === String(id)) return l[i]; return null; }

function courierPub_(c) { return {id: c.id, name: c.name, phone: c.phone || '', on: c.on !== false}; }

function courierCodeFree_(l, code, skipId) { for (var i = 0; i < l.length; i++) if (String(l[i].code) === String(code) && String(l[i].id) !== String(skipId)) return false; return true; }


var DRV_BUILD_ = '3.0.133';

var DRV_STATIC_ = '3.1.1';

var __PV_OK_ = false;

var PV_TOK_ = 'PV_TOK';

var VER_KEY_ = 'SITE_VER';

var CAT_D_ = 'CAT_D_', CAT_P_ = 'CAT_P_';

function siteVer_() { try { return Number(props_().getProperty(VER_KEY_) || 0) || 0; } catch (e) { return 0; } }

function putBig_(pfx, str) { var p = props_(), s = String(str || ''), n = Math.ceil(s.length / CHUNK) || 1, old = Number(p.getProperty(pfx + 'N') || 0), o = {}, i; for (i = 0; i < n; i++) o[pfx + i] = s.substr(i * CHUNK, CHUNK); o[pfx + 'N'] = String(n); p.setProperties(o, false); for (i = n; i < old; i++) p.deleteProperty(pfx + i); }

function getBig_(pfx) { var p = props_(), n = Number(p.getProperty(pfx + 'N') || 0), s = ''; for (var i = 0; i < n; i++) s += p.getProperty(pfx + i) || ''; return s; }

function delBig_(pfx) { var p = props_(), n = Number(p.getProperty(pfx + 'N') || 0), o = [], i; for (i = 0; i < n; i++) o.push(pfx + i); o.push(pfx + 'N'); for (i = 0; i < o.length; i++) p.deleteProperty(o[i]); }

function readDraft_() { try { return getBig_(CAT_D_); } catch (e) { return ''; } }

function writeDraft_(obj) { putBig_(CAT_D_, JSON.stringify(obj)); try { props_().setProperty('DRAFT_AT', String(new Date().toISOString())); } catch (e) {} }

function dropDraft_() { try { delBig_(CAT_D_); } catch (e) {} try { props_().deleteProperty('DRAFT_AT'); } catch (e) {} }

function draftOrLive_() { var d = readDraft_(); return d || readCatalog_(); }

function isPreview_() { return __PV_OK_ === true; }

function normCat_(raw) {
  if (!Array.isArray(raw) || raw.length > MAX_ITEMS) return { error: 'items' };
  var seen = {}, items = [];
  for (var i = 0; i < raw.length; i++) {
    var x = raw[i] || {};
    var id = String(x.id || '').replace(/[^\w-]/g, '').slice(0, 40), name = String(x.name || '').trim().slice(0, 60), cat = String(x.category || '').trim().slice(0, 40);
    if (!id || seen[id] || !name || !cat) continue;
    seen[id] = 1;
    var pn = (x.price === null || x.price === '' || x.price === undefined) ? null : Number(x.price);
    items.push({ id: id, category: cat, name: name, en: String(x.en || '').trim().slice(0, 60), catEn: String(x.catEn || '').trim().slice(0, 40), notes: String(x.notes || '').slice(0, 100), price: (pn !== null && isFinite(pn) && pn >= 0) ? pn : null, unit: String(x.unit || '').slice(0, 20), available: x.available !== false, photos: (Array.isArray(x.photos) ? x.photos : []).map(String).filter(function (u) { return /^https:\/\/drive\.google\.com\/thumbnail\?id=[\w-]+&sz=w\d+$/.test(u); }).slice(0, MAX_PHOTOS) });
  }
  if (!items.length && raw.length) return { error: 'items' };
  return { items: items };
}
