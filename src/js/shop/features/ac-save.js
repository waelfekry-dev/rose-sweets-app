RoseApp.module('shop/ac-save', function () {

function acSave(){var m=$('acm'),n=$('ac_n').value.trim().slice(0,60),pr=$('ac_p').value.trim(),p='';m.style.color='';if(pr){p=phNorm(pr);if(!p){m.style.color='#a00';m.textContent='رقم الموبايل مش صحيح (11 رقم بيبدأ بـ 010 أو 011 أو 012 أو 015).';return}}var g=accGet();g.n=n;g.p=p;accPut(g);$('ac_p').value=p;m.textContent='اتحفظت بياناتك على الموبايل ده.'}
return [acSave];
});
