RoseApp.module('admin/ord-ready', function () {

async function ordReady(id,on){const r=await apiPost({action:'orderready',token:tok()||stok(),id,on});if(r&&r.error==='auth'){$('ordmsg').textContent='انتهت صلاحية الدخول. اضغط «رجوع» وادخل تاني.';if(!tok())LS.del('sweets_stok');return}if(r&&r.error==='scope'){$('ordmsg').textContent='التحديث ده مش متاح للموظف. ابلّغ المدير.';return}if(r&&r.ok)ordOpen();else $('ordmsg').textContent=r&&r.error==='closed'?'الطلب اتلغى أو اتقفل':'فشل التحديث'}
return [ordReady];
});
