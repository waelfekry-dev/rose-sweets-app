/**
 * Action `orders`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_orders(b, sc, info) {
return json_({ok: true, orders: sweepDone_().map(function (x) { var y = {}; for (var k in x) { if (k !== 'sh' && k !== 'lh' && k !== 'ft') y[k] = x[k]; } return y; }), keepDays: 7});
}
