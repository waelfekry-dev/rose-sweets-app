/**
 * Action `draftinfo`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_draftinfo(b, sc, info) {
var dr = readDraft_(), dn = 0, dl = 0;
      try { dn = (JSON.parse(dr).items || []).length; } catch (e) {}
      try { dl = (JSON.parse(readCatalog_()).items || []).length; } catch (e) {}
      return json_({ok: true, has: !!dr, n: dn, live: dl, at: String(props_().getProperty('DRAFT_AT') || ''), v: siteVer_()});
}
