RoseApp.module('shop/rate-send', function () {

async function rateSend(btn){var d=btn.closest('.rate5'),id=d.dataset.id,s=Number(d.dataset.s),m=d.querySelector('.rmsg');if(!s){m.textContent='اختار عدد النجوم الأول';return}var k=myGet().find(function(x){return x.id===id});if(!k){m.textContent='مش قادر أبعت التقييم من الموبايل ده';return}if(d.dataset.done)return;btn.disabled=true;m.textContent='جاري الإرسال...';var r=await apiPost({action:'ordrate',id:id,sec:k.sec,s:s,c:d.querySelector('input').value.trim()});if(r&&r.ok){d.dataset.done='1';btn.disabled=true;btn.style.opacity='.55';btn.textContent='تم التقييم ✅';rtLog(id,s,d.querySelector('input').value.trim());m.textContent='شكراً، تم إرسال تقييمك ✅';setTimeout(mineOpen,2200)}else{btn.disabled=false;m.textContent=r&&r.error==='notyet'?'التقييم بعد ما الطلب يتسلّم':'ماوصلش. جرّب تاني'}}
return [rateSend];
});
