/**
 * Action `socialset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_socialset(b, sc, info) {
var sraw = Array.isArray(b.items) ? b.items : null;
      if (!sraw) return json_({ok: false, error: 'items'});
      var sl = [];
      for (var si2 = 0; si2 < sraw.length && sl.length < 12; si2++) {
        var sp = String((sraw[si2] || {}).p || '').toLowerCase();
        var su = String((sraw[si2] || {}).u || '').trim().slice(0, 300);
        if (!SOCIAL_OK_[sp] || !su) continue;
        if (sp === 'whatsapp' && /^[+0-9][0-9 +()-]{6,20}$/.test(su)) { var wd = su.replace(/[^0-9]/g, ''); if (wd.indexOf('00') === 0) wd = wd.slice(2); else if (wd.charAt(0) === '0') wd = '20' + wd.slice(1); su = 'https:\\x2f\\x2fwa.me/' + wd; }
        if (!/^https:\/\/[^\s<>"']+$/.test(su)) return json_({ok: false, error: 'url', p: sp});
        sl.push({p: sp, u: su});
      }
      setJson_('SOCIAL', sl);
      return json_({ok: true, list: sl});
}
