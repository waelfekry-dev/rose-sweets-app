/**
 * Action `avaget`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_avaget(b, sc, info) {
  if (!ownPhoneOk_(b, sc, info)) return json_({ok: false, error: 'scope'});
  var avph2 = normPhone_(b.ph) || '';
  var avm2 = getJson_('AVAS', {}); if (!avm2 || typeof avm2 !== 'object') avm2 = {};
  return json_({ok: true, img: String(avm2[avph2] || '')});
}
