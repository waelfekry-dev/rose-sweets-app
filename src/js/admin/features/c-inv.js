RoseApp.module('admin/c-inv', function () {

async function cInv(id){if(!confirm('كود جديد بيطلّع الشخص ده من أجهزته. متأكد؟'))return;const r=await apiPost({action:'acctreinvite',token:tok(),id});if(r&&r.ok){await acmOpen();cShow(r.pending,'')}else $('c_err').textContent=aerr(r)}
return [cInv];
});
