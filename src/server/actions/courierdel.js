/**
 * Action `courierdel`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_courierdel(b, sc, info) {
if (sc !== 'full') return json_({ok: false, error: 'scope'});
      var dd = String(b.id || ''), ddl = couriers_(), dfound = false;
      var dkeep = ddl.filter(function (c) { if (String(c.id) === dd) { dfound = true; return false; } return true; });
      if (!dfound) return json_({ok: false, error: 'missing'});
      saveCouriers_(dkeep);
      try { var dsid = dd; setJson_('TOKENS', getJson_('TOKENS', []).filter(function (x) { return !(x.k === 'd' && String(x.u) === dsid); })); } catch (e) {}
      return json_({ok: true, list: dkeep.map(function (c) { return {id: c.id, name: c.name, phone: c.phone || '', code: String(c.code), on: c.on !== false}; })});
}
