/**
 * Action `tgchat`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_tgchat(b, sc, info) {
var tk2 = props_().getProperty('TG_TOKEN');
      if (!tk2) return json_({ok: false, error: 'notoken'});
      var r2 = UrlFetchApp.fetch('https://api.telegram.org/bot' + tk2 + '/getUpdates?limit=20', {muteHttpExceptions: true});
      var j2 = {}; try { j2 = JSON.parse(r2.getContentText()); } catch (e) {}
      var upd = (j2 && j2.result) || []; var cid = '';
      for (var i2 = upd.length - 1; i2 >= 0; i2--) { var mm = upd[i2] && upd[i2].message; if (mm && mm.chat && mm.chat.id) { cid = String(mm.chat.id); break; } }
      if (cid) { props_().setProperty('TG_CHAT', cid); return json_({ok: true, chat: cid}); }
      return json_({ok: false, error: 'nochat'});
}
