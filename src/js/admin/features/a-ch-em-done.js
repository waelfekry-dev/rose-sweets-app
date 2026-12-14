RoseApp.module('admin/a-ch-em-done', function () {

async function aChEmDone(){const r=await apiPost({action:'chemaildone',token:myTok(),code:$('m_ec').value.trim()});$('m_err').style.color=r&&r.ok?'#070':'#a00';
if(r&&r.ok){$('m_s2').style.display='none';$('m_nem').value='';$('m_pw2').value='';$('m_err').textContent='الإيميل اتأكد واتحفظ.'}else $('m_err').textContent=aerr(r)}
return [aChEmDone];
});
