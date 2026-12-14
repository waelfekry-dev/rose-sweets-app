RoseApp.module('admin/ad-save', function () {

async function adSave(pub){var m=$('ad_msg');m.style.color='';
if(!AD.itemId){m.style.color='#a00';m.textContent='اختار الصنف الأول.';return}
if(!String(AD.t||'').trim()){m.style.color='#a00';m.textContent='اكتب عنوان الإعلان.';return}
var it=adItem(AD.itemId);var list=ADS.slice();
var rec={id:AD.id||('ad'+Date.now().toString(36)),itemId:AD.itemId,t:String(AD.t).trim().slice(0,60),sub:String(AD.sub||'').trim().slice(0,40),k:(AD.k==='a'?'a':'o'),p1:(AD.p1||null),p2:(AD.p2||null),img:AD.img||'',pub:!!pub};
if(!rec.img&&it&&it.photos&&it.photos[0])rec.img=it.photos[0];
var at=-1;list.forEach(function(x,i){if(x&&x.id===rec.id)at=i});
if(at<0){if(list.length>=20){m.style.color='#a00';m.textContent='أقصى عدد إعلانات 20. امسح واحد الأول.';return}list.push(rec)}else list[at]=rec;
m.textContent='بيتحفظ...';
var r=await apiPost({action:'adset',token:tok(),items:list});
if(r&&r.ok){ADS=Array.isArray(r.list)?r.list:list;AD.id=rec.id;AD.pub=rec.pub;adList();m.style.color='#0a7';m.textContent=pub?'الإعلان اتنشر. هيظهر في البانر أول ما العميل يفتح التطبيق.':'اتحفظ كمسودة — مش هيظهر للعملاء.'}
else{m.style.color='#a00';m.textContent=(r&&r.error==='auth')?'انتهت صلاحية الدخول. ارجع وادخل تاني':'ماقدرناش نحفظ. جرّب تاني'}}
return [adSave];
});
