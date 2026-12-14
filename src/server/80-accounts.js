/**
 * Per-person accounts, email codes and password policy.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */


// ---------- per-person accounts (staff read-only) + owner recovery. Codes are emailed only to addresses the owner enrolled. ----------
var USERS_MAX = 8, MAIL_DAY_CAP = 20, MAIL_GAP_MS = 120000, INVITE_MS = 24 * 3600000, ACCT_TOKENS = 3;

var DUMMY_PW = {s: '00000000000000000000000000000000', h: '0000000000000000000000000000000000000000000000000000000000000000', N: 131072, r: 8, p: 1};

var WEAK_ = ['123456', '1234567', '12345678', 'abc123', '123abc', 'password', 'password1', 'qwerty1', 'qwerty123', 'a12345', 'abcdef1', '111111a', 'a111111'];


function users_() { return getJson_('USERS', []); }

function saveUsers_(u) { setJson_('USERS', u); }

function custs_() { return getJson_('CUST', []); }

function saveCusts_(u) { setJson_('CUST', u); }

function custBy_(list, k, v) { for (var i = 0; i < list.length; i++) if (list[i][k] === v) return list[i]; return null; }

function normEmail_(e) {
  var s = String(e || '').trim().toLowerCase();
  if (s.length > 120 || /[\s,;<>"'()\\]/.test(s) || !/^[^@]{1,64}@[^@]{1,100}\.[^@.]{2,}$/.test(s)) return '';
  return s;
}

function cleanName_(n) { return String(n || '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40); }

function userBy_(list, k, v) { for (var i = 0; i < list.length; i++) if (list[i][k] === v) return list[i]; return null; }

function randCode_() {
  var u = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''), c = '';
  for (var i = 0; i < 8; i++) c += ALPHABET.charAt(parseInt(u.substr(i * 2, 2), 16) % ALPHABET.length);
  return c;
}


/** 6-digit numeric code for emails (login2 / verify / recovery). randCode_ stays for ids and generated passwords. */
function mailCode_() {
  var u = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''), c = '';
  for (var i = 0; i < 6; i++) c += String(parseInt(u.substr(i * 2, 2), 16) % 10);
  return c;
}

function makeVerifier_(pw) {
  var s = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').slice(0, 32);
  return {s: s, h: hex_(NobleKdf.scrypt(utf8_(pw), unhex_(s), {N: 131072, r: 8, p: 1, dkLen: 32})), N: 131072, r: 8, p: 1};
}

/** owner=true: 12+ chars. Otherwise 6+ chars with a letter and a digit. Returns '' when fine, else 'weak' or 'same'. */
function pwPolicy_(pw, owner, email) {
  if (typeof pw !== 'string') return 'weak';
  var s = pw.normalize('NFKC'), len = Array.from(s).length;
  if (owner) { if (len > 200 || len < 12) return 'weak'; } else if (!/^[0-9]{6}$/.test(pw)) return 'weak';
  if (/^(.)\1*$/u.test(s) || WEAK_.indexOf(s.toLowerCase()) >= 0) return 'weak';
  if (email && (s.toLowerCase() === email || s.toLowerCase() === email.split('@')[0])) return 'weak';
  var ow = getJson_('PW', null), st = getJson_('PWS', null);
  if (ow && pwOk_(pw, ow)) return 'same';
  if (st && pwOk_(pw, st)) return 'same';
  return '';
}

/** Per-address failure backoff for account logins and password checks (also covers unknown addresses so nothing leaks). */
function alg_(email) {
  var m = getJson_('ALG', {}), k = hash_(email).slice(0, 16), n = now_(), e = m[k] || {f: 0, t: 0, u: 0};
  return {map: m, key: k, e: e, n: n};
}

function algWait_(a) { return a.e.u > a.n ? Math.ceil((a.e.u - a.n) / 1000) : 0; }

function algFail_(a) {
  if (a.n - (a.e.t || 0) > 3600000) a.e.f = 0;
  a.e.f++; a.e.t = a.n; a.e.u = a.n + Math.min(300000, 5000 * Math.pow(2, a.e.f - 1));
  a.map[a.key] = a.e;
  var ks = Object.keys(a.map);
  if (ks.length > 40) ks.sort(function (x, y) { return a.map[x].t - a.map[y].t; }).slice(0, ks.length - 40).forEach(function (k) { delete a.map[k]; });
  setJson_('ALG', a.map);
}

function algClear_(a) { delete a.map[a.key]; setJson_('ALG', a.map); }


/** The only place an email leaves the script. Fixed templates; only name and code vary. */
var MAILWHY = '';

function mailAllowed_(addr) {
  MAILWHY = '';
  var log = getJson_('MLOG', []).filter(function (x) { return now_() - x.t < 86400000; }), ah = hash_(addr).slice(0, 12);
  if (log.length >= MAIL_DAY_CAP) { MAILWHY = 'mailcap'; return false; }
  for (var i = 0; i < log.length; i++) if (log[i].a === ah && now_() - log[i].t < MAIL_GAP_MS) { MAILWHY = 'soon'; return false; }
  return true;
}

/** Anonymous usage stats: hashed device ids, daily visit counts, cumulative order and customer counters. No names, phones or content are stored here. */
function vstRead_() { var st = getJson_('VST', null); if (!st || typeof st !== 'object') st = {}; st.days = st.days || {}; st.dev = st.dev || []; st.cust = st.cust || []; st.ord = st.ord || 0; return st; }

function ping_(b) {
  var d = String(b.d || '');
  if (!/^[A-Za-z0-9_-]{8,40}$/.test(d)) return {ok: false};
  var h = hash_('DV' + d).slice(0, 12);
  var day = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  var st = vstRead_(), dd = st.days[day] || {v: 0, u: []};
  dd.v++;
  if (!st.since) st.since = Date.now();
  if (dd.u.indexOf(h) < 0) { dd.u.push(h); if (dd.u.length > 400) dd.u.shift(); }
  st.days[day] = dd;
  var ks = Object.keys(st.days).sort();
  while (ks.length > 14) delete st.days[ks.shift()];
  if (st.dev.indexOf(h) < 0) { st.dev.push(h); if (st.dev.length > 5000) st.dev.shift(); }
  setJson_('VST', st);
  return {ok: true};
}

function sendCode_(name, addr, kind, code) {
  if (!mailAllowed_(addr)) return false;
  var shopNm = (shopInfo_() || {}).name || 'ROSE SWEETS';
  var subj = kind === 'r' ? 'استرجاع كلمة السر - ' + shopNm : (kind === 'a' ? 'تفعيل حساب جديد - ' + shopNm : (kind === 'd' ? 'كود دخول من موبايل جديد - ' + shopNm : 'تأكيد الإيميل - ' + shopNm));
  var what = kind === 'r' ? 'كود استرجاع كلمة السر' : (kind === 'd' ? 'كود دخولك من موبايل جديد' : 'كود تأكيد إيميلك');
  var body = kind === 'a'
    ? 'تم إنشاء حساب بإيميل ' + name + ' في تطبيق ' + shopNm + '. كود التفعيل هو ' + code + '. صالح ٢٤ ساعة ولمرة واحدة. لو حضرتك ما أنشأتش الحساب ده، تجاهل الرسالة وما تشاركش الكود مع حد.'
    : 'أهلاً ' + name + '، ' + what + ' في تطبيق ' + shopNm + ' هو ' + code + '. صالح ١٠ دقايق ولمرة واحدة. لو ما طلبتش ده، تجاهل الرسالة وما تشاركش الكود مع حد.';
  try { MailApp.sendEmail({to: addr, subject: subj, body: body, name: shopNm}); } catch (e) { console.log('mailfail: ' + e); return false; }
  var log = getJson_('MLOG', []).filter(function (x) { return now_() - x.t < 86400000; });
  log.push({t: now_(), a: hash_(addr).slice(0, 12)}); setJson_('MLOG', log);
  return true;
}

function newCd_(kind, code, addr) { var c = {h: hash_(code), exp: now_() + CODE_MINUTES * 60000, tries: 0}; if (kind === 'e') c.a = addr; return c; }

/** Checks a stored code record; counts the try. Returns true on match (record is then spent by the caller). */
function cdOk_(holder, kind, code) {
  var f = 'c' + kind, c = holder[f];
  if (!c || c.exp < now_() || c.tries >= CODE_TRIES) { delete holder[f]; return false; }
  if (typeof code !== 'string' || hash_(code.trim().toUpperCase()) !== c.h) { c.tries++; return false; }
  return true;
}

function revokeUser_(id) { setJson_('TOKENS', getJson_('TOKENS', []).filter(function (x) { return x.u !== id; })); }

function revokeOwnerTokens_(exceptHash) { props_().deleteProperty('DTR'); setJson_('TOKENS', getJson_('TOKENS', []).filter(function (x) { return x.k === 'o' || (exceptHash && x.h === exceptHash); })); }


/** Owner-only account admin (full token). */
function acctAdmin_(b) {
  var us = users_(), o = getJson_('OWN', {});
  if (b.action === 'acctlist') {
    return {ok: true, max: USERS_MAX, legacy: !!getJson_('PWS', null), owner: {email: o.email || '', em: !!o.em}, users: us.map(function (u) { return {id: u.id, name: u.name, email: u.email, st: u.st, role: u.role || 'customer'}; })};
  }
  if (b.action === 'legacyoff') { clearStaff(); return {ok: true}; }
  if (b.action === 'acctadd') {
    var name = cleanName_(b.name), em = normEmail_(b.email);
    if (!name || !em) return {ok: false, error: 'bad'};
    if (us.length >= USERS_MAX) return {ok: false, error: 'limit'};
    if (userBy_(us, 'email', em) || o.email === em) return {ok: false, error: 'dup'};
    var pe = pwPolicy_(b.password, false, em);
    if (pe) return {ok: false, error: pe};
    if (!o.email) return {ok: false, error: 'mail'};
    var code = mailCode_(), id = 'u' + randCode_().toLowerCase();
    if (!sendCode_(name + ' (' + em + ')', o.email, 'a', code)) return {ok: false, error: MAILWHY || 'mail'};
    us.push({id: id, name: name, email: em, st: 'pending', role: b.role === 'staff' ? 'staff' : 'customer', pw: makeVerifier_(String(b.password)), ca: {h: hash_(code), exp: now_() + INVITE_MS, tries: 0}});
    saveUsers_(us);
    return {ok: true, pending: true};
  }
  var u = userBy_(us, 'id', String(b.id || ''));
  if (!u) return {ok: false, error: 'missing'};
  if (b.action === 'acctedit') {
    var nn = cleanName_(b.name), rch = (b.role === 'staff' || b.role === 'customer') && b.role !== (u.role || 'customer');
    if (nn) u.name = nn;
    if (rch) u.role = b.role;
    saveUsers_(us); if (rch) revokeUser_(u.id);
    return {ok: true};
  }
  if (b.action === 'acctsetpw') { // v14: manager sets a new 6-digit password directly, no email
    var pe3 = pwPolicy_(String(b.password || ''), false, u.email);
    if (pe3) return {ok: false, error: pe3};
    u.pw = makeVerifier_(b.password); delete u.td; delete u.cd; delete u.cdk;
    saveUsers_(us); revokeUser_(u.id);
    return {ok: true};
  }
  if (b.action === 'acctdel') { saveUsers_(us.filter(function (x) { return x.id !== u.id; })); revokeUser_(u.id); return {ok: true}; }
  if (b.action === 'acctreinvite') {
    if (b.email !== undefined) {
      var em2 = normEmail_(b.email);
      if (!em2) return {ok: false, error: 'bad'};
      if ((userBy_(us, 'email', em2) && userBy_(us, 'email', em2).id !== u.id) || o.email === em2) return {ok: false, error: 'dup'};
      u.email = em2;
    }
    if (typeof b.password === 'string' && b.password) {
      var pe2 = pwPolicy_(b.password, false, u.email);
      if (pe2) return {ok: false, error: pe2};
      u.pw = makeVerifier_(b.password);
    }
    if (!u.pw) return {ok: false, error: 'pw'};
    if (!o.email) return {ok: false, error: 'mail'};
    var c2 = mailCode_();
    if (!sendCode_(u.name + ' (' + u.email + ')', o.email, 'a', c2)) return {ok: false, error: MAILWHY || 'mail'};
    u.st = 'pending'; delete u.inv; delete u.cv; delete u.cr; delete u.ce; delete u.td; delete u.cd; delete u.cdk; u.ca = {h: hash_(c2), exp: now_() + INVITE_MS, tries: 0};
    saveUsers_(us); revokeUser_(u.id);
    return {ok: true, pending: true};
  }
  if (b.action === 'acctactivate') {
    if (u.st !== 'pending' || !u.ca) return {ok: false, error: 'code'};
    var gd = cdOk_(u, 'a', b.code);
    if (gd) { delete u.ca; u.st = 'active'; }
    saveUsers_(us);
    return gd ? {ok: true} : {ok: false, error: 'code'};
  }
  return {ok: false, error: 'action'};
}


/** Public account actions (no token). Failures are deliberately uniform. */
/** Customer self-service accounts: phone is the account id, email proves ownership (code), password for later logins. Passwords stored as salted scrypt verifiers only. */
function kgUnit_(u) { return /كيلو|كجم|كغ|kg/i.test(String(u || '')); }
