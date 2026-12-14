/**
 * Action `pair`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_pair(b, sc, info) {
var pr = getJson_('PAIR', null);
      if (!pr || pr.exp < now_() || pr.tries >= CODE_TRIES) { props_().deleteProperty('PAIR'); return json_({ok: false, error: 'code'}); }
      if (typeof b.code !== 'string' || hash_(b.code.toUpperCase()) !== pr.h) {
        pr.tries++; setJson_('PAIR', pr); return json_({ok: false, error: 'code'});
      }
      props_().deleteProperty('PAIR'); // single use
      return json_(issueToken_());
}
