/**
 * Action `orderfee`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_orderfee(b, sc, info) {
var fid = String(b.id || ''), fv = (b.fee === undefined || b.fee === null || b.fee === '') ? null : Number(b.fee), ff = false;
      if (fv !== null && (!isFinite(fv) || fv < 0 || fv > 1000)) return json_({ok: false, error: 'fee'});
      var fo = sweepDone_();
      fo.forEach(function (x) { if (x.id !== fid) return; ff = true; if (fv === null) delete x.fee; else x.fee = Math.round(fv * 100) / 100; });
      if (!ff) return json_({ok: false, error: 'missing'});
      writeOrders_(fo);
      return json_({ok: true});
}
