/**
 * Action `logout`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_logout(b, sc, info) {
var hh = hash_(b.token);
      setJson_('TOKENS', getJson_('TOKENS', []).filter(function (x) { return x.h !== hh; }));
      pushUnreg_(hh);
      return json_({ok: true});
}
