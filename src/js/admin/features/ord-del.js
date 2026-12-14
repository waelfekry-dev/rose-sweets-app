RoseApp.module('admin/ord-del', function () {
async function ordDel(id,btn){if(delArm!==id){delArm=id;btn.textContent='متأكد؟ اضغط تاني';return}delArm=null;const r=await apiPost({action:'orderdel',token:tok(),id});if(r&&r.error==='auth'){$('ordmsg').textContent='انتهت صلاحية الدخول (اتسجّل خروج من مكان تاني أو عدّت المدة). اضغط «رجوع» وادخل الإدارة تاني.';return}if(r&&r.ok)ordOpen();else $('ordmsg').textContent='فشل المسح'}
return [ordDel];
});
