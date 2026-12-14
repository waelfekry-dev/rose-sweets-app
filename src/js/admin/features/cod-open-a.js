RoseApp.module('admin/cod-open-a', function () {

async function codOpenA(){page('codm');var m=$('codmsg');m.textContent='جاري التحميل...';$('codl').innerHTML='';var r=await apiPost({action:'codelist',token:tok()});if(r&&r.ok&&Array.isArray(r.list)){CODL=r.list;m.textContent='';codDraw()}else{CODL=[];codDraw();m.textContent='ماقدرناش نحمّل الأكواد. دخول المدير الكامل مطلوب.'}}
return [codOpenA];
});
