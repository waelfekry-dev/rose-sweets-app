RoseApp.module('shop/mine-del', function () {

async function mineDel(id,btn){if(delMy!==id){delMy=id;btn.textContent='متأكد؟ اضغط تاني لحذف الطلب';return}delMy=null;const o=mineData[id],k=myGet().find(x=>x.id===id);if(!o||!k)return;btn.disabled=true;
const r=await apiPost({action:'ordermod',op:'cancel',id,sec:k.sec,rv:o.rv});
if(r&&r.ok){await mineOpen();$('minemsg').textContent='اتحذف الطلب وبلغنا المحل.';return}
await mineOpen();$('minemsg').textContent=!r?'ماوصلناش رد من المحل. شوف حالة الطلب هنا قبل ما تحاول تاني.':r.error==='locked'?'المحل بدأ تجهيز الطلب، فالحذف اتقفل. كلّم المحل على واتساب.':'الحذف ماتمش. جرّب تاني أو كلّم المحل.'}
return [mineDel];
});
