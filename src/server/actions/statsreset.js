/**
 * Action `statsreset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_statsreset(b, sc, info) {
if (sc !== 'full') return json_({ok: false, error: 'scope'});
      setJson_('VST', {days: {}, dev: [], cust: [], ord: 0, since: Date.now()}); setJson_('RATES', []);
      return json_({ok: true});
}
