RoseApp.module('shop/th-set', function () {
function thSet(n){if(!TH[n])n='rose';try{LS.set('sweets_th',n)}catch(e){}try{document.documentElement.style.setProperty('--brand',TH[n])}catch(e){}try{__thSweep(n)}catch(e){}[].slice.call(document.querySelectorAll('.thc')).forEach(function(b){b.classList.toggle('on',b.getAttribute('data-th')===n)});var m=document.getElementById('thm');if(m)m.textContent='اللون محفوظ على جهازك';}
return [thSet];
});
