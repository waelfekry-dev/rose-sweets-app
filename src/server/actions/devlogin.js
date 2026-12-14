/**
 * Action `devlogin`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_devlogin(b, sc, info) {
var dp1 = getJson_('DEVPW', null), pw1 = String(b.pass || '');
      if (!dp1 || !dp1.h) return json_({ok: false, error: 'none'});
      if (dp1.lock && dp1.lock > now_()) return json_({ok: false, error: 'dpw'});
      if (!pw1 || pw1.length > 64 || hash_(String(dp1.s) + ':' + pw1) !== dp1.h) {
        var n1 = (Number(dp1.n) || 0) + 1;
        dp1.n = n1;
        if (n1 >= 5) { dp1.lock = now_() + 300000; dp1.n = 0; }
        setJson_('DEVPW', dp1);
        return json_({ok: false, error: 'dpw'});
      }
      dp1.n = 0; dp1.lock = 0;
      setJson_('DEVPW', dp1);
      var tk1 = issueToken_(''); tk1.dt = dtNew_();
      return json_(tk1);
}
