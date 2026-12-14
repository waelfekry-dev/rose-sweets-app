/**
 * Action `stafflogin`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_stafflogin(b, sc, info) {
return json_(passwordLogin_(b, 'PWS', 'LGS', 'o'));
}
