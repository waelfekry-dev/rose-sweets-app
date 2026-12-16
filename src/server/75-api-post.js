/**
 * POST router: one dispatch line per action (handlers live in src/server/actions/).
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */


var APP_GUEST_UNTIL_ = '2027-01-02T23:59:59+02:00';
function appGuestOn_() { return now_() < Date.parse(APP_GUEST_UNTIL_); }

function doPost(e) {
  bkMaybe_();
  var lock = LockService.getScriptLock();
  if (!e || !e.postData || e.postData.length > MAX_BODY) return json_({ok: false, error: 'size'});
  var b;
  try { b = JSON.parse(e.postData.contents); } catch (err) { return json_({ok: false, error: 'json'}); }
  if (!b || typeof b.action !== 'string') return json_({ok: false, error: 'action'});
  lock.waitLock(10000);
  try {
    if (b.action === 'trk') return act_trk(b, sc, info);
    if (b.action === 'pair') return act_pair(b, sc, info);

    if (b.action === 'login') return act_login(b, sc, info);
    if (b.action === 'login2') return act_login2(b, sc, info);
    if (b.action === 'shopsetup') return act_shopsetup(b, sc, info);
    if (b.action === 'shopsetup2') return act_shopsetup2(b, sc, info);
    if (b.action === 'mgrlogin') return act_mgrlogin(b, sc, info);
    
    
    if (b.action === 'stafflogin') return act_stafflogin(b, sc, info);
    if (b.action === 'order') return act_order(b, sc, info);
    if (b.action === 'myorder' || b.action === 'ordermod') { var cr = custOrder_(b); if (cr && cr.ok && cr.notify) { try { pushNotify_(false, cr.notify); } catch (e4) {} delete cr.notify; } return json_(cr); }
    if (/^(acctredeem|acctverify|acctresend|acctlogin|acctdev|recover|recoverdone)$/.test(b.action)) return json_(acctPublic_(b));
    if (b.action === 'pubset') return act_pubset(b, sc, info);
    if (/^(custnew|custcheck|custstart|custverify|custlogin|custforgot|custreset|custme|custchpw)$/.test(b.action)) return json_(custPublic_(b));
    if (b.action === 'audget') {
      var ac = CacheService.getScriptCache(), ack = Number(ac.get('AGK') || 0);
      if (ack >= 60) return json_({ok: false, error: 'busy'});
      ac.put('AGK', String(ack + 1), 600);
      var au1 = getJson_('AUD', {});
      if (!au1 || !au1.fid) return json_({ok: false, error: 'none'});
      try {
        var ar = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(au1.fid) + '?alt=media', {headers: {Authorization: 'Bearer ' + ScriptApp.getOAuthToken()}, muteHttpExceptions: true});
        if (ar.getResponseCode() !== 200) return json_({ok: false, error: 'read'});
        return json_({ok: true, m: au1.m, v: au1.v, d: Utilities.base64Encode(ar.getContent())});
      } catch (ea) { return json_({ok: false, error: 'read'}); }
    }
    if (b.action === 'cinfo') return act_cinfo(b, sc, info);
    if (b.action === 'ordrate') return act_ordrate(b, sc, info);
    if (b.action === 'codecheck') return act_codecheck(b, sc, info);
    if (b.action === 'ping') return act_ping(b, sc, info);
    if (b.action === 'cntping') return act_cntping(b, sc, info);
    if (b.action === 'rate') return act_rate(b, sc, info);
    if (b.action === 'rview') return act_rview(b, sc, info);
    if (b.action === 'trkget') return act_trkget(b, sc, info);
    // v119: courier app (Rose Delivery). The courier signs in with his own code and sees only the orders the staff assigned to him.
    if (b.action === 'rdlogin') return act_rdlogin(b, sc, info);
    if (b.action === 'rdlookup') return act_rdlookup(b, sc, info);
        if (b.action === 'rdall') return act_rdall(b, sc, info);
    if (b.action === 'rdtake') return act_rdtake(b, sc, info);
if (b.action === 'rdping' || b.action === 'rdend') {
      // v121: the native foreground service pings with only the order id and its per-order ck
      // (it holds no courier token), so a valid ck is the capability for that one order.
      var rdinfo = tokenInfo_(b.token);
      if (rdinfo && rdinfo.scope !== 'courier') return json_({ok: false, error: 'auth'});
      var rid = String(b.id || ''), rkk = String(b.ck || '');
      if (!/^[A-Za-z0-9_-]{6,40}$/.test(rid) || !/^[A-Za-z0-9_-]{20,40}$/.test(rkk)) return json_({ok: false, error: 'bad'});
      var ro = sweepDone_(), rf = null;
      ro.forEach(function (x) { if (x.id === rid) rf = x; });
      if (!rf || !rf.sh || typeof rf.ou !== 'number' || hash_('RDK' + rf.sh + ':' + rf.ou).slice(0, 24) !== rkk) return json_({ok: false, error: 'auth'});
      if (rdinfo && rdinfo.uid && String(rf.cid || '') !== String(rdinfo.uid)) return json_({ok: false, error: 'auth'});
      if (typeof rf.cx === 'number' || rf.done === true) { trkClear_(rid); return json_({ok: false, error: 'closed'}); }
      var rtc = CacheService.getScriptCache(), rtk = trkKey_(rid);
      if (b.action === 'rdend') {
        if (typeof rf.cd !== 'number') { rf.cd = now_(); writeOrders_(ro); }
        rtc.remove(rtk); return json_({ok: true});
      }
      var rla = Number(b.la), rln = Number(b.ln);
      if (!isFinite(rla) || !isFinite(rln) || Math.abs(rla) > 90 || Math.abs(rln) > 180 || (rla === 0 && rln === 0)) return json_({ok: false, error: 'bad'});
      var rcur = null; try { rcur = JSON.parse(rtc.get(rtk) || 'null'); } catch (er) {}
      if (!rcur) rcur = {sh: rf.sh, dst: (rf.loc && typeof rf.loc.lat === 'number') ? {la: rf.loc.lat, ln: rf.loc.lng} : null};
      rcur.la = Math.round(rla * 1e5) / 1e5; rcur.ln = Math.round(rln * 1e5) / 1e5; rcur.ac = Math.min(9999, Math.max(0, Math.round(Number(b.ac) || 0))); rcur.t = now_(); rcur.rd = 1;
      rtc.put(rtk, JSON.stringify(rcur), 21600);
      return json_({ok: true});
    }

    if (b.action === 'devlogin') return act_devlogin(b, sc, info);
    if (b.action === 'logoget') return act_logoget(b, sc, info);
    var info = tokenInfo_(b.token), sc = info ? info.scope : '';
    if (b.action === 'fbadd') return act_fbadd(b, sc, info);
    if (!sc) return json_({ok: false, error: 'auth'});
    // a person's own profile and avatar: the handler itself checks the phone against the token (ownPhoneOk_)
    if (b.action === 'custprof') return act_custprof(b, sc, info);
    if (b.action === 'custget') return act_custget(b, sc, info);
    if (b.action === 'avaset') return act_avaset(b, sc, info);
    if (b.action === 'avaget') return act_avaget(b, sc, info);
    if (sc === 'customer' && !/^(auth|logout|chpw|chemail|chemaildone)$/.test(b.action)) return json_({ok: false, error: 'scope'});
    // actions a read-only orders token may use
    if (b.action === 'auth') return act_auth(b, sc, info);
    if (b.action === 'custlist') return act_custlist(b, sc, info);
    if (/^(custdel|custblock|custunblock|custsuspend|custresume|custupd|custpw|custsetpw)$/.test(b.action)) {
      if (sc !== 'full') return json_({ok: false, error: 'scope'});
      return json_(custAdmin_(b));
    }
    if (b.action === 'cntstats') return act_cntstats(b, sc, info);
    if (b.action === 'cntex') return act_cntex(b, sc, info);
    if (b.action === 'cntmarkbefore') return act_cntmarkbefore(b, sc, info);
    if (b.action === 'cntdevices') return act_cntdevices(b, sc, info);
    if (b.action === 'cntreq') return act_cntreq(b, sc, info);
    if (b.action === 'stats') return act_stats(b, sc, info);
    if (b.action === 'statsreset') return act_statsreset(b, sc, info);
    if (b.action === 'logout') return act_logout(b, sc, info);
    if (b.action === 'pushreg') return act_pushreg(b, sc, info);
    if (b.action === 'pushunreg') return act_pushunreg(b, sc, info);
    if (b.action === 'pushtest') return act_pushtest(b, sc, info);
    if (b.action === 'ordbak') return act_ordbak(b, sc, info);
    if (b.action === 'orders') return act_orders(b, sc, info);
    // own-account actions: the full owner token or a person's own token; the shared legacy login never qualifies
    if (b.action === 'chpw' || b.action === 'chemail' || b.action === 'chemaildone') {
      if (sc !== 'full' && !info.uid) return json_({ok: false, error: 'scope'});
      return json_(acctSelf_(b, info));
    }
    if (b.action === 'trkview') return act_trkview(b, sc, info);
    if (/^(trkstart|trkpos|trkstop)$/.test(b.action)) {
      if (sc !== 'full' && sc !== 'orders' && sc !== 'courier') return json_({ok: false, error: 'scope'});
      var tid = String(b.id || '');
      if (sc === 'courier') {
        var rci = tokenInfo_(b.token), town = null;
        readOrders_().forEach(function (x) { if (x.id === tid) town = x; });
        if (!rci || !town || String(town.cid || '') !== String(rci.uid || '')) return json_({ok: false, error: 'scope'});
        if (typeof town.cx === 'number' || town.done === true) return json_({ok: false, error: 'nostart'});
      }
      if (!/^[A-Za-z0-9_-]{12,40}$/.test(tid)) return json_({ok: false, error: 'bad'});
      var tcc = CacheService.getScriptCache(), tkk = trkKey_(tid);
      if (b.action === 'trkstop') { tcc.remove(tkk); return json_({ok: true}); }
      if (b.action === 'trkstart') {
        var tof = null; readOrders_().forEach(function (x) { if (x.id === tid) tof = x; });
        if (!tof || !tof.sh) return json_({ok: false, error: 'missing'});
        if (typeof tof.cx === 'number' || tof.done === true || typeof tof.ou !== 'number') return json_({ok: false, error: 'closed'});
        var tdst = (tof.loc && typeof tof.loc.lat === 'number' && typeof tof.loc.lng === 'number') ? {la: tof.loc.lat, ln: tof.loc.lng} : null;
        tcc.put(tkk, JSON.stringify({sh: tof.sh, la: null, ln: null, t: 0, dst: tdst}), 21600);
        return json_({ok: true});
      }
      var tcur = null; try { tcur = JSON.parse(tcc.get(tkk) || 'null'); } catch (etp) {}
      if (!tcur) return json_({ok: false, error: 'nostart'});
      var tla = Number(b.la), tln = Number(b.ln);
      if (!isFinite(tla) || !isFinite(tln) || Math.abs(tla) > 90 || Math.abs(tln) > 180) return json_({ok: false, error: 'bad'});
      tcur.la = Math.round(tla * 1e5) / 1e5; tcur.ln = Math.round(tln * 1e5) / 1e5; tcur.ac = Math.min(9999, Math.max(0, Math.round(Number(b.ac) || 0))); tcur.t = now_();
      tcc.put(tkk, JSON.stringify(tcur), 21600);
      return json_({ok: true});
    }
    // v119: couriers (المناديب). The manager registers each courier once; staff pick from this list when an order goes out.
    if (b.action === 'couriers') return act_couriers(b, sc, info);
    if (b.action === 'courierlist') return act_courierlist(b, sc, info);
    if (b.action === 'courieradd') return act_courieradd(b, sc, info);
    if (b.action === 'courierset') return act_courierset(b, sc, info);
    // order status flow: prep -> ready -> out. The owner may also undo; staff (orders token) may only move forward (on !== false).
    if (b.action === 'orderprep' || b.action === 'orderready' || b.action === 'orderout') {
      if (sc !== 'full' && !(sc === 'orders' && b.on !== false)) return json_({ok: false, error: 'scope'});
      var fid = String(b.id || ''), fo = sweepDone_(), ff = false, fb = false, fon = b.on !== false, fa = b.action, fchg = false, fbadc = false;
      fo.forEach(function (x) {
        if (x.id !== fid) return; ff = true;
        if (typeof x.cx === 'number' || x.done === true) { fb = true; return; }
        if (fa === 'orderprep') {
          if (fon) { if (typeof x.pr !== 'number') { x.pr = now_(); fchg = true; } } else { delete x.pr; delete x.rd; }
        } else if (fa === 'orderready') {
          if (fon) { if (typeof x.pr !== 'number') x.pr = now_(); if (typeof x.rd !== 'number') { x.rd = now_(); fchg = true; } } else delete x.rd;
        } else if (!fon) { delete x.ou; delete x.dn; delete x.dph; delete x.cid; }
        else {
          var dcr = b.cid ? courierById_(b.cid) : null;
          if (!dcr || dcr.on === false) { fbadc = true; return; }
          if (typeof x.pr !== 'number') x.pr = now_(); if (typeof x.rd !== 'number') x.rd = now_(); if (typeof x.ou !== 'number') fchg = true;
          x.ou = now_(); x.dn = dcr.name; x.dph = dcr.phone || ''; x.cid = dcr.id;
        }
      });
      if (!ff) return json_({ok: false, error: 'missing'});
      if (fb) return json_({ok: false, error: 'closed'});
      if (fbadc) return json_({ok: false, error: 'nocourier'});
      writeOrders_(fo);
      if (fa === 'orderout' && !fon) trkClear_(fid);
      try { if (fon && fchg) fo.forEach(function (x) { if (x.id === fid && x.ft) custPush_(x.ft, fa === 'orderprep' ? 'طلبك بيتجهز دلوقتي' : (fa === 'orderready' ? 'طلبك اتجهّز' : 'طلبك خرج للتوصيل')); }); } catch (ecf) {}
      return json_({ok: true});
    }
    // staff (orders token): forward status steps (prep/ready/out) above, and mark an open order as delivered (done) here. No undo, no delete, nothing else.
    if (sc === 'orders' && b.action === 'orderdone') {
      if (b.done === false) return json_({ok: false, error: 'scope'});
      var sid = String(b.id || ''), so = sweepDone_(), sf = false, sbad = false;
      so.forEach(function (x) { if (x.id !== sid) return; sf = true; if (typeof x.cx === 'number') { sbad = true; return; } if (x.done !== true) { x.done = true; x.dt = now_(); x.db = 's'; loyEarn_(x); } });
      if (!sf) return json_({ok: false, error: 'missing'});
      if (sbad) return json_({ok: false, error: 'closed'});
      writeOrders_(so);
      trkClear_(sid);
      try { so.forEach(function (x) { if (x.id === sid && x.ft && x.db === 's') custPush_(x.ft, 'طلبك اتسلّم'); }); } catch (ec3) {}
      return json_({ok: true});
    }
    // everything below needs a full owner token
    if (sc !== 'full') return json_({ok: false, error: 'scope'});
    if (b.action === 'proof') {
      var ppid = String(b.id || ''), ppo = sweepDone_(), ppf = null;
      ppo.forEach(function (x) { if (x.id === ppid && x.pay && x.pay.proof && x.pay.proof.fid) ppf = x.pay.proof; });
      if (!ppf) return json_({ok: false, error: 'missing'});
      var pfid = ppf.fid;
      try {
        var pr = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(pfid) + '?alt=media', {headers: {Authorization: 'Bearer ' + ScriptApp.getOAuthToken()}, muteHttpExceptions: true});
        if (pr.getResponseCode() !== 200) return json_({ok: false, error: 'gone'});
        return json_({ok: true, mime: ppf.mime || 'application/octet-stream', name: ppf.name || 'receipt', data: Utilities.base64Encode(pr.getContent())});
      } catch (e5) { return json_({ok: false, error: 'gone'}); }
    }
    if (/^(acctlist|acctadd|acctdel|acctreinvite|acctedit|acctsetpw|acctactivate|legacyoff)$/.test(b.action)) return json_(acctAdmin_(b));
    if (b.action === 'orderdone' || b.action === 'orderdel') {
      var oid = String(b.id || ''), od = sweepDone_(), found = false; // sweep first: an order already past its 7 days is gone, so a late undo answers 'missing' instead of pretending to succeed
      od = od.filter(function (x) {
        if (x.id !== oid) return true;
        found = true;
        if (b.action === 'orderdone') { x.done = b.done !== false; if (x.done) { if (typeof x.dt !== 'number') x.dt = now_(); x.db = 'o'; loyEarn_(x); } else { delete x.dt; delete x.db; } return true; }
        if (x.pu && !x.pf && x.done !== true) { loyAdd_(x.phone, x.pu); x.pf = 1; }
        proofTrash_(x);
        return false;
      });
      if (!found) return json_({ok: false, error: 'missing'});
      writeOrders_(od);
      trkClear_(oid);
      try { if (b.action === 'orderdone' && b.done !== false) od.forEach(function (x) { if (x.id === oid && x.ft) custPush_(x.ft, 'طلبك اتسلّم'); }); } catch (ec2) {}
      return json_({ok: true});
    }
    if (b.action === 'setpay') return act_setpay(b, sc, info);
    if (b.action === 'tgset') return act_tgset(b, sc, info);
    if (b.action === 'tgchat') return act_tgchat(b, sc, info);
    if (b.action === 'tgtest') return act_tgtest(b, sc, info);
    if (b.action === 'setshop') return act_setshop(b, sc, info);
    if (b.action === 'annset') return act_annset(b, sc, info);
    if (b.action === 'annsset') return act_annsset(b, sc, info);
    


    if (b.action === 'fblist') return act_fblist(b, sc, info);
    if (b.action === 'fbset') return act_fbset(b, sc, info);
if (b.action === 'socialset') return act_socialset(b, sc, info);
    if (b.action === 'orderfee') return act_orderfee(b, sc, info);
    if (b.action === 'audset') {
      var ad = String(b.data || '');
      if (!ad || ad.length > 2900000) return json_({ok: false, error: 'size'});
      var abytes; try { abytes = Utilities.base64Decode(ad); } catch (e5) { return json_({ok: false, error: 'data'}); }
      if (!abytes || abytes.length < 1000 || abytes.length > 2200000) return json_({ok: false, error: 'size'});
      var ab = function (i) { return abytes[i] & 255; }, am = '';
      if ((ab(0) === 73 && ab(1) === 68 && ab(2) === 51) || (ab(0) === 255 && (ab(1) & 224) === 224)) am = 'audio/mpeg';
      else if (ab(4) === 102 && ab(5) === 116 && ab(6) === 121 && ab(7) === 112) am = 'audio/mp4';
      else if (ab(0) === 79 && ab(1) === 103 && ab(2) === 103 && ab(3) === 83) am = 'audio/ogg';
      else if (ab(0) === 82 && ab(1) === 73 && ab(2) === 70 && ab(3) === 70) am = 'audio/wav';
      if (!am) return json_({ok: false, error: 'type'});
      try {
        var afid = props_().getProperty('PROOF_FOLDER'), afok = false;
        if (afid) { try { Drive.Files.get(afid); afok = true; } catch (e6) {} }
        if (!afok) { var afo = Drive.Files.create({name: 'sweets-proofs', mimeType: 'application/vnd.google-apps.folder'}, null); afid = afo.id; props_().setProperty('PROOF_FOLDER', afid); }
        var anm = 'app-audio-' + now_() + (am === 'audio/mpeg' ? '.mp3' : am === 'audio/mp4' ? '.m4a' : am === 'audio/ogg' ? '.ogg' : '.wav');
        var afile = Drive.Files.create({name: anm, mimeType: am, parents: [afid]}, Utilities.newBlob(abytes, am, anm));
        var aold = getJson_('AUD', {});
        setJson_('AUD', {fid: afile.id, m: am, v: now_()});
        if (aold && aold.fid) { try { Drive.Files.update({trashed: true}, aold.fid); } catch (e7) {} }
        return json_({ok: true, m: am});
      } catch (e8) { return json_({ok: false, error: 'save'}); }
    }
    if (b.action === 'audurl') return act_audurl(b, sc, info);
    if (b.action === 'cxget') return act_cxget(b, sc, info);
    if (b.action === 'loyset') return act_loyset(b, sc, info);
    if (b.action === 'loyfind') return act_loyfind(b, sc, info);
    if (b.action === 'loyreset') return act_loyreset(b, sc, info);
    if (b.action === 'subadd') return act_subadd(b, sc, info);
    if (b.action === 'subdel') return act_subdel(b, sc, info);
    if (b.action === 'audclear') return act_audclear(b, sc, info);
    if (b.action === 'adlist') return act_adlist(b, sc, info);
    if (b.action === 'adset') return act_adset(b, sc, info);
    if (b.action === 'imgb64') return act_imgb64(b, sc, info);
    if (b.action === 'offerlist') return act_offerlist(b, sc, info);
    if (b.action === 'offerset') return act_offerset(b, sc, info);
    if (b.action === 'offerpush') return act_offerpush(b, sc, info);
    if (b.action === 'promolist') return act_promolist(b, sc, info);
    if (b.action === 'promoset') return act_promoset(b, sc, info);
    if (b.action === 'codelist') return act_codelist(b, sc, info);
    if (b.action === 'codeset') return act_codeset(b, sc, info);
    if (b.action === 'orderpay') return act_orderpay(b, sc, info);
    if (b.action === 'draftsave') return act_draftsave(b, sc, info);
    if (b.action === 'draftinfo') return act_draftinfo(b, sc, info);
    if (b.action === 'draftdrop') return act_draftdrop(b, sc, info);
    if (b.action === 'publish') return act_publish(b, sc, info);
    if (b.action === 'publishundo') return act_publishundo(b, sc, info);
    if (b.action === 'pvlink') return act_pvlink(b, sc, info);
    if (b.action === 'courierdel') return act_courierdel(b, sc, info);
    if (b.action === 'save') return act_save(b, sc, info);
    if (b.action === 'upload') return act_upload(b, sc, info);
    if (b.action === 'devset') return act_devset(b, sc, info);
    if (b.action === 'logoset') return act_logoset(b, sc, info);
    return json_({ok: false, error: 'action'});
  } finally { lock.releaseLock(); }
}
