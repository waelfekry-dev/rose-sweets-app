/**
 * Action `devset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_devset(b, sc, info) {
if (sc !== 'full') return json_({ok: false, error: 'scope'});
      var pw2 = String(b.pass || '');
      if (pw2.length < 6 || pw2.length > 64) return json_({ok: false, error: 'pass'});
      var salt1 = Utilities.getUuid().replace(/-/g, '');
      setJson_('DEVPW', {s: salt1, h: hash_(salt1 + ':' + pw2), at: now_(), n: 0, lock: 0});
      return json_({ok: true});
}
