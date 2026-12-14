RoseApp.module('shop/fbk-send', function () {

async function fbkSend(btn){var m=$('fbk_msg'),t=$('fbk_t');if(!t||!m)return;var v=String(t.value||'').trim();
 if(!v){m.style.color='#a00';m.textContent='اكتب حاجة الأول.';return}
 if(v.length>1000)v=v.slice(0,1000);
 var ph='',nm='';try{ph=String(LS.get('sweets_ph')||'')}catch(e){}
 try{var a=JSON.parse(LS.get('sweets_acc')||'{}');nm=String(a.n||'')}catch(e){}
 if(!nm){try{nm=String(LS.get('sweets_nm')||'')}catch(e){}}
 btn.disabled=true;m.style.color='';m.textContent='بيبعت...';
 var r=null;try{r=await apiPost({action:'fbadd',txt:v,n:nm,ph:ph})}catch(e){}
 btn.disabled=false;
 if(r&&r.ok){t.value='';m.style.color='#14451f';m.textContent='تم الإرسال، شكراً لك'}
 else if(r&&r.error==='wait'){m.style.color='#a00';m.textContent='استنى شوية وجرّب تاني.'}
 else{m.style.color='#a00';m.textContent='مااتبعتش، جرّب تاني.'}}
return [fbkSend];
});
