/**
 * Action `cntreq`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_cntreq(b, sc, info) {
if (sc !== 'full') return json_({ ok: false, error: 'scope' }); var ek = []; try { ek = Object.keys(e || {}); } catch (e9) {} return json_({ ok: true, keys: ek, pd: (e && e.postData) ? Object.keys(e.postData) : [], len: (e && e.contentLength) || 0 });
}
