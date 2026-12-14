/**
 * Action `loyfind`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_loyfind(b, sc, info) {
var fph = normPhone_(b.phone); if (!fph) return json_({ok: false, error: 'phone'});
      var fe = loyGet_(fph); return json_({ok: true, pts: Number(fe.p) || 0, bound: !!fe.h});
}
