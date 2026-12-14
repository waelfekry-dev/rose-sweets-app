/**
 * Action `courieradd`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_courieradd(b, sc, info) {
if (sc !== 'full') return json_({ok: false, error: 'scope'});
      var dname = String(b.name || '').replace(/\s+/g, ' ').trim().slice(0, 30);
      if (dname.length < 2) return json_({ok: false, error: 'name'});
      var dph = normPhone_(String(b.phone || ''));
      var dl = couriers_(), dcode = String(b.code || '').replace(/[^0-9]/g, '');
      if (dcode && (dcode.length < 4 || dcode.length > 8)) return json_({ok: false, error: 'code'});
      if (!dcode) { do { dcode = String(Math.floor(100000 + Math.random() * 900000)); } while (!courierCodeFree_(dl, dcode)); }
      if (!courierCodeFree_(dl, dcode)) return json_({ok: false, error: 'codeused'});
      var dc = {id: 'd' + now_().toString(36) + Math.floor(Math.random() * 46656).toString(36), name: dname, phone: dph, code: dcode, on: true, t: now_()};
      dl.push(dc); saveCouriers_(dl);
      return json_({ok: true, courier: {id: dc.id, name: dc.name, phone: dc.phone, code: dc.code, on: true}});
}
