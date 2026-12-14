RoseApp.module('admin/a-redeem', function () {

async function aRedeem(){const e=$('r_em').value.trim();const r=await apiPost({action:'acctredeem',email:e,code:$('r_code').value.trim(),password:$('r_pw').value});
if(r&&r.ok){$('r_s1').style.display='none';$('r_s2').style.display='block';$('r_err').textContent=''}else $('r_err').textContent=aerr(r)}
return [aRedeem];
});
