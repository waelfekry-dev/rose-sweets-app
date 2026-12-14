RoseApp.module('admin/a-resend', function () {

async function aResend(){const pw=$('r_pw').value;if(!pw){$('r_err').textContent='اكتب كلمة السر اللي اخترتها (ارجع للخطوة الأولى لو لزم)';return}const r=await apiPost({action:'acctresend',email:$('r_em').value.trim(),password:pw});$('r_err').style.color=r&&r.ok?'#070':'#a00';$('r_err').textContent=r&&r.ok?'بعتنا كود جديد':aerr(r)}
return [aResend];
});
