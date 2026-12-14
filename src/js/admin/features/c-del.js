RoseApp.module('admin/c-del', function () {

async function cDel(id){if(!confirm('تمسح الشخص ده؟ هيخرج من أجهزته فورًا.'))return;const r=await apiPost({action:'acctdel',token:tok(),id});if(r&&r.ok)acmOpen();else $('c_err').textContent=aerr(r)}
return [cDel];
});
