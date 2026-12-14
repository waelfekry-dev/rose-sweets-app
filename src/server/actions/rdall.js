/**
 * Action `rdall`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_rdall(b, sc, info) {
var ain = tokenInfo_(b.token);
      if (!ain || ain.scope !== 'courier') return json_({ok: false, error: 'needcode'});
      var ame = courierById_(ain.uid), aown = !!(ame && ame.own === true), aout = [];
      sweepDone_().forEach(function (x) {
        if (!x.sh) return;
        if (typeof x.cx === 'number' || x.done === true) return;
        var amine = String(x.cid || '') === String(ain.uid);
        if (!aown && typeof x.ou === 'number' && !amine) return;
        var lines = (x.lines || []).map(function (l) { return {n: l.n, q: l.q, u: l.u || ''}; });
        var tot = 0; (x.lines || []).forEach(function (l) { if (typeof l.p === 'number') tot += l.p * l.q; });
        var stn = 'new';
        if (typeof x.ou === 'number') stn = 'out';
        else if (x.rd) stn = 'ready';
        else if (x.pr) stn = 'prep';
        var cn = '';
        if (typeof x.ou === 'number') { var cc = courierById_(x.cid); cn = cc ? (cc.name || '') : ''; }
        aout.push({id: x.id, t: x.t || 0, ref: String(x.id).slice(-6).toUpperCase(), name: x.name, phone: x.phone, note: x.note || '',
          lines: lines, loc: x.loc ? {lat: x.loc.lat, lng: x.loc.lng} : null, pm: x.pm || '',
          paid: !!(x.pay && x.pay.st === 'paid'), fee: typeof x.fee === 'number' ? x.fee : null, total: tot,
          dn: x.dn || '', st: stn, cou: cn, mine: amine,
          ck: (typeof x.ou === 'number') ? hash_('RDK' + x.sh + ':' + x.ou).slice(0, 24) : ''});
      });
      aout.sort(function (p, q) { return (q.t || 0) - (p.t || 0); });
      return json_({ok: true, own: aown, me: ain.uid, orders: aout.slice(0, 60)});
}
