RoseApp.module('admin/adm-new-offer', function () {

function admNewOffer(){adReset();AD.k='o';if($('ad_k'))$('ad_k').value='o';page('adm');var m=$('ad_msg');if(m){m.style.color='#0a7';m.textContent='عرض جديد — حدد الصنف واكتب السعر قبل وبعد الخصم.'}try{window.scrollTo(0,0)}catch(e){}}
return [admNewOffer];
});
