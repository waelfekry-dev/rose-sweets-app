RoseApp.module('shop/tz-set', function () {

function tzSet(n){try{LS.set('sweets_tz',String(n))}catch(e){}document.body.classList.remove('tz1','tz2');if(n)document.body.classList.add('tz'+n);[0,1,2].forEach(i=>{const b=$('tz'+i);if(b)b.classList.toggle('on',i===n)})}
return [tzSet];
});
