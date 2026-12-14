/**
 * Action `fbadd`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_fbadd(b, sc, info) {
var fph0 = normPhone_(b.ph) || '';
      if (!custLimit_('F' + (fph0 || 'x'))) return json_({ok: false, error: 'wait'});
      var ftxt = String(b.txt || '').trim().slice(0, 1000);
      if (!ftxt) return json_({ok: false, error: 'empty'});
      var fnm = String(b.n || '').trim().slice(0, 60);
      var fl0 = getJson_('FEEDBACK', []);
      if (!Array.isArray(fl0)) fl0 = [];
      fl0.unshift({id: 'f' + now_() + Math.floor(Math.random() * 900 + 100), txt: ftxt, n: fnm, ph: fph0, t: now_(), r: false});
      if (fl0.length > 500) fl0 = fl0.slice(0, 500);
      setJson_('FEEDBACK', fl0);
      return json_({ok: true});
}
