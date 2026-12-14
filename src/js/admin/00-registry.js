/**
 * admin page registry.
 *
 * The page markup calls plain global functions (onclick="cartOpen()"). Every one of them is
 * registered here by the module that owns it, so a module never reaches into another module's
 * internals. This is the only shared plumbing on the page.
 */
var RoseApp = {
  page: 'admin',
  actions: {},
  modules: {},
  /** Register one action under its own function name (the name the markup calls). */
  action: function (fn) { RoseApp.actions[fn.name] = fn; window[fn.name] = fn; return fn; },
  /** Register a module: its factory returns the functions the module owns. */
  module: function (id, factory) {
    var fns = factory();
    RoseApp.modules[id] = fns.map(function (f) { return f.name; });
    for (var i = 0; i < fns.length; i++) RoseApp.action(fns[i]);
    return fns;
  }
};
