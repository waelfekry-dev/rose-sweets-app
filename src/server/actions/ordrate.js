/**
 * Action `ordrate`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_ordrate(b, sc, info) {
if (!custLimit_(String(b.id || '').slice(0, 40))) return json_({ok: false, error: 'busy'});
      var ro = sweepDone_(), rat = custFind_(b, ro);
      if (rat < 0) return json_({ok: false, error: 'missing'});
      var rx = ro[rat], rs = Math.floor(Number(b.s));
      if (custStatus_(rx) !== 'done') return json_({ok: false, error: 'notyet'});
      if (rx.ro) return json_({ok: true, dup: true});
      if (!(rs >= 1 && rs <= 5)) return json_({ok: false, error: 'bad'});
      var rc = String(b.c || '').replace(/\s+/g, ' ').trim().slice(0, 120);
      rx.ro = {s: rs, c: rc, t: now_()};
      writeOrders_(ro);
      var rl2 = ratesGet_(); rl2.push({t: now_(), n: String(rx.name || '').slice(0, 30), s: rs, c: rc.slice(0, 100), i: String(rx.id).slice(0, 8)});
      while (rl2.length > 30 || JSON.stringify(rl2).length > 7500) rl2.shift();
      setJson_('RATES', rl2);
      try { pushNotify_(false, 'تقييم جديد: ' + rs + ' من 5'); } catch (e11) {}
      return json_({ok: true});
}
