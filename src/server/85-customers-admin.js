/**
 * Customer admin, ratings and public account helpers.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */

function qOk_(q, u) { return q >= 0.5 && q <= 50 && Math.floor(q * 2) === q * 2 && (Math.floor(q) === q || kgUnit_(u)); }

function custAdmin_(b) {
  var us = custs_(), u = custBy_(us, 'id', normPhone_(b.phone));
  if (!u) return {ok: false, error: 'none'};
  if (b.action === 'custdel') { saveCusts_(us.filter(function (x) { return x.id !== u.id; })); return {ok: true}; }
  if (b.action === 'custblock') { u.st = 'blocked'; saveCusts_(us); return {ok: true, st: u.st}; }
  if (b.action === 'custsuspend') { u.st = 'suspended'; saveCusts_(us); return {ok: true, st: u.st}; }
  if (b.action === 'custunblock' || b.action === 'custresume') { u.st = u.pw ? 'active' : 'pending'; saveCusts_(us); return {ok: true, st: u.st}; }
  if (b.action === 'custupd') {
    var em = normEmail_(b.email);
    if (!em) return {ok: false, error: 'mail'};
    var dup = custBy_(us, 'em', em);
    if (dup && dup !== u) return {ok: false, error: 'exists'};
    u.em = em;
    var nm = cleanName_(b.name);
    if (nm) u.name = nm; else delete u.name;
    saveCusts_(us);
    return {ok: true};
  }
  if (b.action === 'custsetpw') {
    var pss = String(b.password || '').normalize('NFKC');
    if (Array.from(pss).length < 6 || Array.from(pss).length > 200 || /^(.)\1*$/u.test(pss)) return {ok: false, error: 'weak'};
    u.pw = makeVerifier_(pss);
    delete u.fp;
    if (u.st === 'pending') u.st = 'active';
    saveCusts_(us);
    return {ok: true};
  }
  if (b.action === 'custpw') {
    var pw = randCode_();
    u.pw = makeVerifier_(pw);
    u.fp = true;
    saveCusts_(us);
    var mailed = false;
    if (u.em && mailAllowed_(u.em)) {
      var shopNm = (shopInfo_() || {}).name || 'ROSE SWEETS';
      try { MailApp.sendEmail({to: u.em, subject: 'كلمة سر مؤقتة - ' + shopNm, body: 'أهلاً ' + (u.name || 'عميلنا') + '، كلمة السر المؤقتة لحسابك في تطبيق ' + shopNm + ' هي ' + pw + '. هيتطلب منك تغييرها عند أول دخول. لو ما طلبتش ده، كلّم المحل.', name: shopNm}); mailed = true; } catch (e) { console.log('mailfail: ' + e); }
    }
    return {ok: true, mailed: mailed, pw: pw};
  }
  return {ok: false, error: 'bad'};
}

function custPublic_(b) {
  var ph = normPhone_(b.phone), us = custs_(), a, u;
  if (b.action === 'custme') {
    var ti = tokenInfo_(String(b.token || ''));
    if (!ti || ti.scope !== 'customer') return {ok: false, error: 'login'};
    u = custBy_(us, 'id', ti.uid);
    if (!u || u.st !== 'active') return {ok: false, error: 'login'};
    var ords = sweepDone_().filter(function (o) { return o.phone === u.id; });
    ords.sort(function (x, y) { return (y.t || 0) - (x.t || 0); });
    return {ok: true, phone: u.id, email: u.em || '', name: u.name || '', loy: loyGet_(u.id).p || 0, orders: ords.slice(0, 20).map(function (o) { return custView_(o); })};
  }
  if (b.action === 'custcheck') {
    a = alg_('c' + (ph || 'none'));
    if (algWait_(a)) return {ok: false, error: 'wait', retry: algWait_(a)};
    if (!ph) return {ok: false, error: 'phone'};
    var uc0 = custBy_(us, 'id', ph);
    return {ok: true, exists: !!(uc0 && uc0.st === 'active')};
  }
  if (b.action === 'custnew') {
    a = alg_('c' + (ph || 'none'));
    if (algWait_(a)) return {ok: false, error: 'wait', retry: algWait_(a)};
    if (!ph) return {ok: false, error: 'phone'};
    var psn = String(b.password || '').normalize('NFKC');
    if (Array.from(psn).length < 6 || Array.from(psn).length > 200 || /^(.)\1*$/u.test(psn)) return {ok: false, error: 'weak'};
    u = custBy_(us, 'id', ph);
    if (u && u.st === 'active') return {ok: false, error: 'exists'};
    if (u && u.st === 'blocked') return {ok: false, error: 'blocked'};
    if (u && u.st === 'suspended') return {ok: false, error: 'suspended'};
    if (!u) { u = {id: ph}; us.push(u); }
    delete u.cv; delete u.cr; delete u.fp;
    u.pw = makeVerifier_(psn); u.st = 'active'; u.t = now_();
    saveCusts_(us);
    return issueToken_('c', u.id);
  }
  if (b.action === 'custstart') {
    a = alg_('c' + (ph || 'none'));
    if (algWait_(a)) return {ok: false, error: 'wait', retry: algWait_(a)};
    var em = normEmail_(b.email);
    if (!ph) return {ok: false, error: 'phone'};
    if (!em) return {ok: false, error: 'email'};
    u = custBy_(us, 'id', ph);
    if (u && u.st === 'active') return {ok: false, error: 'exists'};
    var code = mailCode_();
    if (!sendCode_('عميل', em, 'v', code)) return {ok: false, error: MAILWHY || 'mail'};
    if (!u) { u = {id: ph, st: 'pending'}; us.push(u); }
    u.em = em; u.cv = newCd_('v', code, em);
    var nm = cleanName_(b.name); if (nm) u.name = nm;
    saveCusts_(us);
    return {ok: true, pending: true};
  }
  if (b.action === 'custverify') {
    u = ph ? custBy_(us, 'id', ph) : null;
    if (!u || u.st !== 'pending' || !u.cv) return {ok: false, error: 'code'};
    if (!cdOk_(u, 'v', b.code)) { saveCusts_(us); return {ok: false, error: 'code'}; }
    var ps = String(b.password || '').normalize('NFKC');
    if (Array.from(ps).length < 6 || Array.from(ps).length > 200 || /^(.)\1*$/u.test(ps)) return {ok: false, error: 'weak'};
    delete u.cv; u.pw = makeVerifier_(ps); u.st = 'active'; u.t = now_();
    saveCusts_(us);
    return issueToken_('c', u.id);
  }
  if (b.action === 'custlogin') {
    a = alg_('c' + (ph || 'none'));
    if (algWait_(a)) return {ok: false, error: 'wait', retry: algWait_(a)};
    if (typeof b.password !== 'string' || b.password.length < 1 || b.password.length > 200) return {ok: false, error: 'pw'};
    u = ph ? custBy_(us, 'id', ph) : null;
    if (u && u.st === 'blocked') return {ok: false, error: 'blocked'};
    if (u && u.st === 'suspended') return {ok: false, error: 'suspended'};
    var rec = (u && u.st === 'active' && u.pw) ? u.pw : DUMMY_PW;
    if (!(pwOk_(b.password, rec) && rec !== DUMMY_PW)) { algFail_(a); return {ok: false, error: 'pw'}; }
    algClear_(a);
    var itk = issueToken_('c', u.id);
    if (u.fp) itk.fp = true;
    return itk;
  }
  if (b.action === 'custchpw') {
    u = ph ? custBy_(us, 'id', ph) : null;
    if (!u || u.st !== 'active' || !u.pw) return {ok: false, error: 'pw'};
    a = alg_('c' + (ph || 'none'));
    if (algWait_(a)) return {ok: false, error: 'wait', retry: algWait_(a)};
    if (typeof b.old !== 'string' || !pwOk_(b.old, u.pw)) { algFail_(a); return {ok: false, error: 'pw'}; }
    var ps3 = String(b.password || '').normalize('NFKC');
    if (Array.from(ps3).length < 6 || Array.from(ps3).length > 200 || /^(.)\1*$/u.test(ps3)) return {ok: false, error: 'weak'};
    u.pw = makeVerifier_(ps3);
    delete u.fp;
    algClear_(a);
    saveCusts_(us);
    return {ok: true};
  }
  if (b.action === 'custforgot') { // always the same reply, whether or not the account matches
    if (ph) {
      u = custBy_(us, 'id', ph);
      var emf = normEmail_(b.email);
      if (u && u.st === 'active' && emf && u.em === emf) {
        var c4 = mailCode_();
        if (sendCode_(u.name || 'عميل', emf, 'r', c4)) { u.cr = newCd_('r', c4, emf); saveCusts_(us); }
      }
    }
    return {ok: true};
  }
  if (b.action === 'custreset') {
    u = ph ? custBy_(us, 'id', ph) : null;
    var em2 = u ? normEmail_(b.email) : '';
    if (!u || u.st !== 'active' || !u.cr || !em2 || em2 !== u.em) return {ok: false, error: 'code'};
    if (!cdOk_(u, 'r', b.code)) { saveCusts_(us); return {ok: false, error: 'code'}; }
    var ps2 = String(b.password || '').normalize('NFKC');
    if (Array.from(ps2).length < 6 || Array.from(ps2).length > 200 || /^(.)\1*$/u.test(ps2)) return {ok: false, error: 'weak'};
    delete u.cr; u.pw = makeVerifier_(ps2);
    saveCusts_(us);
    return issueToken_('c', u.id);
  }
  return {ok: false, error: 'action'};
}

function acctPublic_(b) {
  var em = normEmail_(b.email), us = users_(), u, a;
  if (b.action === 'acctredeem') {
    u = em ? userBy_(us, 'email', em) : null;
    if (!u || u.st !== 'invited' || !u.inv || u.inv.exp < now_() || u.inv.tries >= CODE_TRIES) return {ok: false, error: 'code'};
    if (typeof b.code !== 'string' || hash_(b.code.trim().toUpperCase()) !== u.inv.h) { u.inv.tries++; saveUsers_(us); return {ok: false, error: 'code'}; }
    var pe = pwPolicy_(b.password, false, em);
    if (pe) return {ok: false, error: pe};
    var code = mailCode_();
    if (!sendCode_(u.name, em, 'v', code)) return {ok: false, error: MAILWHY || 'mail'};
    u.pw = makeVerifier_(b.password); u.st = 'pending'; delete u.inv; u.cv = newCd_('v', code, em);
    saveUsers_(us);
    return {ok: true, pending: true};
  }
  if (b.action === 'acctverify') {
    u = em ? userBy_(us, 'email', em) : null;
    if (!u || u.st !== 'pending') return {ok: false, error: 'code'};
    var good = cdOk_(u, 'v', b.code);
    if (good) { delete u.cv; u.st = 'active'; }
    saveUsers_(us);
    return good ? {ok: true} : {ok: false, error: 'code'};
  }
  if (b.action === 'acctresend') { // a pending person proves their password to get a fresh verification code
    u = em ? userBy_(us, 'email', em) : null; a = alg_(em || 'none');
    var okp = false;
    if (algWait_(a)) return {ok: false, error: 'wait', retry: algWait_(a)};
    if (typeof b.password !== 'string' || b.password.length > 200) return {ok: false, error: 'pw'};
    var rec = (u && u.st === 'pending' && u.pw && u.cv) ? u.pw : DUMMY_PW;
    okp = pwOk_(b.password, rec) && rec !== DUMMY_PW;
    if (!okp) { algFail_(a); return {ok: false, error: 'pw'}; }
    algClear_(a);
    var c3 = randCode_();
    if (!sendCode_(u.name, em, 'v', c3)) return {ok: false, error: MAILWHY || 'mail'};
    u.cv = newCd_('v', c3, em); saveUsers_(us);
    return {ok: true};
  }
  if (b.action === 'acctdev') {
    u = em ? userBy_(us, 'email', em) : null; a = alg_(em || 'none');
    if (algWait_(a)) return {ok: false, error: 'wait', retry: algWait_(a)};
    var dv2 = String(b.dk || ''), dh2 = /^[A-Za-z0-9_-]{16,64}$/.test(dv2) ? hash_('TD' + dv2).slice(0, 16) : '';
    var rc3 = (u && u.st === 'active' && u.pw && u.role === 'staff') ? u.pw : DUMMY_PW;
    if (typeof b.password !== 'string' || b.password.length < 1 || b.password.length > 200 || !(pwOk_(b.password, rc3) && rc3 !== DUMMY_PW)) { algFail_(a); return {ok: false, error: 'pw'}; }
    if (!dh2 || u.cdk !== dh2 || !cdOk_(u, 'd', b.code)) { saveUsers_(us); return {ok: false, error: 'code'}; }
    algClear_(a);
    delete u.cd; delete u.cdk; u.td = (u.td || []).filter(function (x) { return x !== dh2; }); u.td.push(dh2); while (u.td.length > 5) u.td.shift();
    saveUsers_(us);
    return issueToken_('o', u.id);
  }
  if (b.action === 'acctlogin') {
    u = em ? userBy_(us, 'email', em) : null; a = alg_(em || 'none');
    if (algWait_(a)) return {ok: false, error: 'wait', retry: algWait_(a)};
    if (typeof b.password !== 'string' || b.password.length < 1 || b.password.length > 200) return {ok: false, error: 'pw'};
    var rec2 = (u && u.st === 'active' && u.pw) ? u.pw : DUMMY_PW;
    if (!(pwOk_(b.password, rec2) && rec2 !== DUMMY_PW)) { algFail_(a); return {ok: false, error: 'pw'}; }
    algClear_(a);
    // v13: staff sign in with email + 6-digit password only (no new-device email code)
    return issueToken_(u.role === 'staff' ? 'o' : 'c', u.id);
  }
  if (b.action === 'recover') { // always the same reply, whether or not the address exists
    var o = getJson_('OWN', {}), target = null, isOwner = false;
    if (em) {
      u = userBy_(us, 'email', em);
      if (u && u.st === 'active' && u.role !== 'staff') target = u;
      else if (o.email === em && o.em) { target = o; isOwner = true; }
    }
    if (target) {
      var c4 = mailCode_();
      if (sendCode_(isOwner ? 'المدير' : target.name, em, 'r', c4)) {
        target.cr = newCd_('r', c4, em);
        if (isOwner) setJson_('OWN', o); else saveUsers_(us);
      }
    }
    return {ok: true};
  }
  if (b.action === 'recoverdone') {
    var o2 = getJson_('OWN', {}), t2 = null, isO2 = false;
    u = em ? userBy_(us, 'email', em) : null;
    if (u && u.st === 'active' && u.role !== 'staff') t2 = u; else if (em && o2.email === em && o2.em) { t2 = o2; isO2 = true; }
    if (!t2) return {ok: false, error: 'code'};
    var gd = cdOk_(t2, 'r', b.code);
    if (!gd) { if (isO2) setJson_('OWN', o2); else saveUsers_(us); return {ok: false, error: 'code'}; }
    var pe2 = pwPolicy_(b.password, isO2, em);
    if (pe2) return {ok: false, error: pe2};
    delete t2.cr;
    if (isO2) { setJson_('PW', makeVerifier_(b.password)); props_().deleteProperty('LG'); setJson_('OWN', o2); revokeOwnerTokens_(); props_().deleteProperty('PAIR'); }
    else { t2.pw = makeVerifier_(b.password); delete t2.td; delete t2.cd; delete t2.cdk; saveUsers_(us); revokeUser_(t2.id); var a2 = alg_(em); algClear_(a2); }
    return {ok: true};
  }
  return {ok: false, error: 'action'};
}


/** Own-account actions: change password, change email (verified at the new address). info = {scope, uid, h}. */
function acctSelf_(b, info) {
  var isOwner = info.scope === 'full', us = users_(), o = getJson_('OWN', {}), u = null, rec, email;
  if (!isOwner) { u = userBy_(us, 'id', info.uid); if (!u || u.st !== 'active') return {ok: false, error: 'auth'}; rec = u.pw; email = u.email; }
  else { rec = getJson_('PW', null); email = o.email || ''; }
  if (b.action === 'chemaildone') {
    var holder = isOwner ? o : u;
    var good = cdOk_(holder, 'e', b.code);
    if (!good) { if (isOwner) setJson_('OWN', o); else saveUsers_(us); return {ok: false, error: 'code'}; }
    var na = holder.ce.a;
    if ((userBy_(us, 'email', na) && userBy_(us, 'email', na) !== u) || (o.email === na && !isOwner)) return {ok: false, error: 'dup'};
    holder.email = na; holder.em = true; delete holder.ce;
    if (isOwner) setJson_('OWN', o); else saveUsers_(us);
    return {ok: true};
  }
  // password-gated: chpw, chemail
  var lgKey = 'LG', lg, a = null, wait = 0;
  if (isOwner) { lg = getJson_('LG', {f: 0, t: 0, u: 0}); wait = lg.u > now_() ? Math.ceil((lg.u - now_()) / 1000) : 0; }
  else { a = alg_(u.email); wait = algWait_(a); }
  if (wait) return {ok: false, error: 'wait', retry: wait};
  var old = b.old !== undefined ? b.old : b.password;
  if (!rec || typeof old !== 'string' || old.length < 1 || old.length > 200 || !pwOk_(old, rec)) {
    if (isOwner) { lg.f = (lg.f || 0) + 1; lg.t = now_(); lg.u = now_() + Math.min(300000, 5000 * Math.pow(2, lg.f - 1)); setJson_('LG', lg); } else algFail_(a);
    return {ok: false, error: 'pw'};
  }
  if (isOwner) props_().deleteProperty('LG'); else algClear_(a);
  if (b.action === 'chpw') {
    var pe = pwPolicy_(b.password, isOwner, email);
    if (pe) return {ok: false, error: pe};
    var v = makeVerifier_(b.password);
    if (isOwner) { setJson_('PW', v); revokeOwnerTokens_(info.h); }
    else { u.pw = v; saveUsers_(us); setJson_('TOKENS', getJson_('TOKENS', []).filter(function (x) { return x.u !== u.id || x.h === info.h; })); }
    return {ok: true};
  }
  if (b.action === 'chemail') {
    var ne = normEmail_(b.email);
    if (!ne) return {ok: false, error: 'bad'};
    if ((userBy_(us, 'email', ne) && userBy_(us, 'email', ne) !== u) || (o.email === ne && !isOwner)) return {ok: false, error: 'dup'};
    var code = mailCode_();
    if (!sendCode_(isOwner ? 'المدير' : u.name, ne, 'v', code)) return {ok: false, error: MAILWHY || 'mail'};
    var h2 = isOwner ? o : u; h2.ce = newCd_('e', code, ne);
    if (isOwner) setJson_('OWN', o); else saveUsers_(us);
    return {ok: true};
  }
  return {ok: false, error: 'action'};
}
