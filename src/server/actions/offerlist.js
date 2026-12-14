/**
 * Action `offerlist`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_offerlist(b, sc, info) {
return json_({ok: true, list: getJson_('OFFERS', [])});
}
