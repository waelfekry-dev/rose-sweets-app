RoseApp.module('shop/priv-open', function () {

function privOpen(){try{navOpenPage('priv')}catch(e){}try{page('priv')}catch(e){}try{lgnHide()}catch(e){}try{mnu(false)}catch(e){}var b=$('privb');if(!b)return;b.innerHTML=(LANG==='en'?PRIVEN:PRIVAR)}
return [privOpen];
});
