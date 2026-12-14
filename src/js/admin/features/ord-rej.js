RoseApp.module('admin/ord-rej', function () {

function ordRej(id){if(!confirm('رفض التحويل؟ الطلب هيفضل بدون دفع والعميل هيشوف «التحويل ما اتأكدش».'))return;ordPay(id,'rej')}
return [ordRej];
});
