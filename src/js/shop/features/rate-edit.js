RoseApp.module('shop/rate-edit', function () {

function rateEdit(){LS.set('sweets_rdone','');RVS=0;if(window.rSreset)rSreset();var a=$('rmsg'),b=$('rv_m');if(a)a.textContent='';if(b)b.textContent='';var c=$('rbtn');if(c)c.disabled=true;rvStars();rateUi()}
return [rateEdit];
});
