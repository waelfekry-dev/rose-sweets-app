/**
 * Action `codelist`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_codelist(b, sc, info) {
return json_({ok: true, list: getJson_('CODES', [])});
}
