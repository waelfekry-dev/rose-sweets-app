RoseApp.module('shop/loc-add', function () {

function locGet(){return new Promise(res=>{if(window.Native&&Native.locate){const id='r'+(++seq);pend[id]=t=>{try{res(JSON.parse(t))}catch(e){res({e:'err'})}};Native.locate(id)}
else if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>res({lat:p.coords.latitude,lng:p.coords.longitude,acc:Math.round(p.coords.accuracy),t:p.timestamp}),e=>res({e:e.code===1?'denied':e.code===3?'timeout':'err'}),{enableHighAccuracy:true,timeout:20000,maximumAge:60000});else res({e:'none'})})}

async function locAdd(){const m=$('locmsg'),b=$('locbtn');m.style.color='';m.textContent='جاري تحديد موقعك...';b.disabled=true;
const r=await locGet();b.disabled=false;
if(r&&typeof r.lat==='number'&&isFinite(r.lat)&&isFinite(r.lng)){if(r.t&&Date.now()-r.t>180000){m.style.color='#a00';m.textContent='الموقع قديم. افتح الـ GPS وجرّب تاني، أو اكتب العنوان في الملاحظات.';return}
loc={lat:r.lat,lng:r.lng,acc:(r.acc>=0&&isFinite(r.acc))?r.acc:100000,t:(r.t>0?r.t:Date.now())};m.textContent='';locShow();return}
m.style.color='#a00';const e=r&&r.e;
m.textContent=e==='denied'?'مافيش إذن للموقع. تقدر تفعّله من إعدادات التطبيق، أو اكتب عنوانك في الملاحظات.':e==='off'?'الـ GPS مقفول. افتحه وجرّب تاني، أو اكتب عنوانك في الملاحظات.':e==='timeout'?'ماقدرناش نحدد موقعك. جرّب في مكان مفتوح أو اكتب عنوانك في الملاحظات.':'ماقدرناش نحدد موقعك. اكتب عنوانك في الملاحظات.'}
return [locGet, locAdd];
});
