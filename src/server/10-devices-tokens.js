/**
 * Pairing codes, devices, tokens, loyalty and subscriptions.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */


/** Run from the editor (owner signed in to Google). Returns a one-time code valid 10 minutes. */
function createPairingCode() {
  var code = '';
  var u = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
  for (var i = 0; i < 8; i++) code += ALPHABET.charAt(parseInt(u.substr(i * 2, 2), 16) % ALPHABET.length);
  setJson_('PAIR', {h: hash_(code), exp: now_() + CODE_MINUTES * 60000, tries: 0});
  Logger.log('Pairing code (10 minutes, single use): ' + code);
  return code;
}

function lkh_(k) { return hash_('LK' + String(k)).slice(0, 8); }

function loyCfg_() {
  var c = getJson_('LOY', {});
  return {on: c.on === true, ppo: Math.max(0, Math.min(1000, Math.floor(Number(c.ppo)) || 0)), rx: Math.max(0, Math.min(100000, Math.floor(Number(c.rx)) || 0)), ry: Math.max(0, Math.min(100000, Math.floor(Number(c.ry)) || 0))};
}

function loyKey_(phone) { return hash_('LP' + phone).slice(0, 8); }

function loyGet_(phone) { var m = getJson_('LPT', {}), e = m[loyKey_(phone)]; return e && typeof e === 'object' ? e : {p: 0, h: ''}; }

function loyPut_(phone, e) {
  var m = getJson_('LPT', {}), k = loyKey_(phone);
  if (!(k in m)) { var ks = Object.keys(m); while (ks.length >= 120) { delete m[ks.shift()]; } }
  m[k] = e; setJson_('LPT', m);
}

function loyAdd_(phone, n) { var e = loyGet_(phone); e.p = Math.max(0, (Number(e.p) || 0) + n); loyPut_(phone, e); }

function loyEarn_(x) {
  try {
    var c = loyCfg_();
    if (!c.on || !c.ppo || x.pe || typeof x.cx === 'number' || !x.phone) return;
    var e = loyGet_(x.phone); e.p = (Number(e.p) || 0) + c.ppo; if (!e.h && x.lk) e.h = x.lk;
    loyPut_(x.phone, e); x.pe = 1;
  } catch (e0) {}
}

function subDevOk_(phone, lk) {
  var l = getJson_('SUBS', []), n = now_(), s = null, i;
  for (i = 0; i < l.length; i++) if (l[i].p === phone && l[i].exp > n) s = l[i];
  if (!s) return false;
  if (!lk) return false;
  if (!s.h) { s.h = lk; setJson_('SUBS', l); return true; }
  return s.h === lk;
}

function subActive_(phone) {
  var l = getJson_('SUBS', []), n = now_();
  for (var i = 0; i < l.length; i++) if (l[i].p === phone && l[i].exp > n) return l[i];
  return null;
}

var DT_DAYS = 180, DT_MAX = 5;

function dtOk_(t) {
  if (typeof t !== 'string' || t.length < 40 || t.length > 100) return false;
  var h = hash_(t), n = now_(), l = getJson_('DTR', []);
  for (var i = 0; i < l.length; i++) if (l[i].h === h && l[i].exp > n) return true;
  return false;
}

function dtNew_() {
  var t = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''), n = now_();
  var l = getJson_('DTR', []).filter(function (x) { return x.exp > n; });
  l.push({h: hash_(t), exp: n + DT_DAYS * 86400000});
  while (l.length > DT_MAX) l.shift();
  setJson_('DTR', l);
  return t;
}

function audStore_(abytes) {
  if (!abytes || abytes.length < 1000 || abytes.length > 2200000) return {ok: false, error: 'size'};
  var ab = function (i) { return abytes[i] & 255; }, am = '';
  if ((ab(0) === 73 && ab(1) === 68 && ab(2) === 51) || (ab(0) === 255 && (ab(1) & 224) === 224)) am = 'audio/mpeg';
  else if (ab(4) === 102 && ab(5) === 116 && ab(6) === 121 && ab(7) === 112) am = 'audio/mp4';
  else if (ab(0) === 79 && ab(1) === 103 && ab(2) === 103 && ab(3) === 83) am = 'audio/ogg';
  else if (ab(0) === 82 && ab(1) === 73 && ab(2) === 70 && ab(3) === 70) am = 'audio/wav';
  if (!am) return {ok: false, error: 'type'};
  try {
    var afid = props_().getProperty('PROOF_FOLDER'), afok = false;
    if (afid) { try { Drive.Files.get(afid); afok = true; } catch (e6) {} }
    if (!afok) { var afo = Drive.Files.create({name: 'sweets-proofs', mimeType: 'application/vnd.google-apps.folder'}, null); afid = afo.id; props_().setProperty('PROOF_FOLDER', afid); }
    var anm = 'app-audio-' + now_() + (am === 'audio/mpeg' ? '.mp3' : am === 'audio/mp4' ? '.m4a' : am === 'audio/ogg' ? '.ogg' : '.wav');
    var afile = Drive.Files.create({name: anm, mimeType: am, parents: [afid]}, Utilities.newBlob(abytes, am, anm));
    var aold = getJson_('AUD', {});
    setJson_('AUD', {fid: afile.id, m: am, v: now_()});
    if (aold && aold.fid) { try { Drive.Files.update({trashed: true}, aold.fid); } catch (e7) {} }
    return {ok: true, m: am};
  } catch (e8) { return {ok: false, error: 'save'}; }
}

function revokeAll() { props_().deleteProperty('DTR'); props_().deleteProperty('TOKENS'); props_().deleteProperty('PAIR'); }
