RoseApp.module('shop/cart-keep', function () {

function cartKeep(){try{if(Object.keys(q).length)LS.set('sweets_ck',JSON.stringify({t:Date.now(),q:q,note:($('note')||{}).value||''}));else LS.set('sweets_ck','')}catch(e){}}
return [cartKeep];
});
