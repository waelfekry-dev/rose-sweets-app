RoseApp.module('admin/pw-eye', function () {

function pwEye(id,b,v){const i=$(id);const on=v===undefined?i.type==='password':!!v;i.type=on?'text':'password';b.querySelector('.ey').style.display=on?'none':'';b.querySelector('.eyx').style.display=on?'':'none';b.setAttribute('aria-pressed',on)}
return [pwEye];
});
