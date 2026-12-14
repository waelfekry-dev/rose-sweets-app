RoseApp.module('admin/ord-done', function () {

async function ordDone(id,d){const r=await apiPost({action:'orderdone',token:tok()||stok(),id,done:d});if(r&&r.error==='auth'){$('ordmsg').textContent='انتهت صلاحية الدخول (اتسجّل خروج من مكان تاني أو عدّت المدة). اضغط «رجوع» وادخل الإدارة تاني.';if(!tok())LS.del('sweets_stok');return}if(r&&r.error==='closed'){$('ordmsg').textContent='الطلب اتلغى، مينفعش يتعلّم تم التسليم.';setTimeout(ordOpen,1200);return}if(r&&r.error==='scope'){$('ordmsg').textContent=d?'«تم التسليم» للموظف لسه مش مفعّلة عند المحل. ابلّغ المدير.':'التراجع عن «تم» لالمدير بس.';return}if(r&&r.ok)ordOpen();else if(r&&r.error==='missing'){$('ordmsg').textContent='الطلب ده اتمسح تلقائي لأنه عدّى 7 أيام على علامة «تم».';setTimeout(ordOpen,1500)}else $('ordmsg').textContent='فشل التحديث'}
return [ordDone];
});
