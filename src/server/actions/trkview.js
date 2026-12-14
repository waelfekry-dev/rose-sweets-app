/**
 * Action `trkview`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_trkview(b, sc, info) {
if (sc !== 'full' && sc !== 'orders') return json_({ok: false, error: 'scope'});
      var vid = String(b.id || ''); if (!/^[A-Za-z0-9_-]{12,40}$/.test(vid)) return json_({ok: false, error: 'bad'});
      var vc = null; try { vc = JSON.parse(CacheService.getScriptCache().get(trkKey_(vid)) || 'null'); } catch (ev) {}
      if (!vc || vc.la === null || vc.la === undefined) return json_({ok: true, on: false});
      return json_({ok: true, on: true, la: vc.la, ln: vc.ln, age: vc.t ? Math.max(0, Math.round((now_() - vc.t) / 1000)) : null});
}
