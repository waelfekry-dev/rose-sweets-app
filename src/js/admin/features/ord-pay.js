RoseApp.module('admin/ord-pay', function () {

async function ordPay(id,st,amt){const b={action:'orderpay',token:tok(),id,st};if(st==='part')b.amt=amt;const r=await apiPost(b);if(r&&r.error==='auth'){$('ordmsg').textContent='انتهت صلاحية الدخول. اضغط «رجوع» وادخل الإدارة تاني.';return}if(r&&r.ok)ordOpen();else $('ordmsg').textContent=r&&r.error==='missing'?'الطلب ده اتمسح':'حفظ الدفع مافشلش'}
return [ordPay];
});
