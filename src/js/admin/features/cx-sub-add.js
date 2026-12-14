RoseApp.module('admin/cx-sub-add', function () {

async function cxSubAdd(){const m=$('cx_sm2');m.textContent='...';const r=await apiPost({action:'subadd',token:tok(),phone:$('cx_sp').value,name:$('cx_sn').value,months:Number($('cx_sm').value)});if(r&&r.ok){CXD.subs=r.subs;cxDraw();m.textContent='اتسجل ✅';$('cx_sp').value='';$('cx_sn').value=''}else m.textContent=!r?'ماوصلش. جرّب تاني':r.error==='phone'?'رقم الموبايل مش صحيح':r.error==='full'?'وصلت للحد الأقصى (60 مشترك). الغي القديم الأول':'ماحصلش'}
return [cxSubAdd];
});
