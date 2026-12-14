/**
 * Action `loyreset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_loyreset(b, sc, info) {
var rph = normPhone_(b.phone); if (!rph) return json_({ok: false, error: 'phone'});
      var re = loyGet_(rph); re.h = ''; loyPut_(rph, re); var rsl = getJson_('SUBS', []); rsl.forEach(function (x) { if (x.p === rph) delete x.h; }); setJson_('SUBS', rsl); return json_({ok: true});
}
