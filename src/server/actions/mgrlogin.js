/**
 * Action `mgrlogin`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_mgrlogin(b, sc, info) {
var em1 = normEmail_(b.email), a1 = alg_(em1 || 'none');
      if (algWait_(a1)) return json_({ok: false, error: 'wait', retry: algWait_(a1)});
      var o1 = getJson_('OWN', {}), pw1 = getJson_('PW', null);
      var ok1 = em1 && o1.email === em1 && pw1 && typeof b.password === 'string' && pwOk_(b.password, pw1);
      if (!ok1) { algFail_(a1); return json_({ok: false, error: 'pw'}); }
      algClear_(a1);
      return json_(issueToken_('x'));
}
