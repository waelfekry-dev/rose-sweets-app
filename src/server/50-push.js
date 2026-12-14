/**
 * Push notifications.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */


// ---------- push alerts (generic text only, never customer data). Credential lives only in Script Properties ----------
var PUSH_MAX = 20;

function b64u_(x) { return Utilities.base64EncodeWebSafe(x).replace(/=+$/, ''); }

function fcmAccess_() {
  var p = props_(), em = p.getProperty('FCM_EMAIL'), kb = p.getProperty('FCM_KEY');
  if (!em || !kb) return null;
  var cache = CacheService.getScriptCache(), c = cache.get('FCMAT');
  if (c) return c;
  var t = Math.floor(now_() / 1000);
  var inp = b64u_(JSON.stringify({alg: 'RS256', typ: 'JWT'})) + '.' + b64u_(JSON.stringify({iss: em, scope: 'https://www.googleapis.com/auth/firebase.messaging', aud: 'https://oauth2.googleapis.com/token', iat: t, exp: t + 3000}));
  var pem = '-----BEGIN PRIVATE KEY-----\n' + kb.replace(/\s+/g, '').replace(/(.{64})/g, '$1\n') + '\n-----END PRIVATE KEY-----\n';
  var sig = Utilities.computeRsaSha256Signature(inp, pem);
  var r = UrlFetchApp.fetch('https://oauth2.googleapis.com/token', {method: 'post', muteHttpExceptions: true, payload: {grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: inp + '.' + b64u_(sig)}});
  if (r.getResponseCode() !== 200) return null;
  var at = JSON.parse(r.getContentText()).access_token;
  if (at) cache.put('FCMAT', at, 3000);
  return at || null;
}

function pushList_() { return getJson_('PUSH', []); }

/** keep only devices whose owner/staff login is still valid */
function pushLive_() {
  var live = {}, n = now_();
  getJson_('TOKENS', []).forEach(function (x) { if (x.exp > n) live[x.h] = 1; });
  var all = pushList_(), keep = all.filter(function (d) { return live[d.h]; });
  if (keep.length !== all.length) setJson_('PUSH', keep);
  return keep;
}

function pushNotify_(testMode, msg) {
  var out = {sent: 0, fail: 0, cred: false};
  try {
    var devs = pushLive_();
    if (!devs.length) return out;
    var pid = props_().getProperty('FCM_PROJECT'), at = fcmAccess_();
    if (!pid || !at) return out;
    out.cred = true;
    var dead = {};
    devs.forEach(function (d) {
      try {
        var r = UrlFetchApp.fetch('https://fcm.googleapis.com/v1/projects/' + pid + '/messages:send', {method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: {Authorization: 'Bearer ' + at},
          payload: JSON.stringify({message: {token: d.f, data: {title: 'Rose Sweets', body: String(testMode ? 'تجربة التنبيه' : (msg || 'طلب جديد'))}, android: {priority: 'HIGH'}}})});
        var cd = r.getResponseCode();
        if (cd === 200) out.sent++; else { out.fail++; if (cd === 404 || cd === 400) dead[d.f] = 1; }
      } catch (e2) { out.fail++; }
    });
    if (Object.keys(dead).length) setJson_('PUSH', pushList_().filter(function (d) { return !dead[d.f]; }));
  } catch (e) { out.fail++; }
  return out;
}

function fcmSend_(msg) {
  var pid = props_().getProperty('FCM_PROJECT'), at = fcmAccess_();
  if (!pid || !at) return {ok: false, cred: false};
  var r = UrlFetchApp.fetch('https://fcm.googleapis.com/v1/projects/' + pid + '/messages:send', {method: 'post', contentType: 'application/json', muteHttpExceptions: true, headers: {Authorization: 'Bearer ' + at}, payload: JSON.stringify({message: msg})});
  return {ok: r.getResponseCode() === 200, code: r.getResponseCode(), cred: true};
}

function custPush_(token, body) {
  return fcmSend_({token: token, notification: {title: 'Rose Sweets', body: body}, data: {k: 'c'}, android: {priority: 'HIGH', notification: {channel_id: 'cust'}}});
}

function topicPush_(topic, title, body) {
  return fcmSend_({topic: topic, notification: {title: String(title || 'Rose Sweets').slice(0, 60), body: String(body || '').slice(0, 200) || 'عرض جديد'}, data: {k: 'c'}, android: {priority: 'HIGH', notification: {channel_id: 'cust'}}});
}
