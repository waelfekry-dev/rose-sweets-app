RoseApp.module('shop/rv-send', function () {

async function rvSend(){var m=$('rv_m');if(!RVS){m.textContent='اختار عدد النجوم الأول';return}var d=LS.get('sweets_did');if(!d){d=(window.crypto&&crypto.randomUUID)?crypto.randomUUID().replace(/-/g,''):String(Math.random()).slice(2)+String(Date.now());LS.set('sweets_did',d)}var nm='';try{nm=(JSON.parse(LS.get('sweets_acc')||'{}').n||'')}catch(e){}m.textContent='...';var r=await apiPost({action:'rate',d:d,s:RVS,c:$('rv_c').value.trim(),n:nm});if(r&&r.ok){LS.set('sweets_rdone','1');$('rv_c').value='';rateUi();rvOpen2()}else{m.textContent='مااتبعتش، جرّب تاني';rateUi()}}
return [rvSend];
});
