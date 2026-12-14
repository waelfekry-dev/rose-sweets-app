/**
 * Constants, script properties and JSON helpers.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */
/**
 * Sweets shop catalog backend: Google Apps Script web app, runs in the shop owner's own Google account.
 *
 * Security model
 *  - Public: only GET (read the catalog JSON). Nothing secret is ever returned by GET.
 *  - Owner writes need a DEVICE TOKEN (about 240 random bits). The app never contains an admin secret.
 *  - A device is paired with a one-time pairing code that only someone signed in to the owner's Google account
 *    can create (run createPairingCode() in the script editor). A code lives 10 minutes, works once, and
 *    is invalidated after 5 wrong tries. Only SHA-256 hashes of codes and tokens are stored.
 *  - Optional owner password: stored only as a salted scrypt verifier (N=2^17,r=8,p=1, @noble/hashes, bundled below).
 *    Wrong guesses back off globally (5s doubling to 5min); the backoff never blocks existing device tokens or pairing.
 *  - Tokens expire after 30 days (fixed, no renewal), at most 5 devices, revokeAll() wipes them. Lost phone or forgotten pairing:
 *    run revokeAll() / createPairingCode() again from the owner's Google account.
 *  - Because tokens are high-entropy there is no lockout on token checks, so strangers can't lock the owner out.
 *
 * Setup (owner's Google account): paste this file in a new Apps Script project, run setup() once and approve
 * the narrow Drive scope (drive.file, see appsscript.json; needs the Drive advanced service v3), then Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
 * Put the /exec URL into SHOP.apiUrl in the app.
 *
 * API: GET ?action=catalog -> {items:[...]}.  POST body is JSON sent as text/plain (no CORS preflight):
 *   {action:'pair',code} -> {ok,token} | {action:'auth',token} | {action:'logout',token}
 *   {action:'order',id,name,phone,note,loc?:{lat,lng,acc,t},prev?,lines:[{id,q}]} (public, validated, rate limited) -> {ok,id}
 *   customer own order: {action:'myorder',id,sec} | {action:'ordermod',id,sec,op:'edit'|'cancel',rv,name,phone,note,lines}; owner: {action:'orderprep',token,id,on}
 *   owner: {action:'orders',token} | {action:'orderdone',token,id,done} | {action:'orderdel',token,id}   (v12: the read-only staff token may call orderdone with done:true only, on a non-cancelled order)
 *   {action:'save',token,items} | {action:'upload',token,name,data(base64 JPEG)} -> {ok,url}
 */
var MAX_ITEMS = 200, MAX_PHOTOS = 12, MAX_BODY = 1200000, MAX_IMG_BYTES = 700000, MAX_TOTAL_PHOTOS = 600;

var TOKEN_DAYS = 30, MAX_DEVICES = 5, MAX_ORDER_DEVICES = 3, CODE_MINUTES = 10, CODE_TRIES = 5;

var ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';


function props_() { return PropertiesService.getScriptProperties(); }

function now_() { return new Date().getTime(); }

function hash_(s) {
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8));
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function getJson_(k, d) { var v = props_().getProperty(k); try { return v ? JSON.parse(v) : d; } catch (e) { return d; } }

function setJson_(k, v) { props_().setProperty(k, JSON.stringify(v)); }


function setup() {
  var p = props_();
  if (!p.getProperty('FOLDER_ID')) {
    p.setProperty('FOLDER_ID', Drive.Files.create({name: 'Sweets app photos', mimeType: 'application/vnd.google-apps.folder'}).id);
  }
  if (!p.getProperty('CAT_N')) writeCatalog_({items: []});
}
