/**
 * Order storage, validation and order placement.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */



// ---------- customer orders (stored privately in script properties, chunked; never returned by GET) ----------
var MAX_ORDERS = 100, MAX_ORD_CHARS = 120000, ORD_HOUR_GLOBAL = 30, ORD_HOUR_PHONE = 3;

var ORD_P = 'ORD_';

var ORD_BK = 'BK_';

/** Strict read. Never returns an empty list as a stand-in for a failed read. */
function readOrdersStrict_() {
  var p = props_(), n = Number(p.getProperty(ORD_P + 'N') || 0);
  if (!n) return { ok: true, list: [], raw: '' };
  var str = '';
  for (var i = 0; i < n; i++) {
    var part = p.getProperty(ORD_P + i);
    if (typeof part !== 'string') return { ok: false, err: 'missing_chunk_' + i };
    str += part;
  }
  if (!str) return { ok: false, err: 'empty_with_n' };
  var a;
  try { a = JSON.parse(str); } catch (e) { return { ok: false, err: 'parse' }; }
  if (!Array.isArray(a)) return { ok: false, err: 'not_array' };
  return { ok: true, list: a, raw: str };
}

/** Reads orders. Throws on a failed read; never treats a failure as "no orders". */
function readOrders_() {
  var r = readOrdersStrict_();
  if (!r.ok) throw new Error('ORDERS_READ_FAILED:' + r.err);
  return r.list;
}

/** Keeps a full snapshot of the current orders JSON in Drive so a bad write can be undone. */
/** Creates the very first backup snapshot if none exists yet (before any write can happen). */
/** Creates the very first backup snapshot if none exists yet (before any write can happen). */
function ensureBackup_(list) {
  try { if (!props_().getProperty(ORD_BK + 'N')) backupOrders_(JSON.stringify(list || [])); } catch (e) {}
}

/** Full snapshot of the current orders JSON kept in script properties (last 3 slots), verified after write. */
function backupOrders_(raw) {
  try {
    var p = props_(), s = String(raw || '');
    var n = Number(p.getProperty(ORD_BK + 'N') || 0), slot = n % 3;
    var parts = Math.ceil(s.length / CHUNK) || 1, o = {}, i;
    for (i = 0; i < 40; i++) { if (p.getProperty(ORD_BK + slot + '_' + i) !== null) p.deleteProperty(ORD_BK + slot + '_' + i); }
    for (i = 0; i < parts; i++) o[ORD_BK + slot + '_' + i] = s.substr(i * CHUNK, CHUNK);
    o[ORD_BK + slot + '_N'] = String(parts);
    o[ORD_BK + slot + '_AT'] = new Date().toISOString();
    o[ORD_BK + 'N'] = String(n + 1);
    p.setProperties(o);
    var back = '';
    for (i = 0; i < parts; i++) back += p.getProperty(ORD_BK + slot + '_' + i) || '';
    return back === s;
  } catch (e) { return false; }
}

function ordBakInfo_() {
  var p = props_(), n = Number(p.getProperty(ORD_BK + 'N') || 0), cur = readOrdersStrict_();
  var out = { ok: true, count: n, at: '', len: 0, same: false };
  if (!n) return out;
  var slot = (n - 1) % 3, parts = Number(p.getProperty(ORD_BK + slot + '_N') || 0), str = '', i;
  for (i = 0; i < parts; i++) str += p.getProperty(ORD_BK + slot + '_' + i) || '';
  out.at = p.getProperty(ORD_BK + slot + '_AT') || '';
  out.len = str.length;
  out.same = cur.ok ? (str === JSON.stringify(cur.list)) : false;
  return out;
}

function writeOrders_(arr, allowEmpty) {
  var cur = readOrdersStrict_();
  if (!cur.ok) throw new Error('ORDERS_WRITE_BLOCKED_READ_FAILED:' + cur.err);
  if (!Array.isArray(arr)) throw new Error('ORDERS_WRITE_BAD_LIST');
  if (!arr.length && cur.list.length > 1 && !allowEmpty) throw new Error('ORDERS_WRITE_REFUSED_EMPTY');
  if (!backupOrders_(cur.raw)) throw new Error('ORDERS_BACKUP_FAILED');
  var str = JSON.stringify(arr), p = props_(), n = Math.ceil(str.length / CHUNK) || 1, old = Number(p.getProperty(ORD_P + 'N') || 0), o = {};
  for (var i = 0; i < n; i++) o[ORD_P + i] = str.substr(i * CHUNK, CHUNK);
  o[ORD_P + 'N'] = String(n);
  p.setProperties(o);
  for (var j = n; j < old; j++) p.deleteProperty(ORD_P + j);
  var chk = readOrdersStrict_();
  if (!chk.ok || JSON.stringify(chk.list) !== str) throw new Error('ORDERS_WRITE_VERIFY_FAILED');
  return true;
}

/** Canonical phone: digits only, Egyptian +20 / 0020 / 20 forms become 01xxxxxxxxx. Returns '' if invalid. */
function normPhone_(p) {
  var s = String(p || '').replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 1632); }).replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 1776); }); // ar-digits
  s = s.replace(/[\s\-().]/g, '');
  if (s.charAt(0) === '+') s = s.slice(1); else if (s.slice(0, 2) === '00') s = s.slice(2);
  var m = /^20(1\d{9})$/.exec(s);
  if (m) s = '0' + m[1];
  if (!/^01[0125]\d{8}$/.test(s)) return '';
  return s;
}

/** Owner-approved rule: an order the owner marked done is deleted 7 days after the mark. Only done===true orders with a stored mark time are ever removed; pending or un-marked orders never are.
 *  Runs inside normal requests (already under the script lock), so there is no background trigger and no extra permission. Orders marked done before this rule have no mark time yet: they get one now and start their 7 days then. */
var DONE_KEEP_MS = 7 * 86400000;

function sweepDone_() {
  var a = readOrders_(), n0 = now_(), changed = false, keep = [];
  ensureBackup_(a);
  for (var i = 0; i < a.length; i++) {
    var x = a[i];
    if (typeof x.cx === 'number' && n0 - x.cx >= DONE_KEEP_MS) { changed = true; proofTrash_(x); continue; }
    if (x.done === true) {
      if (typeof x.dt !== 'number') { x.dt = n0; changed = true; }
      else if (n0 - x.dt >= DONE_KEEP_MS) { changed = true; proofTrash_(x); continue; }
    }
    keep.push(x);
  }
  if (changed) writeOrders_(keep, true);
  return keep;
}

/** Public, validated against the server catalog. Returns {ok,id} only after the order is stored. */
function placeOrder_(b) {
  var id = String(b.id || '');
  if (!/^[A-Za-z0-9_-]{12,40}$/.test(id)) return {ok: false, error: 'bad'};
  var name = String(b.name || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  var phone = normPhone_(b.phone);
  var note = String(b.note || '').trim().slice(0, 300);
  if (!name || !phone) return {ok: false, error: 'contact'};
  if (!Array.isArray(b.lines) || b.lines.length < 1 || b.lines.length > 30) return {ok: false, error: 'lines'};
  var raw = b.lines.map(function (l) { l = l || {}; return [String(l.id), Number(l.q)]; }).sort();
  var rl0 = null;
  if (b.loc && typeof b.loc === 'object') rl0 = [Math.round(Number(b.loc.lat) * 1e5) / 1e5, Math.round(Number(b.loc.lng) * 1e5) / 1e5, Number(b.loc.acc)];
  var ph0 = hash_(JSON.stringify([name, phone, note, raw, rl0]));
  var orders = sweepDone_();
  // Idempotent retry first: an already stored id never fails on catalog changes, time or rate limits.
  for (var k = 0; k < orders.length; k++) {
    if (orders[k].id === id) return orders[k].ph === ph0 ? {ok: true, id: id, dup: true} : {ok: false, error: 'conflict'};
  }
  var loc = null;
  if (b.loc) {
    var la = Number(b.loc.lat), lo = Number(b.loc.lng), ac = Number(b.loc.acc), lt = Number(b.loc.t);
    if (typeof b.loc.lat !== 'number' || typeof b.loc.lng !== 'number' || typeof b.loc.acc !== 'number' || typeof b.loc.t !== 'number') return {ok: false, error: 'loc'};
    if (typeof b.loc !== 'object' || !isFinite(la) || !isFinite(lo) || la < -90 || la > 90 || lo < -180 || lo > 180 || (la === 0 && lo === 0)) return {ok: false, error: 'loc'};
    if (!isFinite(ac) || ac < 0 || ac > 100000) return {ok: false, error: 'loc'};
    if (!isFinite(lt) || now_() - lt > 15 * 60000 || lt - now_() > 5 * 60000) return {ok: false, error: 'loc'};
    loc = {lat: Math.round(la * 1e5) / 1e5, lng: Math.round(lo * 1e5) / 1e5, acc: Math.round(ac)};
  }
  var cat = {};
  try { JSON.parse(readCatalog_()).items.forEach(function (x) { cat[x.id] = x; }); } catch (e) { return {ok: false, error: 'catalog'}; }
  var lines = [], seen = {};
  for (var i = 0; i < b.lines.length; i++) {
    var l = b.lines[i] || {}, it = cat[String(l.id)], q = Number(l.q);
    if (!it || it.available === false || seen[it.id] || !qOk_(q, it.unit)) return {ok: false, error: 'lines'};
    seen[it.id] = 1;
    lines.push({id: it.id, n: it.name, q: q, u: it.unit || '', p: it.price === undefined ? null : it.price});
  }
  var n0 = now_(), rl = getJson_('ORL', []).filter(function (x) { return n0 - x.t < 3600000; }), ph = hash_(phone).slice(0, 10), same = 0;
  rl.forEach(function (x) { if (x.p === ph) same++; });
  if (rl.length >= ORD_HOUR_GLOBAL || same >= ORD_HOUR_PHONE) return {ok: false, error: 'busy'};
  var o = {id: id, t: n0, name: name, phone: phone, note: note, lines: lines, done: false, ph: ph0};
  if (b.pm === 'now' || b.pm === 'cod') o.pm = b.pm;
  o.src = b.src === 'wa' ? 'wa' : 'app';
  if (/^[A-Za-z0-9_-]{22,64}$/.test(String(b.sec || ''))) { o.sh = hash_('OS' + String(b.sec)); o.rv = 0; }
  if (/^[A-Za-z0-9_-]{12,40}$/.test(String(b.prev || ''))) o.prev = String(b.prev);
  if (loc) o.loc = loc;
  if (/^[A-Za-z0-9_-]{16,64}$/.test(String(b.lk || ''))) o.lk = lkh_(b.lk);
  if (b.useP === true) {
    var lc = loyCfg_(), le = loyGet_(phone);
    if (!lc.on || !lc.rx || !lc.ry || !o.lk || !le.h || le.h !== o.lk || (Number(le.p) || 0) < lc.rx) return {ok: false, error: 'points'};
    o.pd = lc.ry; o.pu = lc.rx;
  }
  if (subActive_(phone) && subDevOk_(phone, o.lk)) { o.sub = 1; o.fee = 0; }
  if (String(b.code || '').trim()) { var cdf = codeFind_(b.code); if (!cdf) return {ok: false, error: 'code'};
    if (cdf.req && cdf.req.id) { var rq = 0; lines.forEach(function (ln) { if (ln.id === cdf.req.id) rq += ln.q; }); if (rq < (cdf.req.min || 1)) return {ok: false, error: 'codecond'}; }
    o.disc = {c: cdf.c, pct: cdf.pct}; if (cdf.tgt) o.disc.tgt = cdf.tgt; }
  if (/^[A-Za-z0-9_:\-]{50,400}$/.test(String(b.ftoken || ''))) o.ft = String(b.ftoken);
  if (o.pm === 'now') {
    var prf = String(b.payref || '').trim().slice(0, 200);
    if (prf.replace(/\s/g, '').length < 4) return {ok: false, error: 'payref'};
    var prb = b.payproof ? proofSave_(b.payproof) : null;
    if (b.payok === true || prf || (prb && prb.ok)) {
      o.pay = {st: 'cust', ref: prf, img: '', t: now_()};
      if (prb && prb.ok) o.pay.proof = prb.proof; else if (prb) o.pay.upf = true;
    }
  }
  orders.push(o);
  if (orders.length > MAX_ORDERS || JSON.stringify(orders).length > MAX_ORD_CHARS) return {ok: false, error: 'full'};
  writeOrders_(orders);
  try { tgNewOrder_(o); } catch (e) {}
  if (o.pu) loyAdd_(phone, -o.pu);
  rl.push({t: n0, p: ph}); setJson_('ORL', rl);
  try {
    var stq = vstRead_();
    stq.ord++;
    var cq = hash_('CP' + phone).slice(0, 12);
    if (stq.cust.indexOf(cq) < 0) { stq.cust.push(cq); if (stq.cust.length > 3000) stq.cust.shift(); }
    setJson_('VST', stq);
  } catch (e9) {}
  return {ok: true, id: id, pm: o.pm || null, promo: promoFor_(lines), pd: o.pd || 0, sub: o.sub ? 1 : 0};
}


function zzMeta20() { setAppMeta(20, 'app-demo.apk', 'DEMO_APK_FILE_ID'); Logger.log('META ' + JSON.stringify(appMeta_())); }

function recountPhotos_() {
  var fid = props_().getProperty('FOLDER_ID'), n = 0, tok = null;
  if (!fid) return Number(props_().getProperty('PHOTO_COUNT') || 0);
  do {
    var r = Drive.Files.list({q: "'" + fid + "' in parents and trashed = false and mimeType != 'application/vnd.google-apps.folder'", pageSize: 1000, fields: 'nextPageToken, files(id)', pageToken: tok});
    n += (r.files || []).length; tok = r.nextPageToken || null;
  } while (tok);
  props_().setProperty('PHOTO_COUNT', String(n));
  return n;
}

function zzRecount() { var before = props_().getProperty('PHOTO_COUNT'); var n = recountPhotos_(); Logger.log('RECOUNT before=' + before + ' now=' + n); }


function saveImg_(data, nm) {
  var total = Number(props_().getProperty('PHOTO_COUNT') || 0);
  if (total >= MAX_TOTAL_PHOTOS) { total = recountPhotos_(); if (total >= MAX_TOTAL_PHOTOS) return {ok: false, error: 'photo limit'}; }
  var bytes = Utilities.base64Decode(data);
  if (bytes.length > MAX_IMG_BYTES) return {ok: false, error: 'size'};
  if (bytes.length < 4 || bytes[0] !== -1 || bytes[1] !== -40 || bytes[2] !== -1) return {ok: false, error: 'not jpeg'};
  var blob = Utilities.newBlob(bytes, 'image/jpeg', String(nm || 'p.jpg').replace(/[^\w.-]/g, '_').slice(0, 60));
  var file = Drive.Files.create({name: blob.getName(), mimeType: 'image/jpeg', parents: [props_().getProperty('FOLDER_ID')]}, blob);
  Drive.Permissions.create({role: 'reader', type: 'anyone'}, file.id);
  props_().setProperty('PHOTO_COUNT', String(total + 1));
  return {ok: true, url: 'https://drive.google.com/thumbnail?id=' + file.id + '&sz=w900'};
}
