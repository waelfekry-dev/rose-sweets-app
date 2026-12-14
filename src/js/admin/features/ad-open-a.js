RoseApp.module('admin/ad-open-a', function () {

function adOpenA(){page('adm');adFill();adReset();var m=$('ad_msg');m.style.color='';m.textContent='جاري التحميل...';$('ad_list').innerHTML='';
apiPost({action:'adlist',token:tok()}).then(function(r){if(r&&r.ok&&Array.isArray(r.list)){ADS=r.list;m.textContent=''}else{ADS=[];m.textContent='ماقدرناش نحمّل الإعلانات. دخول المدير الكامل مطلوب.'}adList()}).catch(function(){ADS=[];m.textContent='ماقدرناش نحمّل الإعلانات.';adList()})}
return [adOpenA];
});
