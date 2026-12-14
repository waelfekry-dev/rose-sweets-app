/**
 * Action `draftsave`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_draftsave(b, sc, info) {
var dq = normCat_(b.items);
      if (dq.error) return json_({ok: false, error: dq.error});
      var dout = {items: dq.items};
      if (JSON.stringify(dout).length > MAX_CATALOG) return json_({ok: false, error: 'catalog too big'});
      writeDraft_(dout);
      return json_({ok: true, draft: true, v: siteVer_(), n: dq.items.length});
}
