/**
 * Action `fbset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_fbset(b, sc, info) {
if (typeof sc !== 'undefined' && sc !== 'full') return json_({ok: false, error: 'scope'});
      var op1 = String(b.op || '');
      var ids1 = Array.isArray(b.ids) ? b.ids : [];
      var seen1 = {};
      for (var ii1 = 0; ii1 < ids1.length; ii1++) seen1[String(ids1[ii1])] = 1;
      var fl2 = getJson_('FEEDBACK', []);
      if (!Array.isArray(fl2)) fl2 = [];
      if (op1 === 'del') { var nf2 = []; for (var di1 = 0; di1 < fl2.length; di1++) if (!seen1[String(fl2[di1].id)]) nf2.push(fl2[di1]); fl2 = nf2; }
      else { for (var mi1 = 0; mi1 < fl2.length; mi1++) if (seen1[String(fl2[mi1].id)]) fl2[mi1].r = true; }
      setJson_('FEEDBACK', fl2);
      var un2 = 0;
      for (var ci1 = 0; ci1 < fl2.length; ci1++) if (!fl2[ci1].r) un2++;
      return json_({ok: true, items: fl2, unread: un2});
}
