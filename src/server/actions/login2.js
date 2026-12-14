/**
 * Action `login2`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_login2(b, sc, info) {
var lp0 = getJson_('LOGINPEND', null);
      if (!lp0) return json_({ok: false, error: 'code'});
      var gd0 = cdOk_(lp0, 'v', b.code);
      if (!gd0) { setJson_('LOGINPEND', lp0); return json_({ok: false, error: 'code'}); }
      props_().deleteProperty('LOGINPEND'); props_().deleteProperty('LG');
      var lt0 = issueToken_(''); lt0.dt = dtNew_();
      return json_(lt0);
}
