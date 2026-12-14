/**
 * Action `shopsetup2`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_shopsetup2(b, sc, info) {
if (getJson_('SHOPSETUP', null)) return json_({ok: false, error: 'done'});
      var sp0 = getJson_('SETUPPEND', null);
      if (!sp0) return json_({ok: false, error: 'code'});
      var gd1 = cdOk_(sp0, 'v', b.code);
      if (!gd1) { setJson_('SETUPPEND', sp0); return json_({ok: false, error: 'code'}); }
      setJson_('PW', sp0.pw); props_().deleteProperty('LG');
      setJson_('OWN', {email: sp0.email, em: true});
      setJson_('SHOPINFO', {name: sp0.name, whatsapp: sp0.whatsapp});
      setJson_('PAY', {vf: sp0.vf, link: sp0.link, qr: '', pnow: sp0.pnow, pcod: sp0.pcod});
      setJson_('SHOPSETUP', {t: now_(), email: sp0.email});
      props_().deleteProperty('SETUPPEND');
      revokeOwnerTokens_(); props_().deleteProperty('PAIR');
      return json_(issueToken_('x'));
}
