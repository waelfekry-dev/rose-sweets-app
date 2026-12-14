/**
 * Action `cntdevices`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_cntdevices(b, sc, info) {
if (sc !== 'full') return json_({ ok: false, error: 'scope' }); return json_(cntStats_());
}
