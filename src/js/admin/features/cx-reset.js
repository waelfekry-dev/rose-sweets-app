RoseApp.module('admin/cx-reset', function () {

async function cxReset(){if(!confirm('فك ربط جهاز العميل ده بالنقاط؟ هيربط جهازه الجديد مع أول طلب يتسلّم ليه.'))return;const m=$('cx_fm');const r=await apiPost({action:'loyreset',token:tok(),phone:$('cx_fp').value});m.textContent=r&&r.ok?'اتفك الربط ✅':'ماحصلش (راجع الرقم)'}
return [cxReset];
});
