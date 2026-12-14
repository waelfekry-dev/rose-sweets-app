RoseApp.module('admin/a-ch-pw', function () {

async function aChPw(){const r=await apiPost({action:'chpw',token:myTok(),old:$('m_old').value,password:$('m_new').value});$('m_err').style.color=r&&r.ok?'#070':'#a00';
$('m_err').textContent=r&&r.ok?'اتغيرت كلمة السر.':aerr(r);if(r&&r.ok){$('m_old').value='';$('m_new').value='';if(meOwner&&bioState()==='on')bioCall('bioOff')}}
return [aChPw];
});
