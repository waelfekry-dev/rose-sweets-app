RoseApp.module('admin/a-dev', function () {

async function aDev(){const e=$('a_em').value.trim(),pw=$('a_pw').value,cd=$('a_code').value.trim();if(!cd){$('a_err').textContent='اكتب الكود اللي وصلك على الإيميل';return}const r=await apiPost({action:'acctdev',email:e,password:pw,code:cd,dk:dkGet()});if(r&&r.ok&&r.token)aLoginOk(r);else{$('a_err').style.color='#a00';$('a_err').textContent=aerr(r,'login')}}
return [aDev];
});
