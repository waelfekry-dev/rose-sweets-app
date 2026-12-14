/**
 * Action `save`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_save(b, sc, info) {
if (!Array.isArray(b.items) || b.items.length > MAX_ITEMS) return json_({ok: false, error: 'items'});
      var seen = {}, items = [];
      for (var i = 0; i < b.items.length; i++) {
        var x = b.items[i] || {};
        var id = String(x.id || '').replace(/[^\w-]/g, '').slice(0, 40), name = String(x.name || '').trim().slice(0, 60),
            cat = String(x.category || '').trim().slice(0, 40);
        if (!id || seen[id] || !name || !cat) continue;
        seen[id] = 1;
        var pn = (x.price === null || x.price === '' || x.price === undefined) ? null : Number(x.price);
        items.push({
          id: id, category: cat, name: name, en: String(x.en || '').trim().slice(0, 60), catEn: String(x.catEn || '').trim().slice(0, 40), notes: String(x.notes || '').slice(0, 100),
          price: (pn !== null && isFinite(pn) && pn >= 0) ? pn : null,
          unit: String(x.unit || '').slice(0, 20), available: x.available !== false,
          photos: (Array.isArray(x.photos) ? x.photos : []).map(String).filter(function (u) {
            return /^https:\/\/drive\.google\.com\/thumbnail\?id=[\w-]+&sz=w\d+$/.test(u);
          }).slice(0, MAX_PHOTOS)
        });
      }
      if (!items.length && b.items.length) return json_({ok: false, error: 'items'});
      var out = {items: items};
      if (JSON.stringify(out).length > MAX_CATALOG) return json_({ok: false, error: 'catalog too big'});
      writeCatalog_(out);
      return json_({ok: true});
}
