/**
 * Action `custget`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_custget(b, sc, info) {
  if (!ownPhoneOk_(b, sc, info)) return json_({ok: false, error: 'scope'});
  var pph2 = normPhone_(b.ph) || '';
  var us4 = custs_(), u4 = pph2 ? custBy_(us4, 'id', pph2) : null;
  return json_({ok: true, name: u4 ? String(u4.name || '') : '', addr: u4 ? String(u4.addr || '') : '', ph: pph2});
}
