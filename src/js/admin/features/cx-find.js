RoseApp.module('admin/cx-find', function () {

async function cxFind(){const m=$('cx_fm');m.textContent='...';const r=await apiPost({action:'loyfind',token:tok(),phone:$('cx_fp').value});m.textContent=!r?'ماوصلش':r.ok?'الرصيد: '+r.pts+' نقطة'+(r.bound?' (جهازه مربوط)':' (مفيش جهاز مربوط لسه)'):r.error==='phone'?'الرقم مش صحيح':'ماوصلش'}
return [cxFind];
});
