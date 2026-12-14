RoseApp.module('admin/cod-add', function () {

function codAdd(){if(CODL.length>=20){$('codmsg').textContent='الحد الأقصى 20 كود.';return}CODL.push({c:'',pct:10,exp:0});codDraw()}
return [codAdd];
});
