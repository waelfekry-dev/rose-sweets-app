RoseApp.module('shop/mnu', function () {

function mnu(o){if(o)unavOpen=false;if(o){if(navSt[navSt.length-1]!=='mnu')navPush('mnu')}else navDrop('mnu');if(o){mnuFill()}try{var ua=(ITEMS||[]).filter(function(i){return i.available===false}),sec=$('unavsec'),ul=$('unavl'),ub=$('unavbtn'),uc=$('unavc');if(sec&&ul){if(ua.length){ul.innerHTML=ua.map(function(i){return '<div class="u2"><b>'+esc(i.name)+'</b><small>غير متاح</small></div>'}).join('');if(uc)uc.textContent=ua.length+' صنف';if(ub)ub.style.display='flex';unavShow()}else{if(ub)ub.style.display='none';sec.style.display='none';ul.innerHTML=''}}}catch(e){}$('mnu').classList.toggle('on',!!o)}
return [mnu];
});
