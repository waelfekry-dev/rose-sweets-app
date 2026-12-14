RoseApp.module('admin/setup-go', function () {

async function setupGo(btn){var m=$('s_msg');m.style.color='#a00';var body={action:'shopsetup',email:$('s_em').value.trim(),password:$('s_pw').value,name:$('s_name').value.trim(),whatsapp:$('s_wa').value.trim(),vf:$('s_vf').value.trim(),link:$('s_link').value.trim(),pnow:$('s_now').checked,pcod:$('s_cod').checked};if(!body.email||!body.password||!body.name){m.textContent='اكتب الإيميل وكلمة السر واسم المحل';return}btn.disabled=true;m.style.color='';m.textContent='جاري التسجيل...';var r=null;try{r=await apiPost(body)}catch(e){}btn.disabled=false;if(r&&r.ok&&r.pending){m.style.color='#14451f';m.textContent='اتبعت كود تأكيد على إيميلك (صالح 10 دقايق). اكتبه واضغط «تأكيد التسجيل».';$('s_codebox').style.display='block'}else m.textContent=r&&r.error==='done'?'المحل متسجل قبل كده. سجّل دخولك من صفحة المدير.':aerr(r)}
return [setupGo];
});
