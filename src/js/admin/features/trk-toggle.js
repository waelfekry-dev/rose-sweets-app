RoseApp.module('admin/trk-toggle', function () {

async function trkToggle(id){if(TRK.id===id){await trkStop();ordOpen();return}if(TRK.id)await trkStop();
if(!navigator.geolocation&&!(window.Native&&Native.trkStart)){$('ordmsg').textContent='الموبايل ده مش بيدعم تحديد الموقع';return}
const r=await apiPost({action:'trkstart',token:tok()||stok(),id});
if(!r||!r.ok){$('ordmsg').textContent=r&&r.error==='auth'?'انتهت صلاحية الدخول':r&&r.error==='closed'?'الطلب لازم يكون «خرج للتوصيل» الأول':'مقدرتش أبدأ البث — لو الطلب مش مربوط بحسابك ابلّغ المدير. جرّب تاني';return}
TRK.id=id;TRK.n=0;TRK.last=0;TRK.t0=Date.now();trkUi('بيدوّر على موقعك...');
if(window.Native&&Native.trkStart){const nr=await new Promise(function(res){var i2='r'+(++seq);pend[i2]=function(x){try{res(JSON.parse(x))}catch(e){res({e:'err'})}};Native.trkStart(i2,JSON.stringify({exec:SHOP.apiUrl,token:tok()||stok(),id:id}));setTimeout(function(){if(pend[i2]){delete pend[i2];res({e:'timeout'})}},60000)});
if(!nr||!nr.ok){TRK.id='';trkUi('');try{await apiPost({action:'trkstop',token:tok()||stok(),id})}catch(e){}$('ordmsg').textContent=nr&&nr.e==='denied'?'لازم تسمح للتطبيق بالموقع عشان البث يشتغل':'مقدرتش أشغّل بث الموقع';ordOpen();return}
TRK.nat=1;trkNatPoll();TRK.pi=setInterval(trkNatPoll,5000);ordOpen();return}
try{TRK.wid=navigator.geolocation.watchPosition(trkFix,trkErr,{enableHighAccuracy:true,maximumAge:5000,timeout:30000})}catch(e){trkErr({code:0})}
try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(function(w){TRK.wl=w}).catch(function(){})}catch(e){}
ordOpen()}
return [trkToggle];
});
