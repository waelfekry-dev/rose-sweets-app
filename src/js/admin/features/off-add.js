RoseApp.module('admin/off-add', function () {

function offAdd(){if(OFFL.length>=10){$('offmsg').textContent='الحد الأقصى 10 عروض.';return}OFFL.push({id:'',t:'',x:'',exp:0});offDraw()}
return [offAdd];
});
