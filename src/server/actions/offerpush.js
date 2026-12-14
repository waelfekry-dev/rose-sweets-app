/**
 * Action `offerpush`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_offerpush(b, sc, info) {
var opid = String(b.id || ''), opl = getJson_('OFFERS', []), opo = null;
      opl.forEach(function (x) { if (x.id === opid) opo = x; });
      if (!opo) return json_({ok: false, error: 'missing'});
      var opc = CacheService.getScriptCache();
      if (opc.get('OFP')) return json_({ok: false, error: 'wait'});
      var opr = topicPush_('offers', opo.t, opo.x);
      if (opr.ok) opc.put('OFP', '1', 86400);
      return json_({ok: !!opr.ok, error: opr.ok ? undefined : 'push'});
}
