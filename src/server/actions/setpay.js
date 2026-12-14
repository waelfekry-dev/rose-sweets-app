/**
 * Action `setpay`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_setpay(b, sc, info) {
var pv = String(b.vf || '').replace(/[\s\-()]/g, '');
      if (pv && !/^\+?\d{8,15}$/.test(pv)) return json_({ok: false, error: 'vf'});
      var pl = String(b.link || '').trim().slice(0, 200);
      if (pl && !/^https:\/\//i.test(pl)) return json_({ok: false, error: 'link'});
      var pq = String(b.qr || '');
      if (pq && !/^https:\/\/drive\.google\.com\/thumbnail\?id=[\w-]+&sz=w\d+$/.test(pq)) return json_({ok: false, error: 'qr'});
      setJson_('PAY', {vf: pv, link: pl, qr: pq, pnow: b.pnow !== false, pcod: b.pcod !== false});
      return json_({ok: true});
}
