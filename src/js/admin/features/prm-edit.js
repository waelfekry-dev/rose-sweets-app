RoseApp.module('admin/prm-edit', function () {

function prmEdit(i){var x=PRL[i];prmMsg('');PRE={idx:i,items:x.items.slice(),code:x.code,m:x.m||''};prmDraw()}
return [prmEdit];
});
