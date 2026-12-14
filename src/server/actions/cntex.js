/**
 * Action `cntex`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_cntex(b, sc, info) {
if (sc !== 'full') return json_({ ok: false, error: 'scope' }); return json_(cntEx_(b));
}
