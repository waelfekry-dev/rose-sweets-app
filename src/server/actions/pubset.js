/**
 * Action `pubset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_pubset(b, sc, info) {
return json_({ok: true, guest: appGuestOn_(), until: APP_GUEST_UNTIL_});
}
