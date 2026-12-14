RoseApp.module('admin/cx-loy-save', function () {

async function cxLoySave(){const m=$('cx_lm'),on=$('cx_on').checked,ppo=Number($('cx_ppo').value)||0,rx=Number($('cx_rx').value)||0,ry=Number($('cx_ry').value)||0;if(on&&(!(ppo>0)||!(rx>0)||!(ry>0))){m.textContent='اكتب الأرقام التلاتة (نقاط الطلب، عدد النقاط، قيمة الخصم)';return}m.textContent='جاري الحفظ...';const r=await apiPost({action:'loyset',token:tok(),on,ppo,rx,ry});m.textContent=r&&r.ok?'اتحفظ ✅ بيظهر للعملاء مع تحديث المنيو.':(r&&r.error==='auth'?'انتهت صلاحية الدخول. ارجع وادخل تاني':'ماحفظش. جرّب تاني')}
return [cxLoySave];
});
