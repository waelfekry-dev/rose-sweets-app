/**
 * Action `courierset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_courierset(b, sc, info) {
if (sc !== 'full') return json_({ok: false, error: 'scope'});
      var dsid = String(b.id || ''), dl2 = couriers_(), df = false, dres = null;
      dl2.forEach(function (c) {
        if (String(c.id) !== dsid) return;
        df = true;
        if (b.on === false) c.on = false; else if (b.on === true) c.on = true;
        if (typeof b.name === 'string' && b.name.replace(/\s+/g, ' ').trim().length >= 2) c.name = b.name.replace(/\s+/g, ' ').trim().slice(0, 30);
        if (typeof b.phone === 'string') c.phone = normPhone_(b.phone);
        var nc = String(b.code || '').replace(/[^0-9]/g, '');
        if (nc && nc.length >= 4 && nc.length <= 8 && courierCodeFree_(dl2, nc, dsid)) c.code = nc;
        dres = {id: c.id, name: c.name, phone: c.phone || '', code: String(c.code), on: c.on !== false};
      });
      if (!df) return json_({ok: false, error: 'missing'});
      saveCouriers_(dl2);
      if (b.on === false) setJson_('TOKENS', getJson_('TOKENS', []).filter(function (x) { return !(x.k === 'd' && String(x.u) === dsid); }));
      return json_({ok: true, courier: dres});
}
