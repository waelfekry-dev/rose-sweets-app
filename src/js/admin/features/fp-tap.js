RoseApp.module('admin/fp-tap', function () {

function fpTap(){const st=bioState(),e=$('pinerr');if(st==='on'){bioLogin();return}e.style.color='#a00';e.textContent=st==='none'?'الموبايل ده مفيهوش وش أو بصمة متسجلة. سجّلها من إعدادات الموبايل.':'ادخل مرة واحدة بكلمة السر وكود الإيميل، وبعدها فعّل الوجه/البصمة من الصفحة اللي بتفتح.'}
return [fpTap];
});
