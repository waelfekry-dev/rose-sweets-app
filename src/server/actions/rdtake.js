/**
 * Action `rdtake`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_rdtake(b, sc, info) {
var kin = tokenInfo_(b.token);
      if (!kin || kin.scope !== 'courier') return json_({ok: false, error: 'needcode'});
      var kme = courierById_(kin.uid);
      if (!kme || kme.on === false) return json_({ok: false, error: 'auth'});
      var ko = String(b.id || '');
      if (!/^[A-Za-z0-9_-]{12,40}$/.test(ko)) return json_({ok: false, error: 'bad'});
      var kk = sweepDone_(), kf = null;
      kk.forEach(function (x) { if (x.id === ko) kf = x; });
      if (!kf || !kf.sh) return json_({ok: false, error: 'missing'});
      if (typeof kf.cx === 'number' || kf.done === true) return json_({ok: false, error: 'closed'});
      if (typeof kf.ou === 'number') {
        if (String(kf.cid || '') === String(kin.uid)) return json_({ok: true, id: ko, mine: true});
        return json_({ok: false, error: 'taken'});
      }
      var kn = now_();
      kf.ou = kn; kf.cid = kin.uid; kf.ot = kn;
      if (typeof kf.pr !== 'number') kf.pr = kn;
      writeOrders_(kk);
      return json_({ok: true, id: ko, mine: true, name: kme.name || ''});
}
