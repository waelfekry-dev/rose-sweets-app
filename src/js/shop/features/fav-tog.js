RoseApp.module('shop/fav-tog', function () {

function favTog(id){const i=FAVS.indexOf(id);if(i>=0)FAVS.splice(i,1);else FAVS.push(id);LS.set('sweets_fav',JSON.stringify(FAVS));list();renderCatList()}
return [favTog];
});
