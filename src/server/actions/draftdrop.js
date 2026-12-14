/**
 * Action `draftdrop`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_draftdrop(b, sc, info) {
dropDraft_(); return json_({ok: true});
}
