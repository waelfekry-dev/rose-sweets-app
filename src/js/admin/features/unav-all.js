RoseApp.module('admin/unav-all', function () {

function unavAll(){var cs=[].slice.call(document.querySelectorAll('#unavlist input[type=checkbox]'));var all=cs.length&&cs.every(function(c){return c.checked});cs.forEach(function(c){c.checked=!all});unavCount()}
return [unavAll];
});
