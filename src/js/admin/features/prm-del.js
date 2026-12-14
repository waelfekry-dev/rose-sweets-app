RoseApp.module('admin/prm-del', function () {

async function prmDel(i){if(!confirm('تحذف الإعلان ده؟'))return;prmMsg('بيحذف...');var L=PRL.filter(function(_,k){return k!==i});var ok=await prmPut(L);if(ok){PRE=null;prmDraw();prmMsg('اتحذف الإعلان.')}else prmMsg('حصل خطأ، جرّب تاني.',false)}
return [prmDel];
});
