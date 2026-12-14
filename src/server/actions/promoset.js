/**
 * Action `promoset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_promoset(b, sc, info) {
var praw = Array.isArray(b.items) ? b.items : null;
      if (!praw || praw.length > 10) return json_({ok: false, error: 'items'});
      var pl = [];
      for (var pi = 0; pi < praw.length; pi++) {
        var px = praw[pi] || {}, pids = Array.isArray(px.items) ? px.items : [], pcode = normCode_(px.code);
        var pit = [];
        for (var pj = 0; pj < pids.length && pj < 40; pj++) { var pid2 = String(pids[pj]); if (/^[\w-]{1,40}$/.test(pid2) && pit.indexOf(pid2) < 0) pit.push(pid2); }
        if (!pit.length || !pcode) continue;
        pl.push({items: pit, code: pcode, m: String(px.m || '').trim().slice(0, 200)});
      }
      setJson_('PROMOS', pl);
      return json_({ok: true, list: pl});
}
