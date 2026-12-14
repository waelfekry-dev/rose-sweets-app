/**
 * Action `login`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_login(b, sc, info) {
var pw0 = getJson_('PW', null), lg0 = getJson_('LG', {f: 0, t: 0, u: 0}), nl = now_();
      if (!pw0) return json_({ok: false, error: 'nopw'});
      if (lg0.u > nl) return json_({ok: false, error: 'wait', retry: Math.ceil((lg0.u - nl) / 1000)});
      if (typeof b.password !== 'string' || b.password.length < 1 || b.password.length > 200) return json_({ok: false, error: 'pw'});
      if (nl - (lg0.t || 0) > 3600000) lg0.f = 0;
      if (!pwOk_(b.password, pw0)) {
        lg0.f = (lg0.f || 0) + 1; lg0.t = nl; lg0.u = nl + Math.min(300000, 5000 * Math.pow(2, lg0.f - 1));
        setJson_('LG', lg0);
        return json_({ok: false, error: 'pw'});
      }
      var ow0 = getJson_('OWN', {});
      if (ow0.email && ow0.em && dtOk_(b.dt)) { props_().deleteProperty('LG'); return json_(issueToken_('')); }
      if (!ow0.email || !ow0.em) { props_().deleteProperty('LG'); return json_(issueToken_('')); }
      var lc0 = mailCode_();
      if (!sendCode_('المدير', ow0.email, 'v', lc0)) return json_({ok: false, error: MAILWHY || 'mail'});
      setJson_('LOGINPEND', {cv: newCd_('v', lc0, ow0.email)});
      return json_({ok: true, pending: true});
}
