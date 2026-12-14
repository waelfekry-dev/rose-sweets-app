/**
 * Action `trkget`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_trkget(b, sc, info) {
var tgi = String(b.id || ''), tgs = String(b.sec || '');
      if (!/^[A-Za-z0-9_-]{12,40}$/.test(tgi) || !/^[A-Za-z0-9_-]{22,64}$/.test(tgs)) return json_({ok: true, on: false});
      var tgc = null; try { tgc = JSON.parse(CacheService.getScriptCache().get(trkKey_(tgi)) || 'null'); } catch (etg) {}
      if (!tgc || tgc.sh !== hash_('OS' + tgs)) return json_({ok: true, on: false});
      return json_({ok: true, on: true, la: tgc.la, ln: tgc.ln, ac: tgc.ac || 0, age: tgc.t ? Math.max(0, Math.round((now_() - tgc.t) / 1000)) : null, dst: tgc.dst || null});
}
