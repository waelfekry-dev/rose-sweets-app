/**
 * Action `couriers`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_couriers(b, sc, info) {
if (sc !== 'full' && sc !== 'orders') return json_({ok: false, error: 'scope'});
      return json_({ok: true, list: couriers_().filter(function (c) { return c.on !== false; }).map(courierPub_)});
}
