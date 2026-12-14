/**
 * Action `courierlist`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_courierlist(b, sc, info) {
if (sc !== 'full') return json_({ok: false, error: 'scope'});
      return json_({ok: true, list: couriers_().map(function (c) { return {id: c.id, name: c.name, phone: c.phone || '', code: String(c.code), on: c.on !== false, t: c.t || 0}; })});
}
