RoseApp.module('shop/lang-set', function () {

function langSet(l){LS.set('sweets_lang',l);try{swReload()}catch(e){}}
return [langSet];
});
