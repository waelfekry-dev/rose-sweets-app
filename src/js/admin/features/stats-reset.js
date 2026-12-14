RoseApp.module('admin/stats-reset', function () {

async function statsReset(){if(!confirm('تصفّر الزيارات وعدد الأجهزة وعدد الطلبات والتقييمات؟ الطلبات نفسها مش هتتمسح.'))return;const r=await apiPost({action:'statsreset',token:tok()});if(r&&r.ok)statsLoad();else alert('ماتصفّرتش، جرّب تاني')}
return [statsReset];
});
