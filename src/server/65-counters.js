/**
 * Anonymous usage counters (no names, no phones, hashed device ids only).
 */

function cntKey_(a) {
  var k = String(a || '').toLowerCase().replace(/[^a-z0-9_-]/g, '');
  return k.slice(0, 16);
}

function cntHash_(d) {
  return hash_('DV' + d).slice(0, 8);
}

function cntDay_() {
  return Math.floor(Date.now() / 86400000);
}

function cntDayStr_(dn) {
  try {
    return Utilities.formatDate(new Date(dn * 86400000 + 43200000), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  } catch (e) { return ''; }
}

function cntMs_(dn) {
  return dn ? dn * 86400000 : 0;
}

function cntIp_(x) {
  var s = String(x || '').trim().slice(0, 45);
  return /^[0-9a-fA-F:.]{3,45}$/.test(s) ? s : '';
}

function cntRec_(k) {
  var st = getJson_('CNT_' + k, null);
  if (!st || typeof st !== 'object') st = {};
  st.dev = st.dev || {}; st.first = st.first || 0; st.last = st.last || 0;
  return st;
}

function cntNorm_(x) {
  if (!x || typeof x !== 'object' || Array.isArray(x)) {
    var day = Number(x) || 0, o = {};
    if (day) o[String(day)] = 1;
    return { f: day, l: day, t: 0, f0: 0, d: o, ip: '', ipt: 0, did: '' };
  }
  x.f = Number(x.f) || 0; x.l = Number(x.l) || 0; x.t = Number(x.t) || 0;
  x.f0 = Number(x.f0) || 0;
  x.d = (x.d && typeof x.d === 'object') ? x.d : {};
  x.ip = String(x.ip || ''); x.ipt = Number(x.ipt) || 0;
  x.did = String(x.did || '').slice(0, 40);
  return x;
}

function cntExList_(k) {
  var a = getJson_('CNTX_' + k, []);
  if (!Array.isArray(a)) return [];
  var out = [];
  for (var i = 0; i < a.length; i++) out.push(String(a[i]));
  return out;
}

function cntExSave_(k, a) {
  setJson_('CNTX_' + k, a.slice(0, 800));
}


function cntPing_(b) {
  try {
    var k = cntKey_(b && b.app), d = String((b && b.d) || '');
    if (!k) return { ok: false };
    if (CNT_APPS.indexOf(k) < 0) return { ok: true, skipped: true };
    if (!/^[A-Za-z0-9_-]{8,40}$/.test(d)) return { ok: false };
    var now = Date.now(), day = cntDay_(), h = cntHash_(d);
    var st = cntRec_(k), rec = cntNorm_(st.dev[h]);
    if (!rec.f) rec.f = day;
    if (!rec.f0) rec.f0 = now;
    rec.l = day; rec.t = now; rec.did = d;
    rec.d[String(day)] = (Number(rec.d[String(day)]) || 0) + 1;
    var ip = cntIp_(b && b.ip);
    if (ip) { rec.ip = ip; rec.ipt = now; }
    var cut = day - CNT_DAYS, dk = Object.keys(rec.d);
    for (var i = 0; i < dk.length; i++) if (Number(dk[i]) < cut) delete rec.d[dk[i]];
    st.dev[h] = rec;
    var kc = day - CNT_KEEPDAYS, hk = Object.keys(st.dev);
    for (var j = hk.length - 1; j >= 0; j--) {
      var r2 = cntNorm_(st.dev[hk[j]]);
      if (!r2.l || r2.l < kc) delete st.dev[hk[j]];
    }
    hk = Object.keys(st.dev);
    if (hk.length > CNT_DEVCAP) {
      hk.sort(function (x, y) { return (cntNorm_(st.dev[x]).l || 0) - (cntNorm_(st.dev[y]).l || 0); });
      for (var m = 0; m < hk.length - CNT_DEVCAP; m++) delete st.dev[hk[m]];
    }
    while (Object.keys(st.dev).length > 20 && JSON.stringify(st).length > 8500) {
      var old = Object.keys(st.dev).sort(function (x, y) { return (cntNorm_(st.dev[x]).l || 0) - (cntNorm_(st.dev[y]).l || 0); });
      delete st.dev[old[0]];
    }
    st.last = now;
    if (!st.first) st.first = now;
    setJson_('CNT_' + k, st);
    return { ok: true };
  } catch (e) { return { ok: false, error: 'cnt' }; }
}

function cntEx_(b) {
  try {
    var k = cntKey_(b && b.app);
    if (!k) return { ok: false, error: 'app' };
    var want = String((b && b.h) || '');
    if (!want && b && b.d) want = cntHash_(String(b.d));
    want = want.toLowerCase().slice(0, 40);
    if (!want) return { ok: false, error: 'dev' };
    var st = cntRec_(k), hk = Object.keys(st.dev), h = want;
    for (var i = 0; i < hk.length; i++) if (hk[i].toLowerCase() === want) { h = hk[i]; break; }
    var list = cntExList_(k), on = !(b && b.on === false), keep = [];
    for (var j = 0; j < list.length; j++) if (String(list[j]).toLowerCase() !== want) keep.push(String(list[j]));
    if (on) keep.push(h);
    cntExSave_(k, keep);
    return { ok: true, app: k, excluded: keep };
  } catch (e) { return { ok: false, error: 'cntex' }; }
}

function cntStats_() {
  var out = { ok: true, now: Date.now(), apps: {}, devices: [], excluded: {} };
  var now = Date.now(), day = cntDay_();
  var keys = props_().getKeys() || [];
  keys.forEach(function (key) {
    if (key.indexOf('CNT_') !== 0) return;
    var k = key.slice(4), st = cntRec_(k), ex = cntExList_(k), exSet = {};
    for (var q = 0; q < ex.length; q++) exSet[String(ex[q]).toLowerCase()] = 1;
    var hk = Object.keys(st.dev), lastDay = '', lastOpen = 0;
    var agg = { devicesAll: 0, devices7: 0, devices30: 0, visits7: 0, visits30: 0, visitsAll: 0, devicesRaw: hk.length, excludedCount: ex.length, lastOpen: 0, lastDay: '', first: st.first || 0 };
    for (var i = 0; i < hk.length; i++) {
      var h = hk[i], rec = cntNorm_(st.dev[h]), isEx = !!exSet[String(h).toLowerCase()];
      var v7 = 0, v30 = 0, vAll = 0, dk = Object.keys(rec.d);
      for (var j = 0; j < dk.length; j++) {
        var dn = Number(dk[j]), c = Number(rec.d[dk[j]]) || 0;
        vAll += c;
        if (dn >= day - 6) v7 += c;
        if (dn >= day - 29) v30 += c;
      }
      if (!isEx) {
        agg.devicesAll++;
        agg.visitsAll += vAll; agg.visits7 += v7; agg.visits30 += v30;
        if (rec.l >= day - 6) agg.devices7++;
        if (rec.l >= day - 29) agg.devices30++;
        if (rec.t > lastOpen) lastOpen = rec.t;
        var ds = cntDayStr_(rec.l);
        if (ds > lastDay) lastDay = ds;
      }
      out.devices.push({
        app: k, h: h, id: rec.did || '',
        first: rec.f0 || cntMs_(rec.f), last: rec.t || cntMs_(rec.l),
        firstDay: cntDayStr_(rec.f), lastDay: cntDayStr_(rec.l),
        visits: vAll, visits7: v7, visits30: v30,
        ip: rec.ip || '', ipAt: rec.ipt || 0,
        excluded: isEx, test: isEx
      });
    }
    agg.lastOpen = lastOpen || st.last || 0;
    agg.lastDay = lastDay;
    out.excluded[k] = ex;
    out.apps[k] = agg;
  });
  out.devices.sort(function (x, y) { return (y.last || 0) - (x.last || 0); });
  return out;
}


/** Marks every device whose first open is before b.ts as excluded (test). Optional b.app, else the three dev apps. */
function cntMarkBefore_(b) {
  try {
    var ts = Number(b && b.ts);
    if (!ts || ts <= 0) return {ok: false, error: 'ts'};
    var want = cntKey_(b && b.app), apps = want ? [want] : ['awdati', 'tv', 'slides'];
    var out = {}, total = 0;
    for (var i = 0; i < apps.length; i++) {
      var k = apps[i];
      if (!props_().getProperty('CNT_' + k)) { out[k] = 0; continue; }
      var st = cntRec_(k), hk = Object.keys(st.dev), list = cntExList_(k), low = {};
      for (var j = 0; j < list.length; j++) low[String(list[j]).toLowerCase()] = 1;
      var n = 0;
      for (var q = 0; q < hk.length; q++) {
        var rec = cntNorm_(st.dev[hk[q]]), first = Number(rec.f0) || cntMs_(rec.f);
        if (!first || first >= ts) continue;
        var lk = hk[q].toLowerCase();
        if (!low[lk]) { list.push(hk[q]); low[lk] = 1; n++; }
      }
      cntExSave_(k, list);
      out[k] = n;
      total += n;
    }
    return {ok: true, marked: total, apps: out, ts: ts};
  } catch (e) { return {ok: false, error: 'mark'}; }
}
