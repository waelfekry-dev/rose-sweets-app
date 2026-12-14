/**
 * Action `annsset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_annsset(b, sc, info) {
var araw = Array.isArray(b.items) ? b.items : null;
      if (!araw) return json_({ok: false, error: 'items'});
      var al = [];
      for (var ai = 0; ai < araw.length; ai++) { var as = String(araw[ai] || '').trim().slice(0, 300); if (as) al.push(as); }
      if (al.length > 10) return json_({ok: false, error: 'max'});
      setJson_('ANNS', al);
      props_().deleteProperty('ANN');
      return json_({ok: true, list: al});
}
