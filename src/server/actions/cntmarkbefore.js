/**
 * Action `cntmarkbefore`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_cntmarkbefore(b, sc, info) {
if (sc !== 'full') return json_({ ok: false, error: 'scope' }); return json_(cntMarkBefore_(b));
}
