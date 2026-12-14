RoseApp.module('shop/ac-addr', function () {

function acAddr(){var m=$('acm'),i=$('ac_a'),v=i.value.trim().slice(0,150);m.style.color='';if(!v){m.style.color='#a00';m.textContent='اكتب العنوان الأول.';return}var g=accGet();if(g.a.length>=5){m.style.color='#a00';m.textContent='الحد الأقصى 5 عناوين. احذف واحد الأول.';return}if(g.a.indexOf(v)<0)g.a.push(v);accPut(g);i.value='';m.textContent='اتضاف العنوان.';acRender()}
return [acAddr];
});
