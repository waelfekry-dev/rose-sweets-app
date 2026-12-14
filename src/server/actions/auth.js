/**
 * Action `auth`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_auth(b, sc, info) {
return json_({ok: true, scope: sc, acct: sc === 'full' ? 'owner' : (info.uid ? 'person' : 'legacy')});
}
