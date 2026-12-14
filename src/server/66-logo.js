/**
 * Logo upload and storage.
 */

function logoApp_(k) {
  var s = String(k || '').trim();
  if (!s) return '';
  var m = {'أدواتي': 'awdati', 'ادواتي': 'awdati', 'awdati': 'awdati', 'تلفزيون': 'tv', 'tv': 'tv', 'عرض تقديمي': 'slides', 'slides': 'slides'};
  return m[s] || m[s.toLowerCase()] || '';
}

function logoGet_(b) {
  var app = logoApp_(b && b.app);
  if (!app) return {ok: false, error: 'app'};
  var rec = getJson_('LOGO_' + app, null);
  return {ok: true, app: app, src: (rec && rec.src) ? String(rec.src) : ''};
}

function logoSet_(b) {
  var app = logoApp_(b && b.app);
  if (!app) return {ok: false, error: 'app'};
  var src = typeof b.src === 'string' ? b.src.trim() : '';
  var cur = getJson_('LOGO_' + app, null);
  if (!src) {
    if (cur && cur.id) { try { Drive.Files.remove(cur.id); } catch (e1) {} }
    props_().deleteProperty('LOGO_' + app);
    return {ok: true, app: app, src: '', reset: true};
  }
  if (/^https:\/\/[^\s"']{8,400}$/.test(src)) {
    if (cur && cur.id) { try { Drive.Files.remove(cur.id); } catch (e2) {} }
    setJson_('LOGO_' + app, {src: src, at: now_(), bytes: 0, mime: 'link'});
    return {ok: true, app: app, src: src};
  }
  var mm = src.match(/^data:(image\/(?:jpeg|png));base64,([A-Za-z0-9+\/=]+)$/);
  if (!mm) return {ok: false, error: 'src'};
  if (mm[2].length > LOGO_MAX) return {ok: false, error: 'size', max: LOGO_MAX};
  var bytes = Utilities.base64Decode(mm[2]);
  if (bytes.length > LOGO_MAX_BYTES) return {ok: false, error: 'size', max: LOGO_MAX_BYTES};
  var mt = mm[1];
  if (mt === 'image/jpeg' && !(bytes.length > 3 && bytes[0] === -1 && bytes[1] === -40 && bytes[2] === -1)) return {ok: false, error: 'type'};
  if (mt === 'image/png' && !(bytes.length > 8 && bytes[0] === -119 && bytes[1] === 80)) return {ok: false, error: 'type'};
  var blob = Utilities.newBlob(bytes, mt, 'logo-' + app + (mt === 'image/png' ? '.png' : '.jpg'));
  var file = Drive.Files.create({name: blob.getName(), mimeType: mt, parents: [props_().getProperty('FOLDER_ID')]}, blob);
  Drive.Permissions.create({role: 'reader', type: 'anyone'}, file.id);
  if (cur && cur.id && cur.id !== file.id) { try { Drive.Files.remove(cur.id); } catch (e3) {} }
  var url = 'https://drive.google.com/thumbnail?id=' + file.id + '&sz=w256';
  setJson_('LOGO_' + app, {id: file.id, src: url, at: now_(), bytes: bytes.length, mime: mt});
  return {ok: true, app: app, src: url, bytes: bytes.length};
}
