/**
 * Action `tgtest`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_tgtest(b, sc, info) {
var sent = tgSend_('✅ تجربة إشعار من تطبيق ROSE SWEETS');
      return json_({ok: true, sent: sent, hasToken: !!props_().getProperty('TG_TOKEN'), hasChat: !!props_().getProperty('TG_CHAT')});
}
