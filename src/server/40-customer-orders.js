/**
 * Customer order view, tracking and transfer receipts.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */


/** Customer transfer receipts: saved privately in the shop owner's Drive (app-created files only, never shared, no public links), trashed with the order sweep. Uses the Drive advanced service (drive.file scope). */
function proofSave_(p) {
  if (!p || typeof p !== 'object') return {ok: false, error: 'data'};
  try {
    var mime = String(p.mime || ''), data = String(p.data || '');
    if (!/^(image\/jpeg|image\/png|image\/webp|application\/pdf)$/.test(mime)) return {ok: false, error: 'type'};
    if (!data || data.length > 5500000) return {ok: false, error: 'size'};
    var bytes = Utilities.base64Decode(data);
    if (!bytes || !bytes.length || bytes.length > 4200000) return {ok: false, error: 'size'};
    var fid = props_().getProperty('PROOF_FOLDER'), folderOk = false;
    if (fid) { try { Drive.Files.get(fid); folderOk = true; } catch (e1) {} }
    if (!folderOk) { var fo = Drive.Files.create({name: 'sweets-proofs', mimeType: 'application/vnd.google-apps.folder'}, null); fid = fo.id; props_().setProperty('PROOF_FOLDER', fid); }
    var nm = String(p.name || 'receipt').replace(/[^\w.؀-ۿ-]+/g, '_').slice(0, 60);
    var file = Drive.Files.create({name: nm, mimeType: mime, parents: [fid]}, Utilities.newBlob(bytes, mime, nm));
    return {ok: true, proof: {fid: file.id, mime: mime, name: nm}};
  } catch (e2) { return {ok: false, error: 'save'}; }
}

function proofTrash_(o) { try { if (o && o.pay && o.pay.proof && o.pay.proof.fid) Drive.Files.update({trashed: true}, o.pay.proof.fid); } catch (e) {} }


var CUST_HOUR_GLOBAL = 200, CUST_HOUR_ID = 40;

function custStatus_(o) { return typeof o.cx === 'number' ? 'cx' : (o.done === true ? 'done' : (typeof o.ou === 'number' ? 'out' : (typeof o.rd === 'number' ? 'ready' : (typeof o.pr === 'number' ? 'prep' : 'open')))); }

function custView_(o) {
  return {id: o.id, t: o.t, src: (o.src === 'wa' || o.src === 'app') ? o.src : null, name: o.name, phone: o.phone, note: o.note, rv: o.rv || 0, st: custStatus_(o), ed: typeof o.ed === 'number' ? o.ed : null,
    pm: o.pm === 'now' || o.pm === 'cod' ? o.pm : null, fee: (typeof o.fee === 'number' && isFinite(o.fee)) ? o.fee : null, disc: (o.disc && o.disc.pct) ? {c: String(o.disc.c), pct: Number(o.disc.pct), tgt: String(o.disc.tgt || '')} : null, promo: promoFor_(o.lines),
    pay: o.pay && typeof o.pay === 'object' && o.pay.st ? {st: String(o.pay.st), amt: Number(o.pay.amt) || 0, t: Number(o.pay.t) || 0} : null,
    dn: typeof o.ou === 'number' && o.done !== true ? String(o.dn || '') : '', dph: typeof o.ou === 'number' && o.done !== true ? String(o.dph || '') : '',
    pd: Number(o.pd) || 0, sub: o.sub ? 1 : 0, ro: o.ro ? {s: o.ro.s, c: o.ro.c} : null,
    lines: o.lines.map(function (l) { return {id: l.id, n: l.n, q: l.q, u: l.u, p: l.p}; })};
}

/** Same reply for unknown id, wrong secret and orders placed before this feature, so nothing can be probed. */
function custFind_(b, orders) {
  var id = String(b.id || ''), sec = String(b.sec || '');
  if (!/^[A-Za-z0-9_-]{12,40}$/.test(id) || !/^[A-Za-z0-9_-]{22,64}$/.test(sec)) return -1;
  var h = hash_('OS' + sec), at = -1;
  for (var k = 0; k < orders.length; k++) { if (orders[k].id === id && orders[k].sh && orders[k].sh === h) at = k; }
  return at;
}

function custLimit_(id) {
  var n0 = now_(), rl = getJson_('OCL', []).filter(function (x) { return n0 - x.t < 3600000; }), hi = hash_(id).slice(0, 10), same = 0;
  rl.forEach(function (x) { if (x.i === hi) same++; });
  if (rl.length >= CUST_HOUR_GLOBAL || same >= CUST_HOUR_ID) return false;
  rl.push({t: n0, i: hi}); setJson_('OCL', rl);
  return true;
}

function custOrder_(b) {
  var miss = {ok: false, error: 'missing'};
  if (!custLimit_(String(b.id || '').slice(0, 40))) return {ok: false, error: 'busy'};
  var orders = sweepDone_(), at = custFind_(b, orders);
  if (at < 0) return miss;
  var o = orders[at];
  if (b.action === 'myorder') return {ok: true, order: custView_(o)};
  var st = custStatus_(o), op = String(b.op || '');
  if (op === 'cancel') {
    if (st === 'cx') return {ok: true, order: custView_(o), dup: true};
    if (st !== 'open') return {ok: false, error: 'locked', order: custView_(o)};
    o.cx = now_(); o.rv = (o.rv || 0) + 1; if (o.pu && !o.pf) { loyAdd_(o.phone, o.pu); o.pf = 1; }
    writeOrders_(orders);
    return {ok: true, order: custView_(o), notify: 'طلب اتلغى'};
  }
  if (op !== 'edit') return {ok: false, error: 'action'};
  if (st !== 'open') return {ok: false, error: 'locked', order: custView_(o)};
  var name = String(b.name || '').replace(/\s+/g, ' ').trim().slice(0, 60), phone = normPhone_(b.phone), note = String(b.note || '').trim().slice(0, 300);
  if (!name || !phone) return {ok: false, error: 'contact'};
  if (!Array.isArray(b.lines) || b.lines.length < 1 || b.lines.length > 30) return {ok: false, error: 'lines'};
  var rv = Number(b.rv), cur = o.rv || 0;
  var eh = hash_(JSON.stringify([name, phone, note, b.lines.map(function (l) { l = l || {}; return [String(l.id), Number(l.q)]; }).sort()]));
  if (rv === cur - 1 && o.lh === eh) return {ok: true, order: custView_(o), dup: true};
  if (rv !== cur) return {ok: false, error: 'stale', order: custView_(o)};
  var cat = {};
  try { JSON.parse(readCatalog_()).items.forEach(function (x) { cat[x.id] = x; }); } catch (e) { return {ok: false, error: 'catalog'}; }
  var prior = {}; o.lines.forEach(function (l) { prior[l.id] = l; });
  var lines = [], seen = {};
  for (var i = 0; i < b.lines.length; i++) {
    var l = b.lines[i] || {}, id = String(l.id), q = Number(l.q);
    if (seen[id] || !qOk_(q, prior[id] ? prior[id].u : (cat[id] || {}).unit)) return {ok: false, error: 'lines'};
    seen[id] = 1;
    if (prior[id]) { lines.push({id: id, n: prior[id].n, q: q, u: prior[id].u, p: prior[id].p}); continue; }
    var it = cat[id];
    if (!it || it.available === false) return {ok: false, error: 'lines'};
    lines.push({id: it.id, n: it.name, q: q, u: it.unit || '', p: it.price === undefined ? null : it.price});
  }
  var keep = {name: o.name, phone: o.phone, note: o.note, lines: o.lines, rv: o.rv, ed: o.ed, lh: o.lh};
  o.name = name; o.phone = phone; o.note = note; o.lines = lines; o.rv = cur + 1; o.ed = now_(); o.lh = eh;
  if (orders.length > MAX_ORDERS || JSON.stringify(orders).length > MAX_ORD_CHARS) {
    for (var k in keep) { if (keep[k] === undefined) delete o[k]; else o[k] = keep[k]; }
    return {ok: false, error: 'full'};
  }
  writeOrders_(orders);
  return {ok: true, order: custView_(o), notify: 'طلب اتعدّل'};
}
