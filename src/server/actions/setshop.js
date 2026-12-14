/**
 * Action `setshop`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_setshop(b, sc, info) {
var sn = String(b.name || '').trim().slice(0, 60);
      var sw = String(b.whatsapp || '').replace(/[\s\-()]/g, '');
      if (sw && !/^\+?\d{8,15}$/.test(sw)) return json_({ok: false, error: 'whatsapp'});
      setJson_('SHOPINFO', {name: sn, whatsapp: sw});
      return json_({ok: true});
}
