/**
 * One-off editor helpers (migrations, probes). Not called by the web app.
 */






























//===ZZUNC_START===
function zzUncover() {
  var C = {}; // demo build: the one-off photo cleanup list is not published
  var cat = JSON.parse(readCatalog_()), ch = 0, rm = 0, empty = 0;
  cat.items.forEach(function (x) {
    var ps = x.photos || [], keep = ps.filter(function (p) { var m = /[?&]id=([A-Za-z0-9_-]+)/.exec(String(p)); return !(m && C[m[1]]); });
    if (keep.length !== ps.length) { ch++; rm += ps.length - keep.length; x.photos = keep; }
    if (x.available !== false && !keep.length) empty++;
  });
  writeCatalog_({items: cat.items});
  Logger.log('UNCOVER items=' + cat.items.length + ' changed=' + ch + ' refsRemoved=' + rm + ' availableWithoutPhoto=' + empty);
}

//===ZZUNC_END===

//===ZZREV_START===
function zzRevCats() {
  var M = {}; // demo build: the one-off category map is not published
  var cat = JSON.parse(readCatalog_()), ch = 0;
  cat.items.forEach(function (x) { var m = M[x.id]; if (m) { x.category = m[0]; x.available = m[1] === 1; ch++; } });
  writeCatalog_({items: cat.items});
  Logger.log('REVCATS items=' + cat.items.length + ' changed=' + ch + ' visible=' + cat.items.filter(function (x) { return x.available !== false; }).length);
}

//===ZZREV_END===

function zzTrkProbe() {
  var o = sweepDone_(), n = o.length, hit = 0, ph = 0, ids = [];
  for (var i = 0; i < n; i++) { var f = String(o[i].id || '').toUpperCase(); if (f.slice(-6) === '3Q5E51') hit++; if (normPhone_(o[i].phone) === '01000000000') { ph++; ids.push(f.slice(-6) + ':' + String(o[i].id).length + ':' + custStatus_(o[i])); } }
  Logger.log('TRKPROBE orders=' + n + ' ref3Q5E51=' + hit + ' ownPhoneOrders=' + ph + ' ' + ids.slice(-5).join(','));
}


//===ZZUNH_START===
function zzUnhideAll() {
  var cat = JSON.parse(readCatalog_()), ch = 0;
  cat.items.forEach(function (x) { if (x.available === false) { x.available = true; ch++; } });
  writeCatalog_({items: cat.items});
  Logger.log('UNHIDE items=' + cat.items.length + ' unhidden=' + ch + ' visible=' + cat.items.filter(function (x) { return x.available !== false; }).length);
}

//===ZZUNH_END===

//===ZZRM_START===
function zzRemoveNoPhoto() {
  var cat = JSON.parse(readCatalog_());
  var keep = cat.items.filter(function (x) { return x.photos && x.photos.length > 0; });
  var ids = {}; keep.forEach(function (x) { ids[x.id] = 1; });
  var ads = []; try { ads = adsAll_(); } catch (e) {}
  var orphan = ads.filter(function (a) { return a.itemId && !ids[String(a.itemId)]; }).length;
  writeCatalog_({items: keep});
  Logger.log('RMNOPHOTO before=' + cat.items.length + ' after=' + keep.length + ' ads=' + ads.length + ' adsOrphaned=' + orphan);
}

//===ZZRM_END===















// ---- TEMP v119 test helpers (removed after testing) ----



function drvApi(b) {
  try {
    var res = doPost({postData: {contents: JSON.stringify(b || {}), length: 1}, parameter: {}});
    return res.getContent();
  } catch (err) {
    return JSON.stringify({ok: false, error: 'srv'});
  }
}






// One-time: flag the owner's courier record so rdall may list every open order.
function markOwner() {
  var l = couriers_(), n = 0;
  l.forEach(function (c) { if (String(c.code) === '0000') { c.own = true; n++; } });
  saveCouriers_(l);
  Logger.log('OWNERS MARKED ' + n);
}



// Temporary test helper (remove after testing the accept flow).
function rdTestOrder() {
  var a = sweepDone_();
  var id = 'RDTEST' + now_();
  a.unshift({id: id, t: now_(), name: 'عميل تجربة', phone: '01000000000', note: '[توصيل] شارع البحر، طنطا',
    lines: [{id: 'z8602', n: 'إكلير', q: 2, u: '', p: null}], done: false, sh: hash_('OSTEST'), pm: 'cod', src: 'app'});
  writeOrders_(a);
  Logger.log('TEST ORDER ' + id);
}

function rdKillTest() {
  var a = sweepDone_().filter(function (x) { return String(x.id).indexOf('RDTEST') !== 0; });
  writeOrders_(a);
  Logger.log('TEST ORDERS REMOVED, left ' + a.length);
}



// temporary: does this account's token allow sending Firebase messages?
function zzFcmProbe() {
  var tok = ScriptApp.getOAuthToken();
  var ti = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?access_token=' + tok, { muteHttpExceptions: true });
  Logger.log('TOKENINFO ' + ti.getResponseCode() + ' ' + String(ti.getContentText()).replace(/[\r\n]+/g, ' ').substring(0, 400));
  var body = { message: { token: 'AAAA', notification: { title: 'probe', body: 'probe' } } };
  var r = UrlFetchApp.fetch('https://fcm.googleapis.com/v1/projects/rose-sweets-orders/messages:send', {
    method: 'post', contentType: 'application/json', payload: JSON.stringify(body),
    headers: { Authorization: 'Bearer ' + tok, 'x-goog-user-project': 'rose-sweets-orders' }, muteHttpExceptions: true });
  Logger.log('FCM code=' + r.getResponseCode() + ' body=' + String(r.getContentText()).replace(/[\r\n]+/g, ' ').substring(0, 300));
}


function setAppMetaNow_() {
  setJson_('APPMETA', {code: 24, name: 'RoseSweets-4.11.apk', id: 'DEMO_APK_FILE_ID'});
  return JSON.stringify(appMeta_());
}
