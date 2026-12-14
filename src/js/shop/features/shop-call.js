RoseApp.module('shop/shop-call', function () {

function shopCall(){if(!String(SHOP.whatsapp||'').replace(/\D/g,'')){swToast('رقم المحل مش متسجل');return}openUrl('tel:+'+waNum(SHOP.whatsapp))}
return [shopCall];
});
