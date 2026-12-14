RoseApp.module('admin/ad-new', function () {
 function adNew(){adReset();AD.k='a';if($('ad_k'))$('ad_k').value='a';var m=$('ad_msg');if(m){m.style.color='#0a7';m.textContent='إعلان جديد — اكتب التفاصيل واحفظ.'}try{window.scrollTo(0,0)}catch(e){}}
return [adNew];
});
