RoseApp.module('admin/rc-print', function () {

function rcPrint(){var m=$('rcpm');m.textContent='';if(window.Native&&Native.printPage){try{Native.printPage('Invoice');return}catch(e){}}try{window.print()}catch(e){}setTimeout(function(){m.textContent='الطباعة المباشرة مش مدعومة جوه التطبيق على بعض الموبايلات. استخدم «شارك الفاتورة».'},700)}
return [rcPrint];
});
