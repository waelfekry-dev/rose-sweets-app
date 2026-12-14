RoseApp.module('admin/ord-fee', function () {

async function ordFee(id){const el=$('fe_'+id),v=el?el.value.trim():'';const b={action:'orderfee',token:tok(),id};if(v!=='')b.fee=Number(v);if(v!==''&&!(b.fee>=0&&b.fee<=1000)){$('ordmsg').textContent='اكتب رسوم من 0 لـ 1000';return}const r=await apiPost(b);if(r&&r.ok){$('ordmsg').textContent='اتحفظت رسوم التوصيل.';ordOpen()}else $('ordmsg').textContent=(r&&r.error==='auth')?'انتهت صلاحية الدخول':'ماتحفظتش، جرّب تاني'}
return [ordFee];
});
