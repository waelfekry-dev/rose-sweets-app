RoseApp.module('admin/aud-rst', function () {

async function audRst(){const m=$('audm');m.textContent='جاري الرجوع للصوت الأصلي...';const r=await apiPost({action:'audclear',token:tok()});m.textContent=r&&r.ok?'رجع الصوت الأصلي ✅':(r&&r.error==='auth'?'انتهت صلاحية الدخول. ارجع وادخل تاني':'ماحصلش. جرّب تاني')}
return [audRst];
});
