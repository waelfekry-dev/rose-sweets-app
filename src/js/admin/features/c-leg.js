RoseApp.module('admin/c-leg', function () {

async function cLeg(){if(!confirm('تقفل دخول الموظفين بكلمة السر المشتركة؟ كل اللي داخلين بيها هيخرجوا.'))return;const r=await apiPost({action:'legacyoff',token:tok()});if(r&&r.ok)acmOpen();else $('c_err').textContent=aerr(r)}
return [cLeg];
});
