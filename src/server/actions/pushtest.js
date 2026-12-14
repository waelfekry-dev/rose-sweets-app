/**
 * Action `pushtest`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_pushtest(b, sc, info) {
if (sc !== 'full') return json_({ok: false, error: 'scope'}); var pt = pushNotify_(true); return json_({ok: true, sent: pt.sent, fail: pt.fail, cred: pt.cred});
}
