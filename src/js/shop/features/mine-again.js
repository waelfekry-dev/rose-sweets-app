RoseApp.module('shop/mine-again', function () {

function mineAgain(id){var o=mineData[id];if(!o)return;var n=0,miss=0;o.lines.forEach(function(l){var it=byId[l.id];if(it&&it.available!==false){q[l.id]=Math.min(50,(q[l.id]||0)+l.q);n++}else miss++});if(!n){swToast('الأصناف دي مبقتش متاحة');return}try{list();upd()}catch(e){}show(true);swToast('اتضاف '+n+' صنف للسلة'+(miss?' ('+miss+' مش متاح)':''))}
return [mineAgain];
});
