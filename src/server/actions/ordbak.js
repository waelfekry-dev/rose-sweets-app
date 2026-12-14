/**
 * Action `ordbak`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_ordbak(b, sc, info) {
return tokenOk_(b.token) ? json_(ordBakInfo_()) : json_({ok: false, error: 'auth'});
}
