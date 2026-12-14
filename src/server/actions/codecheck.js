/**
 * Action `codecheck`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_codecheck(b, sc, info) {
var cc = CacheService.getScriptCache(), ck = Number(cc.get('CCK') || 0);
      if (ck >= 40) return json_({ok: false, error: 'busy'});
      cc.put('CCK', String(ck + 1), 600);
      var cf = codeFind_(b.code);
      return json_(cf ? {ok: true, pct: cf.pct, c: cf.c, exp: cf.exp || 0, req: cf.req || null, tgt: cf.tgt || ''} : {ok: false, error: 'code'});
}
