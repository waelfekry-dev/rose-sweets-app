/** Static checks for one page module: structure, isolation and registration list. */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import * as acorn from 'acorn';
import { ROOT } from './gas.mjs';

export function checkModule(relFile, moduleId) {
  const src = fs.readFileSync(path.join(ROOT, relFile), 'utf8');
  const ast = acorn.parse(src, { ecmaVersion: 2022, sourceType: 'script' });
  if (ast.body.length !== 1) throw new Error(`${relFile}: expected exactly one top-level statement, found ${ast.body.length}`);
  const stmt = ast.body[0];
  if (stmt.type !== 'ExpressionStatement' || stmt.expression.type !== 'CallExpression') throw new Error(`${relFile}: top level must be a RoseApp.module(...) call`);
  const call = stmt.expression;
  if (call.callee.type !== 'MemberExpression' || call.callee.object.name !== 'RoseApp' || call.callee.property.name !== 'module') throw new Error(`${relFile}: top level must call RoseApp.module`);
  if (call.arguments[0].value !== moduleId) throw new Error(`${relFile}: module id is ${call.arguments[0].value}, expected ${moduleId}`);
  const factory = call.arguments[1];
  if (factory.type !== 'FunctionExpression') throw new Error(`${relFile}: second argument must be a function`);
  const declared = [];
  const others = [];
  for (const node of factory.body.body) {
    if (node.type === 'FunctionDeclaration') declared.push(node.id.name);
    else others.push(node);
  }
  if (others.length !== 1 || others[0].type !== 'ReturnStatement') throw new Error(`${relFile}: the module may only declare functions and return them (found ${others.map(o => o.type).join(', ')})`);
  const returned = others[0].argument.elements.map(e => e.name);
  if (JSON.stringify(declared) !== JSON.stringify(returned)) throw new Error(`${relFile}: returned [${returned}] does not match declared [${declared}]`);
  return { moduleId, functions: declared };
}

/** Load registry + shared + every feature module of a page (state is not loaded: it needs a DOM). */
export function loadPageModules(page) {
  const dir = path.join(ROOT, 'src/js', page);
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
  const files = manifest.scripts.filter(f => f !== '90-state.js');
  const sandbox = { console };
  vm.createContext(sandbox);
  sandbox.window = sandbox;
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), sandbox, { filename: f });
  return { app: sandbox.window.RoseApp, files, manifest };
}

/** Handler names the page markup calls. */
export function markupHandlers(page) {
  const html = fs.readFileSync(path.join(ROOT, `src/html/${page}.html`), 'utf8');
  const names = new Set();
  const attr = /on[a-z]+\s*=\s*"([^"]*)"/g;
  let m;
  while ((m = attr.exec(html))) {
    const call = /([A-Za-z_$][\w$]*)\s*\(/g;
    let c;
    while ((c = call.exec(m[1]))) names.add(c[1]);
  }
  return names;
}

/** Every function name the page defines anywhere (modules, state, window assignments, nested). */
export function definedFunctions(page) {
  const dir = path.join(ROOT, `src/js/${page}`);
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
  const out = new Set();
  for (const f of manifest.scripts) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    for (const m of src.matchAll(/function\s+([A-Za-z_$][\w$]*)\s*\(/g)) out.add(m[1]);
    for (const m of src.matchAll(/window\.([A-Za-z_$][\w$]*)\s*=/g)) out.add(m[1]);
  }
  return out;
}

/** JavaScript syntax and DOM names that can appear inside an inline handler but are not app actions. */
export const NOT_ACTIONS = new Set([
  'if', 'else', 'for', 'while', 'return', 'function', 'typeof', 'new', 'void', 'delete', 'in', 'of', 'this',
  'event', 'document', 'window', 'console', 'String', 'Number', 'Boolean', 'Object', 'Array', 'JSON', 'Math',
  'Date', 'Promise', 'RegExp', 'Error', 'parseInt', 'parseFloat', 'isNaN', 'isFinite', 'encodeURIComponent',
  'decodeURIComponent', 'setTimeout', 'setInterval', 'clearTimeout', 'clearInterval', 'localStorage',
  'sessionStorage', 'navigator', 'location', 'history', 'fetch', 'alert', 'confirm', 'prompt',
  'getElementById', 'querySelector', 'click', 'focus', 'blur', 'submit', 'preventDefault',
  'stopPropagation', 'stopImmediatePropagation', 'requestAnimationFrame', 'structuredClone', 'Uint8Array',
  'Blob', 'File', 'FileReader', 'URL', 'Image', 'Audio', 'Notification', 'Native', 'Intl', 'BigInt',
  'Symbol', 'Map', 'Set', 'eval', 'escape', 'unescape', 'decodeURI', 'encodeURI', 'open', 'close', 'print',
  'postMessage', 'scrollTo', 'scrollIntoView', 'execCommand', 'createElement', 'appendChild', 'classList',
  'target', 'value', 'checked', 'style', 'dataset', 'innerHTML', 'textContent', 'remove', 'add', 'has',
]);
