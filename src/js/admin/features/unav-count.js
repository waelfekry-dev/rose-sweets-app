RoseApp.module('admin/unav-count', function () {

function unavCount(){var n=unavTicked().length,b=$('unavsave');if(b)b.textContent=n?('رجّع '+n+' صنف متاح للطلب'):'رجّع المعلّم متاح للطلب'}
return [unavCount];
});
