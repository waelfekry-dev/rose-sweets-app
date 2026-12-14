RoseApp.module('admin/a-ch-em', function () {

async function aChEm(){const r=await apiPost({action:'chemail',token:myTok(),password:$('m_pw2').value,email:$('m_nem').value.trim()});$('m_err').style.color=r&&r.ok?'#070':'#a00';
if(r&&r.ok){$('m_s2').style.display='block';$('m_err').textContent='بعتنا كود على الإيميل الجديد. اكتبه تحت.'}else $('m_err').textContent=aerr(r)}
return [aChEm];
});
