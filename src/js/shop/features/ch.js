RoseApp.module('shop/ch', function () {

function ch(id,d){q[id]=Math.min(SHOP.maxQty,Math.max(0,Math.round(((q[id]||0)+d)*2)/2));if(!q[id])delete q[id];list();renderCatList();if(inCart)show(true);upd()}
return [ch];
});
