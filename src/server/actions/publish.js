/**
 * Action `publish`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_publish(b, sc, info) {
var pr = readDraft_();
      if (!pr) return json_({ok: false, error: 'nodraft'});
      var pq = normCat_((JSON.parse(pr) || {}).items);
      if (pq.error) return json_({ok: false, error: pq.error});
      var pout = {items: pq.items};
      if (JSON.stringify(pout).length > MAX_CATALOG) return json_({ok: false, error: 'catalog too big'});
      try { putBig_(CAT_P_, readCatalog_()); } catch (e) {}
      writeCatalog_(pout);
      var nv = siteVer_() + 1;
      props_().setProperty(VER_KEY_, String(nv));
      dropDraft_();
      return json_({ok: true, v: nv, n: pq.items.length});
}
