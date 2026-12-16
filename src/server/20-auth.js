/**
 * Passwords, token scopes and permission checks.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */


/** kind 'o' = read-only orders token (uid set = a person's own account, none = the shared legacy staff login); anything else = full owner token. Caps are per bucket. */
function bucket_(x) { return x.k === 'o' ? (x.u || 'legacy') : (x.k === 'c' ? 'cust-' + (x.u || '') : (x.k === 'd' ? 'drv-' + (x.u || '') : 'full')); }

function issueToken_(kind, uid) {
  var token = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
  var isO = kind === 'o', isC = kind === 'c', isD = kind === 'd';
  var list = getJson_('TOKENS', []).filter(function (x) { return x.exp > now_(); });
  var e = {h: hash_(token), exp: now_() + TOKEN_DAYS * 86400000};
  if (isO) e.k = 'o';
  if (isC) e.k = 'c';
  if (isD) e.k = 'd';
  if ((isO || isC || isD) && uid) e.u = uid;
  list.push(e);
  var bk = bucket_(e), same = list.filter(function (x) { return bucket_(x) === bk; }), cap = isC ? ACCT_TOKENS : (isD ? 4 : (!isO ? MAX_DEVICES : (uid ? ACCT_TOKENS : MAX_ORDER_DEVICES)));
  while (same.length > cap) { var old = same.shift(); list.splice(list.indexOf(old), 1); }
  setJson_('TOKENS', list);
  return {ok: true, token: token};
}

function utf8_(s) {
  var e = unescape(encodeURIComponent(String(s).normalize('NFKC'))), u = new Uint8Array(e.length);
  for (var i = 0; i < e.length; i++) u[i] = e.charCodeAt(i);
  return u;
}

function hex_(u) { var s = ''; for (var i = 0; i < u.length; i++) s += ('0' + u[i].toString(16)).slice(-2); return s; }

function unhex_(h) { var u = new Uint8Array(h.length / 2); for (var i = 0; i < u.length; i++) u[i] = parseInt(h.substr(i * 2, 2), 16); return u; }

/** Verify a password against the stored scrypt record {s:saltHex,h:hashHex,N,r,p}. Constant-time compare. */
function pwOk_(password, rec) {
  var dk = hex_(NobleKdf.scrypt(utf8_(password), unhex_(rec.s), {N: rec.N, r: rec.r, p: rec.p, dkLen: 32}));
  var d = dk.length ^ rec.h.length;
  for (var i = 0; i < dk.length; i++) d |= dk.charCodeAt(i) ^ rec.h.charCodeAt(i % rec.h.length);
  return d === 0;
}

/** Owner-only, run from the editor with a verifier computed elsewhere. Stores no plaintext. */
function setPasswordVerifier(saltHex, hashHex) {
  if (!/^[0-9a-f]{32}$/.test(saltHex) || !/^[0-9a-f]{64}$/.test(hashHex)) throw new Error('bad verifier');
  setJson_('PW', {s: saltHex, h: hashHex, N: 131072, r: 8, p: 1});
  props_().deleteProperty('LG');
}

function clearPassword() { props_().deleteProperty('PW'); props_().deleteProperty('LG'); }


/** Shared password login. Owner: PW/LG -> full token. Staff: PWS/LGS -> read-only orders token. Backoff counters are separate so staff guessing never slows the owner. */
function passwordLogin_(b, pwKey, lgKey, kind) {
  var pw = getJson_(pwKey, null), lg = getJson_(lgKey, {f: 0, t: 0, u: 0}), n0 = now_();
  if (!pw) return {ok: false, error: 'nopw'};
  if (lg.u > n0) return {ok: false, error: 'wait', retry: Math.ceil((lg.u - n0) / 1000)};
  if (typeof b.password !== 'string' || b.password.length < 1 || b.password.length > 200) return {ok: false, error: 'pw'};
  if (n0 - (lg.t || 0) > 3600000) lg.f = 0;
  if (!pwOk_(b.password, pw)) {
    lg.f = (lg.f || 0) + 1; lg.t = n0; lg.u = n0 + Math.min(300000, 5000 * Math.pow(2, lg.f - 1));
    setJson_(lgKey, lg);
    return {ok: false, error: 'pw'};
  }
  props_().deleteProperty(lgKey);
  return issueToken_(kind);
}

/** Owner-only, run from the editor: the STAFF verifier (scrypt, computed elsewhere). Staff can only read orders. */
function setStaffVerifier(saltHex, hashHex) {
  if (!/^[0-9a-f]{32}$/.test(saltHex) || !/^[0-9a-f]{64}$/.test(hashHex)) throw new Error('bad verifier');
  setJson_('PWS', {s: saltHex, h: hashHex, N: 131072, r: 8, p: 1});
  props_().deleteProperty('LGS');
}

/** Removes the staff password and every staff (read-only) token. */
function clearStaff() {
  props_().deleteProperty('PWS'); props_().deleteProperty('LGS');
  setJson_('TOKENS', getJson_('TOKENS', []).filter(function (x) { return x.k !== 'o' || !!x.u; }));
}


/** Returns {scope:'full'|'orders', uid, h} for a live token, else null. A person's token dies with the person. */
function tokenInfo_(t) {
  if (typeof t !== 'string' || t.length < 40) return null;
  var h = hash_(t), list = getJson_('TOKENS', []), n = now_();
  for (var i = 0; i < list.length; i++) if (list[i].h === h && list[i].exp > n) {
    var x = list[i];
    if (x.k === 'c') { var cu = userBy_(users_(), 'id', x.u); if (!cu) cu = custBy_(custs_(), 'id', x.u); if (!cu || cu.st !== 'active') return null; return {scope: 'customer', uid: x.u || '', h: h}; }
    if (x.k === 'd') { var dc0 = courierById_(x.u); if (!dc0 || dc0.on === false) return null; return {scope: 'courier', uid: x.u || '', h: h}; }
    if (x.k !== 'o') return {scope: 'full', uid: 'owner', h: h};
    if (x.u) { var u = userBy_(users_(), 'id', x.u); if (!u || u.st !== 'active') return null; }
    return {scope: 'orders', uid: x.u || '', h: h};
  }
  return null;
}

function tokenScope_(t) { var i = tokenInfo_(t); return i ? i.scope : ''; }

/** Full owner authority only. Every write action uses this, so a read-only orders token can never change anything. */
function tokenOk_(t) { return tokenScope_(t) === 'full'; }

/**
 * Own-account data (profile, avatar): the caller's own phone only.
 * The owner token may act for any phone; a person's token only for its own uid.
 */
function ownPhoneOk_(b, sc, info) {
  if (sc === 'full') return true;
  var p = normPhone_(b.ph) || '';
  return !!(p && info && info.uid && String(info.uid) === p);
}
