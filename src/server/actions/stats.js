/**
 * Action `stats`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_stats(b, sc, info) {
if (sc !== 'full') return json_({ok: false, error: 'scope'});
      var stw = vstRead_(), tzz = Session.getScriptTimeZone(), tnw = Date.now(), vw = 0, uw = {}, dkw = '', ew = null, dl = [];
      for (var iw = 0; iw < 7; iw++) { dkw = Utilities.formatDate(new Date(tnw - iw * 86400000), tzz, 'yyyy-MM-dd'); ew = stw.days[dkw]; if (ew) { vw += ew.v; ew.u.forEach(function (x) { uw[x] = 1; }); } dl.push({d: dkw, v: ew ? ew.v : 0, u: ew ? ew.u.length : 0}); }
      var et = stw.days[Utilities.formatDate(new Date(tnw), tzz, 'yyyy-MM-dd')] || {v: 0, u: []};
      var openw = 0, cmw = {}, sow = sweepDone_();
      sow.forEach(function (x) { if (!x.done) openw++; var p = x.phone; if (!p) return; var c = cmw[p]; if (!c) c = cmw[p] = {name: x.name, phone: p, n: 0, last: 0}; c.n++; if (x.t > c.last) { c.last = x.t; c.name = x.name; } });
      var cl = Object.keys(cmw).map(function (k) { return cmw[k]; }).sort(function (a, bb) { return bb.last - a.last; }).slice(0, 300);
      return json_({ok: true, today: {v: et.v, u: et.u.length}, week: {v: vw, u: Object.keys(uw).length}, devTotal: stw.dev.length, since: stw.since || null, rates: ratesOut_(), ordersTotal: stw.ord, custTotal: stw.cust.length, ordersOpen: openw, dlist: dl, custs: cl});
}
