/**
 * Action `rdlogin`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_rdlogin(b, sc, info) {
var rlc = CacheService.getScriptCache(), rlk = Number(rlc.get('RDLG') || 0);
      if (rlk >= 40) return json_({ok: false, error: 'busy'});
      rlc.put('RDLG', String(rlk + 1), 600);
      var rlcode = String(b.code || '').replace(/[^0-9]/g, '');
      if (rlcode.length < 4 || rlcode.length > 8) return json_({ok: false, error: 'code'});
      var rlf = null;
      couriers_().forEach(function (c) { if (c && c.on !== false && String(c.code) === rlcode) rlf = c; });
      if (!rlf) return json_({ok: false, error: 'code'});
      var rlt = issueToken_('d', rlf.id);
      return json_({ok: true, token: rlt.token, name: rlf.name, id: rlf.id});
}
