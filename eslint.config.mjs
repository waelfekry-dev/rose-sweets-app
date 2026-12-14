import globals from 'globals';

const gas = {
  PropertiesService: 'readonly', ContentService: 'readonly', Drive: 'readonly', DriveApp: 'readonly',
  Utilities: 'readonly', CacheService: 'readonly', LockService: 'readonly', UrlFetchApp: 'readonly',
  MailApp: 'readonly', GmailApp: 'readonly', ScriptApp: 'readonly', Session: 'readonly', Logger: 'readonly',
  HtmlService: 'readonly', SpreadsheetApp: 'readonly', console: 'readonly',
};

// src/js and src/server are slices of one flat Apps Script / browser scope, so a
// per-file no-undef check would report every cross-module call. The real program is
// checked instead: the build must parse, and the test suite loads the built bundle.
const core = {
  'no-undef': 'off',
  'no-dupe-args': 'error',
  'no-dupe-keys': 'error',
  'no-func-assign': 'error',
  'no-obj-calls': 'error',
  'no-unsafe-negation': 'error',
  'valid-typeof': 'error',
  'no-unexpected-multiline': 'error',
  'no-async-promise-executor': 'error',
  'no-unsafe-optional-chaining': 'error',
};

export default [
  { ignores: ['dist/**', 'node_modules/**'] },
  {
    files: ['src/js/**/*.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'script', globals: { ...globals.browser } },
    rules: core,
  },
  {
    files: ['src/server/**/*.js'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'script', globals: { ...gas } },
    rules: core,
  },
  {
    // The state file is generated verbatim from the single-file Apps Script source; its label
    // maps carry a couple of duplicate keys from the original file. Nothing new goes in here.
    files: ['src/js/*/90-state.js'],
    rules: { 'no-dupe-keys': 'off', 'no-unexpected-multiline': 'off' },
  },
  {
    files: ['tests/**/*.mjs', 'scripts/**/*.mjs', 'build.mjs'],
    languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: { ...globals.node } },
    rules: core,
  },
];
