RoseApp.module('admin/prm-tog', function () {

function prmTog(id,on){if(!PRE)return;var a=PRE.items,k=a.indexOf(id);if(on&&k<0)a.push(id);if(!on&&k>=0)a.splice(k,1);var s=document.querySelector('#prme summary');if(s)s.textContent='الأصناف اللي يظهر لها الإعلان ('+a.length+')'}
return [prmTog];
});
