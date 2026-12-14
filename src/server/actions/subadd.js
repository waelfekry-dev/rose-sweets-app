/**
 * Action `subadd`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_subadd(b, sc, info) {
var sph = normPhone_(b.phone), sm = Math.floor(Number(b.months)); if (!sph) return json_({ok: false, error: 'phone'});
      if (!(sm >= 1 && sm <= 12)) return json_({ok: false, error: 'months'});
      var sl = getJson_('SUBS', []).filter(function (x) { return x.exp > now_() - 30 * 86400000; }), sx = null;
      sl.forEach(function (x) { if (x.p === sph) sx = x; });
      if (!sx) { if (sl.length >= 60) return json_({ok: false, error: 'full'}); sx = {p: sph, n: '', exp: 0}; sl.push(sx); }
      sx.n = String(b.name || sx.n || '').replace(/\s+/g, ' ').trim().slice(0, 30);
      sx.exp = Math.max(sx.exp, now_()) + sm * 30 * 86400000;
      setJson_('SUBS', sl); return json_({ok: true, subs: sl});
}
