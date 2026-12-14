RoseApp.module('admin/a-forgot', function () {

async function aForgot(){const e=$('f_em').value.trim();if(!e){$('f_err').textContent='اكتب الإيميل';return}const r=await apiPost({action:'recover',email:e});
if(r&&r.ok){$('f_s2').style.display='block';$('f_err').style.color='#555';$('f_err').textContent='لو ده إيميل المدير هيوصله كود خلال دقيقة (صالح 10 دقايق). الموظف: اطلب من المدير يغيّر كلمة السر.'}else $('f_err').textContent=aerr(r)}
return [aForgot];
});
