/**
 * Action `rdlookup`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_rdlookup(b, sc, info) {
var rinfo = tokenInfo_(b.token);
      if (!rinfo || rinfo.scope !== 'courier') return json_({ok: false, error: 'needcode'});
      var rout = [];
      sweepDone_().forEach(function (x) {
        if (typeof x.cx === 'number' || x.done === true || typeof x.ou !== 'number' || !x.sh) return;
        if (String(x.cid || '') !== String(rinfo.uid)) return;
        var lines = (x.lines || []).map(function (l) { return {n: l.n, q: l.q, u: l.u || ''}; });
        var tot = 0; (x.lines || []).forEach(function (l) { if (typeof l.p === 'number') tot += l.p * l.q; });
        rout.push({id: x.id, ref: String(x.id).slice(-6).toUpperCase(), name: x.name, phone: x.phone, note: x.note || '', lines: lines, loc: x.loc ? {lat: x.loc.lat, lng: x.loc.lng} : null,
          pm: x.pm || '', paid: !!(x.pay && x.pay.st === 'paid'), pst: (x.pay && x.pay.st) ? String(x.pay.st) : '', fee: typeof x.fee === 'number' ? x.fee : null, total: tot, dn: x.dn || '', ck: hash_('RDK' + x.sh + ':' + x.ou).slice(0, 24)});
      });
      return json_({ok: true, orders: rout.slice(0, 6), me: rinfo.uid});
}
