/**
 * Action `publishundo`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_publishundo(b, sc, info) {
var pvp = getBig_(CAT_P_);
      if (!pvp) return json_({ok: false, error: 'noprev'});
      writeCatalog_(JSON.parse(pvp));
      var nvu = siteVer_() + 1; props_().setProperty(VER_KEY_, String(nvu));
      return json_({ok: true, v: nvu});
}
