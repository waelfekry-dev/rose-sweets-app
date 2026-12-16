/**
 * Action `custprof`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_custprof(b, sc, info) {
  if (!ownPhoneOk_(b, sc, info)) return json_({ok: false, error: 'scope'});
  var pph = normPhone_(b.ph) || '';
  if (!pph) return json_({ok: false, error: 'phone'});
  var us3 = custs_(), u3 = custBy_(us3, 'id', pph);
  if (!u3) return json_({ok: false, error: 'nf'});
  var nm3 = String(b.name == null ? '' : b.name).trim().slice(0, 60);
  var ad3 = String(b.addr == null ? '' : b.addr).trim().slice(0, 200);
  if (nm3) u3.name = nm3;
  u3.addr = ad3;
  saveCusts_(us3);
  return json_({ok: true, name: String(u3.name || ''), addr: String(u3.addr || '')});
}
