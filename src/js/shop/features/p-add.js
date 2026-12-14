RoseApp.module('shop/p-add', function () {

function pAdd(){var i=byId[PSID];if(!i)return;if(!(q[PSID]>0))q[PSID]=stepOf(PSID);try{list()}catch(e){}try{renderCatList()}catch(e){}try{upd()}catch(e){}swToast(PSL('اتضاف للسلة','Added to cart'));pClose()}
return [pAdd];
});
