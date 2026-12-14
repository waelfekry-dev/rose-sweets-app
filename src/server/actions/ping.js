/**
 * Action `ping`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_ping(b, sc, info) {
try { cntPing_({ app: 'sweets', d: b.d, ip: b.ip }); } catch (e0) {} return json_(ping_(b));
}
