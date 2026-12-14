RoseApp.module('admin/ad-del', function () {

async function adDel(i){if(!confirm('تمسح الإعلان ده؟'))return;var list=ADS.slice();list.splice(i,1);var r=await apiPost({action:'adset',token:tok(),items:list});var m=$('ad_msg');if(r&&r.ok){ADS=Array.isArray(r.list)?r.list:list;adList();m.style.color='#0a7';m.textContent='الإعلان اتمسح.'}else{m.style.color='#a00';m.textContent='ماقدرناش نمسح. جرّب تاني'}}
return [adDel];
});
