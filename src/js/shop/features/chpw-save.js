RoseApp.module('shop/chpw-save', function () {

async function chpwSave(btn){var m=$('cpw_msg');var o=$('cpw_old'),n1=$('cpw_new'),n2=$('cpw_new2');
 if(!o||!n1||!n2)return;var a=String(o.value||''),b=String(n1.value||''),c=String(n2.value||'');
 if(!a||!b){m.style.color='#a00';m.textContent='اكتب كلمة المرور الحالية والجديدة.';return}
 if(b!==c){m.style.color='#a00';m.textContent='كلمة المرور الجديدة مش متطابقة.';return}
 if(b.length<6){m.style.color='#a00';m.textContent='كلمة المرور لازم 6 حروف على الأقل.';return}
 var ph='';try{ph=String(LS.get('sweets_ph')||'')}catch(e){}
 btn.disabled=true;m.style.color='';m.textContent='بيحفظ...';
 var r=null;try{r=await apiPost({action:'custchpw',phone:ph,old:a,password:b})}catch(e){}
 btn.disabled=false;
 if(r&&r.ok){m.style.color='#14451f';m.textContent='اتغيّرت كلمة المرور.';o.value='';n1.value='';n2.value=''}
 else{m.style.color='#a00';m.textContent=(r&&r.error)?('مش اتعملت: '+r.error):'حصل خطأ، جرّب تاني.'}}
return [chpwSave];
});
