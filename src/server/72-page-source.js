/**
 * Page source helpers used by the GET endpoint.
 */

function pageSrc_(which) { return which === 'admin' ? PAGE_ADMIN_ : PAGE_SHOP_; }


// ===== Usage counter (added 2026-12-08): one silent ping per app open, aggregated per app =====
// Storage: one script property per app (CNT_<app>), so each stays small and a problem in one app
// can never affect the shop's own data (catalog, orders, tokens live under their own keys).
var CNT_DAYS = 31, CNT_DEVCAP = 400, CNT_KEEPDAYS = 45;

var CNT_APPS = ['awdati', 'tv', 'slides', 'sweets'];


// ---------- developer page: per-app logo override (image on Drive, only the link is stored) ----------
var LOGO_MAX = 40000, LOGO_MAX_BYTES = 30000;


"";
