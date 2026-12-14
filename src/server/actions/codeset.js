/**
 * Action `codeset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_codeset(b, sc, info) {
var craw = Array.isArray(b.items) ? b.items : null;
      if (!craw || craw.length > 20) return json_({ok: false, error: 'items'});
      var cl = [], cseen = {};
      for (var ci = 0; ci < craw.length; ci++) {
        var cx = craw[ci] || {}, cn = normCode_(cx.c), cp = Math.round(Number(cx.pct));
        if (!cn || cn.length < 3 || cseen[cn]) continue;
        if (!(cp >= 1 && cp <= 90)) return json_({ok: false, error: 'pct', c: cn});
        cseen[cn] = 1;
        var ce = {c: cn, pct: cp, exp: Number(cx.exp) > 0 ? Number(cx.exp) : 0};
        var crq = cx.req && typeof cx.req === 'object' ? cx.req : null;
        if (crq && String(crq.id || '')) {
          if (!/^[\w-]{1,40}$/.test(String(crq.id))) return json_({ok: false, error: 'req', c: cn});
          var cmin = Math.round(Number(crq.min)); if (!(cmin >= 1 && cmin <= 50)) cmin = 1;
          ce.req = {id: String(crq.id), min: cmin};
        }
        if (String(cx.tgt || '')) { if (!/^[\w-]{1,40}$/.test(String(cx.tgt))) return json_({ok: false, error: 'req', c: cn}); ce.tgt = String(cx.tgt); }
        cl.push(ce);
      }
      setJson_('CODES', cl);
      return json_({ok: true, list: cl});
}
