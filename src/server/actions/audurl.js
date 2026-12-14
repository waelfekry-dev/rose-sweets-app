/**
 * Action `audurl`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_audurl(b, sc, info) {
var au = String(b.url || '').trim(), dm = au.match(/^https:\/\/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]{10,})/) || au.match(/^https:\/\/drive\.google\.com\/(?:open|uc)\?(?:[^#]*&)?id=([A-Za-z0-9_-]{10,})/);
      if (dm) au = 'https://drive.google.com/uc?export=download&id=' + dm[1];
      if (!/^https:\/\/[^\s\/]+\/\S*$|^https:\/\/[^\s\/]+$/.test(au) || au.length > 600) return json_({ok: false, error: 'url'});
      var aur;
      try { aur = UrlFetchApp.fetch(au, {muteHttpExceptions: true, followRedirects: true}); } catch (e10) { return json_({ok: false, error: 'fetch'}); }
      if (aur.getResponseCode() !== 200) return json_({ok: false, error: 'fetch'});
      return json_(audStore_(aur.getContent()));
}
