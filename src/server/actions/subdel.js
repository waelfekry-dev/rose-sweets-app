/**
 * Action `subdel`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_subdel(b, sc, info) {
var dph = normPhone_(b.phone), dl = getJson_('SUBS', []).filter(function (x) { return x.p !== dph; });
      setJson_('SUBS', dl); return json_({ok: true, subs: dl});
}
