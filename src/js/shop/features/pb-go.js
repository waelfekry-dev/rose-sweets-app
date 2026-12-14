RoseApp.module('shop/pb-go', function () {

function pbGo(){try{var n=document.getElementById('o_name'),p=document.getElementById('o_phone');if(n&&!String(n.value||'').trim())n.value=LS.get('sweets_nm')||'';if(p&&!String(p.value||'').trim())p.value=LS.get('sweets_ph')||LS.get('sw_aph')||'';var _h=document.getElementById('ioshint');if(_h)_h.style.display='none'}catch(e){}var b=document.getElementById('o_go');if(b){try{b.scrollIntoView({block:'center'})}catch(e){}b.click()}else{show(true)}}
return [pbGo];
});
