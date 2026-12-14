RoseApp.module('admin/off-open-a', function () {

async function offOpenA(){page('offm');try{admOffersList()}catch(e){};var m=$('offmsg');m.textContent='جاري التحميل...';$('offl').innerHTML='';var r=await apiPost({action:'offerlist',token:tok()});if(r&&r.ok&&Array.isArray(r.list)){OFFL=r.list;m.textContent='';offDraw()}else{OFFL=[];offDraw();m.textContent='ماقدرناش نحمّل العروض. دخول المدير الكامل مطلوب.'}}
return [offOpenA];
});
