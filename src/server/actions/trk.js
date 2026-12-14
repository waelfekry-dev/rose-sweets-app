/**
 * Action `trk`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_trk(b, sc, info) {
var tid = String(b.id || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40).toUpperCase();
      var tph = normPhone_(b.phone);
      if (!tid || !tph) return json_({ok: false, error: 'nf'});
      if (!custLimit_('T' + tid)) return json_({ok: false, error: 'wait'});
      var tord = sweepDone_(), thit = null;
      for (var ti = 0; ti < tord.length; ti++) { var tfid = String(tord[ti].id || '').toUpperCase(); if ((tfid === tid || (tid.length === 6 && tfid.slice(-6) === tid)) && normPhone_(tord[ti].phone) === tph) { thit = tord[ti]; break; } }
      if (!thit) return json_({ok: false, error: 'nf'});
      return json_({ok: true, order: {id: thit.id, st: custStatus_(thit), tot: null, sec: String(thit.sec || '')}});
}
