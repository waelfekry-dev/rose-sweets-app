RoseApp.module('shop/p-ch', function () {

function pCh(d){var i=byId[PSID];if(!i)return;var v=Math.min(SHOP.maxQty,Math.max(0,Math.round(((q[PSID]||0)+d)*2)/2));if(!v)delete q[PSID];else q[PSID]=v;pDraw();try{list()}catch(e){}try{renderCatList()}catch(e){}try{upd()}catch(e){}try{if(inCart)show(true)}catch(e){}}
return [pCh];
});
