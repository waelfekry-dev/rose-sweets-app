/**
 * Action `offerset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_offerset(b, sc, info) {
var oraw = Array.isArray(b.items) ? b.items : null;
      if (!oraw || oraw.length > 30) return json_({ok: false, error: 'items'});
      var ol = [], oseen = {};
      for (var oi = 0; oi < oraw.length; oi++) {
        var ox = oraw[oi] || {}, otl = String(ox.t || '').trim().slice(0, 60), otx = String(ox.x || '').trim().slice(0, 300);
        if (!otl) continue;
        var oid2 = String(ox.id || '').replace(/[^\w-]/g, '').slice(0, 20); if (!oid2 || oseen[oid2]) oid2 = 'o' + now_().toString(36) + oi; oseen[oid2] = 1;
        var oex = Number(ox.exp) || 0; if (oex && oex < now_() - 86400000) oex = 0;
        var oimg = String(ox.img || '').trim().slice(0, 300);
        if (oimg && !/^https:\/\/[a-z0-9.-]*google\.com\//.test(oimg)) oimg = '';
        ol.push({id: oid2, t: otl, x: otx, exp: oex, img: oimg, itemId: String(ox.itemId || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40)});
      }
      setJson_('OFFERS', ol);
      return json_({ok: true, list: ol});
}
