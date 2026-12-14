RoseApp.module('admin/ad-toggle', function () {

async function adToggle(i){var list=ADS.slice();if(!list[i])return;list[i].pub=!list[i].pub;var r=await apiPost({action:'adset',token:tok(),items:list});var m=$('ad_msg');if(r&&r.ok){ADS=Array.isArray(r.list)?r.list:list;adList();m.style.color='#0a7';m.textContent=ADS[i]&&ADS[i].pub?'الإعلان اتنشر.':'الإعلان رجع مسودة.'}else{m.style.color='#a00';m.textContent='ماقدرناش نغيّر الحالة. جرّب تاني'}}
return [adToggle];
});
