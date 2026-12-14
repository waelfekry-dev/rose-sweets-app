RoseApp.module('shop/fav-clear', function () {

function favClear(){FAVS.length=0;LS.set('sweets_fav','[]');list();renderCatList();$('sgfm').textContent='اتمسحت المفضلة.'}
return [favClear];
});
