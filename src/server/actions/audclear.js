/**
 * Action `audclear`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_audclear(b, sc, info) {
var ac2 = getJson_('AUD', {});
      setJson_('AUD', {});
      if (ac2 && ac2.fid) { try { Drive.Files.update({trashed: true}, ac2.fid); } catch (e9) {} }
      return json_({ok: true});
}
