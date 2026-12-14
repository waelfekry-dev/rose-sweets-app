RoseApp.module('shop/nt-offers', function () {

function ntOffers(){if(!(window.Native&&Native.topic)){ntMsg('الإشعارات شغالة في تطبيق الأندرويد بس.',1);return}var on=LS.get('sweets_ntoff')!=='1';if(on){Native.topic('offers',true);LS.set('sweets_ntoff','1');ntMsg('هتوصلك إشعارات العروض.')}else{Native.topic('offers',false);LS.set('sweets_ntoff','0');ntMsg('إشعارات العروض اتقفلت.')}ntRender()}
return [ntOffers];
});
