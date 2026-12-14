/**
 * Public GET endpoint.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */

function doGet(e) {
  try { if (e && e.parameter && e.parameter.pv) { var __t0 = String(props_().getProperty(PV_TOK_) || ''); __PV_OK_ = !!__t0 && String(e.parameter.pv) === __t0; } } catch (x0) {}
  try {
    if (e && e.parameter && e.parameter.action === 'bkstat') {
      var o9 = { ok: true };
      try {
        var p9 = props_();
        o9.day = bkDay_();
        o9.lastDay = p9.getProperty(BK_LAST_) || '';
        o9.today = o9.lastDay === o9.day;
        var fid9 = p9.getProperty('BK_LAST_ID');
        if (fid9) { var f9 = Drive.Files.get(fid9, { fields: 'id,name,size,createdTime' }); o9.file = { name: f9.name, size: Number(f9.size || 0), at: String(f9.createdTime || '') }; }
        var er9 = p9.getProperty(BK_ERR_) || '[]'; try { o9.errs = (JSON.parse(er9) || []).length; } catch (e9) { o9.errs = -1; }
        o9.folder = !!p9.getProperty('BK_FOLDER_ID'); o9.errLast = (function(){ try { var a = JSON.parse(p9.getProperty('BK_ERRLOG') || '[]'); return a.length ? a[a.length-1] : null; } catch (e) { return null; } })();
      } catch (x9) { o9.err = String(x9); }
      return json_(o9);
    }
  } catch (x7) {}
  bkMaybe_();
  try { if (e && e.parameter && e.parameter.go) { __GO_ = String(e.parameter.go).replace(/[^A-Za-z0-9_-]/g, ''); } } catch (x) {}
  if (e && e.parameter && e.parameter.cb && e.parameter.q) {
    var cb_ = String(e.parameter.cb).replace(/[^A-Za-z0-9_.]/g, '');
    var body_ = null;
    try { body_ = JSON.parse(e.parameter.q); } catch (x) { body_ = null; }
    var out_ = body_ ? drvApi(body_) : doGet({parameter: {}}).getContent();
    return ContentService.createTextOutput(cb_ + '(' + out_ + ')').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  if (e && e.parameter && (e.parameter.page === 'shopsrc' || e.parameter.page === 'adminsrc')) return ContentService.createTextOutput(pageSrc_(e.parameter.page === 'adminsrc' ? 'admin' : 'shop')).setMimeType(ContentService.MimeType.TEXT); // v54: raw page source for the legacy link proxy
  if (e && e.parameter && e.parameter.page === 'driver') return HtmlService.createHtmlOutputFromFile('driver').setTitle('Rose Delivery').addMetaTag('viewport', 'width=device-width, initial-scale=1');
  try { ensureBackup_(); } catch (e3) {}
  if (e && e.parameter && (e.parameter.page === 'admin' || e.parameter.page === 'shop')) return pageOut_(e.parameter.page, e.parameter.from); // v15: browser copies of the shop and admin pages
  var s = __PV_OK_ ? draftOrLive_() : readCatalog_();
  try { var j = JSON.parse(s); var am = appMeta_(); if (am) j.app = am; j.v = siteVer_(); j.drv = DRV_BUILD_; j.st = DRV_STATIC_; var py = payInfo_(); if (py) j.pay = py; var si = shopInfo_(); if (si) j.shop = si; var an = annGet_(); if (an) j.ann = an; j.social = socialList_(); var ofl = offersLive_(); if (ofl.length) j.offers = ofl; var aud0 = getJson_('AUD', {}); if (aud0 && aud0.fid) j.aud = {v: aud0.v, m: aud0.m}; var lyc = loyCfg_(); if (lyc.on && lyc.rx && lyc.ry) j.loy = {ppo: lyc.ppo, rx: lyc.rx, ry: lyc.ry}; j.setup = !!getJson_('SHOPSETUP', null); s = JSON.stringify(j); } catch (x) {}
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.JSON);
}
