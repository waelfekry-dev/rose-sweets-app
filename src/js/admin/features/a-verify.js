RoseApp.module('admin/a-verify', function () {

async function aVerify(){const r=await apiPost({action:'acctverify',email:$('r_em').value.trim(),code:$('r_vc').value.trim()});
if(r&&r.ok){$('a_em').value=$('r_em').value.trim();page('acl');$('a_err').style.color='#070';$('a_err').textContent='اتفعّل حسابك. ادخل بالإيميل وكلمة السر.';setTimeout(()=>{$('a_err').style.color='#a00'},4000)}else $('r_err').textContent=aerr(r)}
return [aVerify];
});
