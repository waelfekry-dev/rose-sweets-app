RoseApp.module('shop/pw-eye', function () {
function pwEye(b){var i=b.parentElement.querySelector('input');var s=i.type==='password';i.type=s?'text':'password';b.innerHTML=s?EYE_OFF:EYE}
return [pwEye];
});
