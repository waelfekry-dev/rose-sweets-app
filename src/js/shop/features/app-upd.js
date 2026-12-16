RoseApp.module('shop/app-upd', function () {

async function appUpd(){if(window.__IOS)return 'ios';let ok=false;try{ok=await refresh()}catch(e){}
if(APPMETA&&appCur()&&APPMETA.code>appCur()){setTimeout(getApk,1500);return 'apk'}
if(window.Native&&Native.uiRefresh){const r=await new Promise(function(res){var id='r'+(++seq);pend[id]=function(x){try{res(JSON.parse(x))}catch(e){res({e:'err'})}};Native.uiRefresh(id);setTimeout(function(){if(pend[id]){delete pend[id];res({e:'net'})}},30000)});
if(r&&r.ok&&r.changed){cartKeep();setTimeout(function(){swReload()},700);return 'ui'}else if(r&&r.ok)return 'cur';return 'net'}
return ok?'cur':'net'}
return [appUpd];
});
