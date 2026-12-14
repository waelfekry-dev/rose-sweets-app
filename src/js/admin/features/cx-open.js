RoseApp.module('admin/cx-open', function () {

async function cxOpen(){page('cxp');$('cx_lm').textContent='';const r=await apiPost({action:'cxget',token:tok()});if(!r||!r.ok){$('cx_lm').textContent=r&&r.error==='auth'?'انتهت صلاحية الدخول. ارجع وادخل تاني':'مقدرتش أحمّل. جرّب تاني';return}CXD=r;cxDraw()}
return [cxOpen];
});
