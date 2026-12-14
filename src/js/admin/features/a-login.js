RoseApp.module('admin/a-login', function () {

async function aLogin(){const e=$('a_em').value.trim(),pw=$('a_pw').value;if(!e||!pw){$('a_err').textContent='اكتب الإيميل وكلمة السر';return}
const r=await apiPost({action:'acctlogin',email:e,password:pw,dk:dkGet()});if(r&&r.ok&&r.token)aLoginOk(r);else if(r&&r.ok&&r.need==='code'){$('a_codebox').style.display='block';$('a_err').style.color='#070';$('a_err').textContent='بعتنا كود على إيميلك. اكتبه تحت.'}else{$('a_err').style.color='#a00';$('a_err').textContent=aerr(r,'login')}}
return [aLogin];
});
