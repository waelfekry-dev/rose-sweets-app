RoseApp.module('admin/dlv-add', function () {

async function dlvAdd(){var n=$('dv_n').value.trim(),p=$('dv_p').value.trim(),c=$('dv_c').value.trim();if(n.length<2){$('dv_m').textContent='اكتب اسم المندوب';return}$('dv_m').textContent='...';var r=await apiPost({action:'courieradd',token:tok(),name:n,phone:p,code:c});if(!r||!r.ok){$('dv_m').textContent=r&&r.error==='codeused'?'الكود ده مستخدم، جرّب كود تاني':(r&&r.error==='code'?'الكود لازم من 4 لـ 8 أرقام':'مقدرتش أضيف. جرّب تاني');return}$('dv_n').value='';$('dv_p').value='';$('dv_c').value='';$('dv_m').textContent='اتضاف ✓ كود '+r.courier.name+' هو '+r.courier.code+' — ابعتهوله.';dlvLoad()}
return [dlvAdd];
});
