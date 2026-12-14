RoseApp.module('admin/a-recover', function () {

async function aRecover(){const r=await apiPost({action:'recoverdone',email:$('f_em').value.trim(),code:$('f_code').value.trim(),password:$('f_pw').value});
if(r&&r.ok){page('acl');$('a_em').value=$('f_em').value.trim();$('a_err').style.color='#070';$('a_err').textContent='كلمة السر اتغيرت. ادخل بيها (لالمدير: من دخول المدير).';setTimeout(()=>{$('a_err').style.color='#a00'},5000)}else{$('f_err').style.color='#a00';$('f_err').textContent=aerr(r)}}
return [aRecover];
});
