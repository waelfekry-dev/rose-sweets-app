/**
 * Minimal Apps Script runtime for tests: loads dist/Code.gs in a VM with the Google
 * services the app touches, backed by an in-memory property store.
 */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export function loadApp() {
  const code = fs.readFileSync(path.join(ROOT, 'dist/Code.gs'), 'utf8');
  const store = new Map();
  const bytes = v => (typeof v === 'string' ? Buffer.from(v, 'utf8') : Buffer.from(v));

  const Utilities = {
    Charset: { UTF_8: 'utf8' },
    DigestAlgorithm: { SHA_256: 'sha256' },
    base64EncodeWebSafe: x => bytes(x).toString('base64').replace(/\+/g, '-').replace(/\//g, '_'),
    base64Encode: x => bytes(x).toString('base64'),
    base64DecodeWebSafe: s => Buffer.from(String(s).replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'),
    base64Decode: s => Buffer.from(String(s), 'base64').toString('utf8'),
    computeDigest: (algo, s) => Array.from(crypto.createHash('sha256').update(bytes(s)).digest()),
    computeRsaSha256Signature: (s, pem) => Array.from(crypto.sign('sha256', Buffer.from(s, 'utf8'), pem)),
    getUuid: () => crypto.randomUUID(),
    newBlob: (data, name, type) => ({ data, name, type }),
    sleep: () => {},
  };

  const props = {
    getProperty: k => (store.has(k) ? store.get(k) : null),
    setProperty: (k, v) => { store.set(k, String(v)); },
    setProperties: o => { for (const [k, v] of Object.entries(o)) store.set(k, String(v)); },
    deleteProperty: k => { store.delete(k); },
    getProperties: () => Object.fromEntries(store),
  };

  const output = text => ({
    text,
    setMimeType() { return this; },
    getContent() { return this.text; },
    getContentText() { return this.text; },
  });

  const sandbox = {
    console,
    Utilities,
    PropertiesService: { getScriptProperties: () => props },
    ContentService: { createTextOutput: output, MimeType: { JSON: 'application/json' } },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    CacheService: { getScriptCache: () => ({ get: () => null, put() {}, remove() {} }) },
    ScriptApp: { getService: () => ({ getUrl: () => 'https://script.example.test/macros/s/demo/exec' }) },
    Session: { getActiveUser: () => ({ getEmail: () => 'owner@example.com' }) },
    MailApp: { sendEmail: () => ({}) },
    GmailApp: { sendEmail: () => ({}) },
    Logger: { log() {} },
    HtmlService: { createHtmlOutput: s => output(s) },
    SpreadsheetApp: {},
    UrlFetchApp: { fetch: () => ({ getResponseCode: () => 200, getContentText: () => '{}' }) },
    Drive: { Files: { create: () => ({ id: 'demo-file-id' }), update: () => ({}), get: () => ({}) } },
    DriveApp: { getFolderById: () => ({ createFile: () => ({ getId: () => 'demo-file-id' }) }) },
  };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: 'Code.gs' });
  sandbox.__run = src => vm.runInContext(src, sandbox);
  sandbox.__store = store;
  sandbox.__reset = () => store.clear();
  return sandbox;
}

/** Read the JSON body of a doPost response. */
export function body(res) {
  return JSON.parse(res.getContent());
}

export function post(app, payload) {
  const contents = JSON.stringify(payload);
  return app.doPost({ postData: { contents, length: contents.length }, parameter: {} });
}
