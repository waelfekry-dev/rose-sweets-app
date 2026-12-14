/**
 * Action `imgb64`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_imgb64(b, sc, info) {
var ifid = String(b.id || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60);
      if (!ifid) return json_({ok: false, error: 'id'});
      try { var ifb = DriveApp.getFileById(ifid).getBlob(); return json_({ok: true, b64: Utilities.base64Encode(ifb.getBytes())}); } catch (e1) {}
      try { var ir = UrlFetchApp.fetch('https://lh3.googleusercontent.com/d/' + ifid + '=w900', {muteHttpExceptions: true, followRedirects: true}); if (ir.getResponseCode() === 200) { var ibl = ir.getBlob(); if (String(ibl.getContentType()).indexOf('image/') === 0 && ibl.getBytes().length > 1000) return json_({ok: true, b64: Utilities.base64Encode(ibl.getBytes())}); } } catch (e2) {}
      return json_({ok: false, error: 'img'});
}
