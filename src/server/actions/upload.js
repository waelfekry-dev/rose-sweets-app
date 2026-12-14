/**
 * Action `upload`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_upload(b, sc, info) {
if (typeof b.data !== 'string' || !/^[A-Za-z0-9+\/=]+$/.test(b.data)) return json_({ok: false, error: 'data'});
      return json_(saveImg_(b.data, b.name));
}
