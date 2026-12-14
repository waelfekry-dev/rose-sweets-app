/**
 * Action `promolist`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_promolist(b, sc, info) {
return json_({ok: true, list: getJson_('PROMOS', []), codes: getJson_('CODES', [])});
}
