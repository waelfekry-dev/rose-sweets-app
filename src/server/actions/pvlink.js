/**
 * Action `pvlink`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_pvlink(b, sc, info) {
var tk = String(props_().getProperty(PV_TOK_) || '');
      if (!tk) { tk = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8); props_().setProperty(PV_TOK_, tk); }
      var base = ''; try { base = ScriptApp.getService().getUrl() || ''; } catch (e) {}
      return json_({ok: true, url: base ? base + '?page=shop&pv=' + tk : '', tok: tk});
}
