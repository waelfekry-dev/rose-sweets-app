RoseApp.module('admin/adm-apk', function () {

function appCur(){try{return window.Native&&Native.appVer?Number(Native.appVer())||0:0}catch(e){return 0}}

async function admApk(){const b=$('aupb'),m=$('aupm');b.disabled=true;m.textContent='بيجيب بيانات آخر نسخة...';try{await refresh()}catch(e){}
b.disabled=false;apkFill();if(!APPMETA){m.textContent='مفيش اتصال بالنت دلوقتي. جرّب تاني.';return}
const cur=appCur();if(cur&&APPMETA.code<=cur&&!window._apk2){window._apk2=1;m.textContent='إنت على آخر نسخة (كود '+cur+'). اضغط تاني لو عايز تحمّلها من جديد.';return}
m.textContent='بيتحمّل التطبيق... لما يخلص اضغط تثبيت.';if(window.Native&&Native.installApk){try{Native.installApk(apkUrl())}catch(e){m.textContent='التحميل فشل. جرّب تاني.'}}else openUrl(apkUrl())}
return [appCur, admApk];
});
