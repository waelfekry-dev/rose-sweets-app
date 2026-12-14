RoseApp.module('shop/lgn-out', function () {

function lgnOut(){if(!confirm('متأكد إنك عايز تسجّل الخروج؟'))return;AUTH.clear();try{mnu(false)}catch(e){}if(!GUEST)lgnShow('phone')}
return [lgnOut];
});
