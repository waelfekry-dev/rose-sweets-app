/**
 * Action `adset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_adset(b, sc, info) {
var araw = Array.isArray(b.items) ? b.items : null;
      if (!araw || araw.length > 20) return json_({ok: false, error: 'items'});
      var al = [], aseen = {};
      for (var ai = 0; ai < araw.length; ai++) {
        var ax = araw[ai] || {};
        var aid = String(ax.itemId || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
        var atl = String(ax.t || '').replace(/\s+/g, ' ').trim().slice(0, 60);
        if (!aid || !atl) continue;
        var aid2 = String(ax.id || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 20);
        if (!aid2 || aseen[aid2]) aid2 = 'ad' + now_().toString(36) + ai;
        aseen[aid2] = 1;
        var asub = String(ax.sub || '').replace(/\s+/g, ' ').trim().slice(0, 40);
        var aimg = String(ax.img || '').trim().slice(0, 300);
        if (aimg && !/^https:\/\/[a-z0-9.-]*google\.com\//.test(aimg)) aimg = '';
        al.push({id: aid2, itemId: aid, t: atl, sub: asub, img: aimg, pub: ax.pub === true, exp: 0, k: (ax.k === 'a' ? 'a' : 'o'), p1: (Number(ax.p1) > 0 ? Number(ax.p1) : 0), p2: (Number(ax.p2) > 0 ? Number(ax.p2) : 0)});
      }
      setJson_('ADS', al);
      return json_({ok: true, list: al});
}
