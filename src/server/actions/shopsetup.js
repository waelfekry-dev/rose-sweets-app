/**
 * Action `shopsetup`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_shopsetup(b, sc, info) {
if (getJson_('SHOPSETUP', null)) return json_({ok: false, error: 'done'});
      var em0 = normEmail_(b.email);
      if (!em0) return json_({ok: false, error: 'email'});
      var ps0 = String(b.password || '').normalize('NFKC');
      if (Array.from(ps0).length < 12 || Array.from(ps0).length > 200 || /^(.)\1*$/u.test(ps0) || WEAK_.indexOf(ps0.toLowerCase()) >= 0 || ps0.toLowerCase() === em0 || ps0.toLowerCase() === em0.split('@')[0]) return json_({ok: false, error: 'weak'});
      var sn0 = String(b.name || '').trim().slice(0, 60);
      if (!sn0) return json_({ok: false, error: 'name'});
      var sw0 = String(b.whatsapp || '').replace(/[\s\-()]/g, '');
      if (sw0 && !/^\+?\d{8,15}$/.test(sw0)) return json_({ok: false, error: 'whatsapp'});
      var pv0 = String(b.vf || '').replace(/[\s\-()]/g, '');
      if (pv0 && !/^\+?\d{8,15}$/.test(pv0)) return json_({ok: false, error: 'vf'});
      var pl0 = String(b.link || '').trim().slice(0, 200);
      if (pl0 && !/^https:\/\//i.test(pl0)) return json_({ok: false, error: 'link'});
      var sc0 = mailCode_();
      if (!sendCode_(sn0, em0, 'v', sc0)) return json_({ok: false, error: MAILWHY || 'mail'});
      setJson_('SETUPPEND', {email: em0, pw: makeVerifier_(ps0), name: sn0, whatsapp: sw0, vf: pv0, link: pl0, pnow: b.pnow !== false, pcod: b.pcod !== false, cv: newCd_('v', sc0, em0)});
      return json_({ok: true, pending: true});
}
