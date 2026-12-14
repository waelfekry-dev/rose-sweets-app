RoseApp.module('shop/sup-open', function () {

function supOpen(){try{var w=SHOP&&SHOP.whatsapp;if(w){openUrl('https://wa.me/'+waNum(w));return}}catch(e){}try{swToast('مفيش رقم دعم متاح دلوقتي')}catch(e){}}
return [supOpen];
});
