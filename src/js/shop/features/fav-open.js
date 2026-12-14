RoseApp.module('shop/fav-open', function () {

function favOpen(){FAVMODE=true;navOpenPage('catpage');$('cath').textContent='❤ المفضلة';renderCatList();page('catpage')}
return [favOpen];
});
