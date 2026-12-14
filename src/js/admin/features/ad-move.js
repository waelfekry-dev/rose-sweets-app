RoseApp.module('admin/ad-move', function () {

async function adMove(i,dir){var j=i+dir;if(!ADS[i]||j<0||j>=ADS.length)return;var list=ADS.slice();var t=list[i];list[i]=list[j];list[j]=t;var r=await apiPost({action:'adset',token:tok(),items:list});var m=$('ad_msg');if(r&&r.ok){ADS=Array.isArray(r.list)?r.list:list;adList();m.style.color='#0a7';m.textContent='اتغير الترتيب.'}else{m.style.color='#a00';m.textContent='ماقدرناش نغير الترتيب. جرّب تاني'}}
return [adMove];
});
