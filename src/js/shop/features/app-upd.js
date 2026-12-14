RoseApp.module('shop/app-upd', function () {

async function appUpd(){if(window.__IOS){swToast('إنت شغال من المتصفح على الآيفون، مفيش تحديث مطلوب.');return 'ios'}swToast('بيتحقق من التحديث...');try{await refresh()}catch(e){}
if(APPMETA&&appCur()&&APPMETA.code>appCur()){swToast('فيه نسخة جديدة من التطبيق نفسه. هتتحمل دلوقتي وتظهرلك شاشة تثبيت، اضغط تثبيت.');setTimeout(getApk,1500);return 'apk'}
if(window.Native&&Native.uiRefresh){const r=await new Promise(function(res){var id='r'+(++seq);pend[id]=function(x){try{res(JSON.parse(x))}catch(e){res({e:'err'})}};Native.uiRefresh(id);setTimeout(function(){if(pend[id]){delete pend[id];res({e:'net'})}},30000)});
if(r&&r.ok&&r.changed){swToast('اتحدّث ✅ السلة هتفضل زي ما هي');cartKeep();setTimeout(function(){swReload()},700);return 'ui'}else if(r&&r.ok){swToast('المنيو والتطبيق على آخر نسخة ✅');return 'cur'}else swToast('مفيش اتصال بالنت دلوقتي. جرّب تاني.');return 'net'}
swToast('أنت على آخر نسخة')}
return [appUpd];
});
