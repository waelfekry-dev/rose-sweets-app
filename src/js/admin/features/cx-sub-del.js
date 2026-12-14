RoseApp.module('admin/cx-sub-del', function () {

async function cxSubDel(p){if(!confirm('إلغاء اشتراك '+p+'؟'))return;const r=await apiPost({action:'subdel',token:tok(),phone:p});if(r&&r.ok){CXD.subs=r.subs;cxDraw()}}
return [cxSubDel];
});
