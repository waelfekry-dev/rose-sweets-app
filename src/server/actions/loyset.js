/**
 * Action `loyset`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_loyset(b, sc, info) {
setJson_('LOY', {on: b.on === true, ppo: Math.max(0, Math.min(1000, Math.floor(Number(b.ppo)) || 0)), rx: Math.max(0, Math.min(100000, Math.floor(Number(b.rx)) || 0)), ry: Math.max(0, Math.min(100000, Math.floor(Number(b.ry)) || 0))});
      return json_({ok: true, loy: loyCfg_()});
}
