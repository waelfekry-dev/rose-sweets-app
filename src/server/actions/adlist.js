/**
 * Action `adlist`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_adlist(b, sc, info) {
return json_({ok: true, list: adsAll_()});
}
