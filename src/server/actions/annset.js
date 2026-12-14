/**
 * Action `annset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_annset(b, sc, info) {
var at = String(b.text || '').trim().slice(0, 300);
      if (at) setJson_('ANN', {text: at, t: now_()}); else props_().deleteProperty('ANN'); setJson_('ANNS', at ? [at] : []);
      return json_({ok: true});
}
