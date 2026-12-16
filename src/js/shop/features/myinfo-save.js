RoseApp.module('shop/myinfo-save', function () {

async function myinfoSave(btn){var m=$('mi_msg');var n=String(($('mi_n')||{}).value||'').trim();var a=String(($('mi_a')||{}).value||'').trim();
 if(!n){m.style.color='#a00';m.textContent='اكتب اسمك.';return}
 var ph='';try{ph=String(LS.get('sweets_ph')||'')}catch(e){}
 btn.disabled=true;m.style.color='';m.textContent='بيحفظ...';
 var r=null;try{r=await apiPost({action:'custprof',ph:ph,name:n,addr:a,tok:AUTH.tok()||undefined})}catch(e){}
 btn.disabled=false;
 if(r&&r.ok){try{LS.set('sweets_nm',n)}catch(e){};m.style.color='#14451f';m.textContent='اتحفظت بياناتك.'}
 else{m.style.color='#a00';m.textContent=(r&&r.error==='nf')?'الرقم ده مش مسجل عندنا.':'مااتحفظتش، جرّب تاني.'}}
return [myinfoSave];
});
