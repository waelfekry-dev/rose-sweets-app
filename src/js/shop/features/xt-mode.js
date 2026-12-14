RoseApp.module('shop/xt-mode', function () {

function xtMode(el,v){var rs=el.parentNode.querySelectorAll('input[name=xt_m]');var r=rs[v];if(r){r.checked=true;r.onchange&&r.onchange.call(r)}}
return [xtMode];
});
