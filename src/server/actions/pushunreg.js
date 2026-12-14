/**
 * Action `pushunreg`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_pushunreg(b, sc, info) {
pushUnreg_(info.h); return json_({ok: true});
}
