/**
 * Action `order`.
 * Router: src/server/75-api-post.js (dispatch table).
 */
function act_order(b, sc, info) {
if (!tokenInfo_(String(b.token || b.tok || '')) && !appGuestOn_()) return json_({ok: false, error: 'login'}); var pr0 = placeOrder_(b); if (pr0 && pr0.ok && !pr0.dup) { try { pushNotify_(false, (b.src === 'wa' ? 'طلب جديد من الواتساب: ' : '') + (pr0.pm === 'now' ? 'طلب جديد: تحويل مسجل، في انتظار تأكيدك' : pr0.pm === 'cod' ? 'طلب جديد (عند الاستلام)' : 'طلب جديد')); } catch (e3) {} } return json_(pr0);
}
