/**
 * Action `orderpay`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_orderpay(b, sc, info) {
var yid = String(b.id || ''), yst = String(b.st || ''), yam = Number(b.amt), yf = false;
      if (!/^(unpaid|paid|part|rej)$/.test(yst)) return json_({ok: false, error: 'st'});
      var yo = sweepDone_();
      yo.forEach(function (x) {
        if (x.id !== yid) return; yf = true;
        var op0 = (x.pay && typeof x.pay === 'object') ? x.pay : {};
        if (yst === 'unpaid') { delete x.pay; } else { x.pay = {st: yst, amt: (yst === 'part' && isFinite(yam) && yam > 0) ? Math.round(yam * 100) / 100 : 0, t: now_()}; if (op0.ref) x.pay.ref = op0.ref; if (op0.proof) x.pay.proof = op0.proof; if (op0.upf) x.pay.upf = op0.upf; }
      });
      if (!yf) return json_({ok: false, error: 'missing'});
      writeOrders_(yo);
      try { if (yst === 'paid') yo.forEach(function (x) { if (x.id === yid && x.ft) custPush_(x.ft, 'تم تأكيد الدفع'); }); } catch (ec4) {}
      return json_({ok: true});
}
