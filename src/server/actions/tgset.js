/**
 * Action `tgset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_tgset(b, sc, info) {
var tk = String(b.token_tg || '').trim();
      var ch = String(b.chat || '').trim();
      if (tk) props_().setProperty('TG_TOKEN', tk);
      if (ch) props_().setProperty('TG_CHAT', ch);
      return json_({ok: true, token: !!tk, chat: !!ch});
}
