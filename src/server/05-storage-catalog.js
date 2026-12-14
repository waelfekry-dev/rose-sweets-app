/**
 * Chunked catalog storage.
 * Generated from the single-file Apps Script source; each file is a slice of the same project.
 */


var CHUNK = 8000, MAX_CATALOG = 250000;

function writeCatalog_(obj) {
  var str = JSON.stringify(obj), p = props_(), n = Math.ceil(str.length / CHUNK) || 1, old = Number(p.getProperty('CAT_N') || 0);
  var o = {};
  for (var i = 0; i < n; i++) o['CAT_' + i] = str.substr(i * CHUNK, CHUNK);
  o.CAT_N = String(n);
  p.setProperties(o);
  for (var j = n; j < old; j++) p.deleteProperty('CAT_' + j);
}

function readCatalog_() {
  var p = props_(), n = Number(p.getProperty('CAT_N') || 0), str = '';
  for (var i = 0; i < n; i++) str += p.getProperty('CAT_' + i) || '';
  return str || JSON.stringify({items: []});
}
