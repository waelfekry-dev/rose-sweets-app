/**
 * Action `cinfo`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_cinfo(b, sc, info) {
var cc = CacheService.getScriptCache(), cck = Number(cc.get('CIK') || 0);
      if (cck >= 120) return json_({ok: false, error: 'busy'});
      cc.put('CIK', String(cck + 1), 600);
      var cph = normPhone_(b.phone), cl = loyCfg_(), cr = {ok: true, on: cl.on && !!cl.rx && !!cl.ry, ppo: cl.ppo, rx: cl.rx, ry: cl.ry, pts: 0, sub: 0};
      if (cph) {
        var ce = loyGet_(cph);
        if (ce.h && /^[A-Za-z0-9_-]{16,64}$/.test(String(b.lk || '')) && lkh_(b.lk) === ce.h) cr.pts = Number(ce.p) || 0;
        var cs = subActive_(cph); if (cs && (!cs.h || (/^[A-Za-z0-9_-]{16,64}$/.test(String(b.lk || '')) && lkh_(b.lk) === cs.h))) cr.sub = cs.exp;
      }
      return json_(cr);
}
