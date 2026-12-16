/**
 * Action `avaset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_avaset(b, sc, info) {
  if (!ownPhoneOk_(b, sc, info)) return json_({ok: false, error: 'scope'});
  var avph = normPhone_(b.ph) || '';
  var avimg = String(b.img || '');
  if (!avph || avimg.indexOf('data:image/') !== 0 || avimg.length > 200000) return json_({ok: false, error: 'img'});
  var avm = getJson_('AVAS', {}); if (!avm || typeof avm !== 'object') avm = {};
  avm[avph] = avimg;
  setJson_('AVAS', avm);
  return json_({ok: true});
}
