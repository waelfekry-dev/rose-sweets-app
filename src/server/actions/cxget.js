/**
 * Action `cxget`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_cxget(b, sc, info) {
return json_({ok: true, loy: loyCfg_(), subs: getJson_('SUBS', []), rates: ratesGet_()});
}
