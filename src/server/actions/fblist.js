/**
 * Action `fblist`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_fblist(b, sc, info) {
if (typeof sc !== 'undefined' && sc !== 'full') return json_({ok: false, error: 'scope'});
      var fl1 = getJson_('FEEDBACK', []);
      if (!Array.isArray(fl1)) fl1 = [];
      var un1 = 0;
      for (var fi1 = 0; fi1 < fl1.length; fi1++) if (!fl1[fi1].r) un1++;
      return json_({ok: true, items: fl1, unread: un1});
}
