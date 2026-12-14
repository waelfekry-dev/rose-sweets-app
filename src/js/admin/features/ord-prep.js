RoseApp.module('admin/ord-prep', function () {

async function ordPrep(id,on){const r=await apiPost({action:'orderprep',token:tok()||stok(),id,on});if(r&&r.error==='scope'){$('ordmsg').textContent='التحديث ده مش متاح للموظف. ابلّغ المدير.';return}if(r&&r.error==='auth'){$('ordmsg').textContent='انتهت صلاحية الدخول (اتسجّل خروج من مكان تاني أو عدّت المدة). اضغط «رجوع» وادخل الإدارة تاني.';return}if(r&&r.ok)ordOpen();else $('ordmsg').textContent=r&&r.error==='closed'?'الطلب اتلغى أو اتقفل':'فشل التحديث'}
return [ordPrep];
});
