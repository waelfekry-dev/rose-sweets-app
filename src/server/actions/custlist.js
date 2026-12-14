/**
 * Action `custlist`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_custlist(b, sc, info) {
if (sc !== 'full') return json_({ok: false, error: 'scope'});
      var cl2 = custs_().map(function (u) { return {phone: u.id, email: u.em || '', name: u.name || '', t: u.t || 0, active: u.st === 'active', st: u.st}; });
      cl2.sort(function (a2, b2) { return b2.t - a2.t; });
      return json_({ok: true, total: cl2.length, list: cl2.slice(0, 500)});
}
