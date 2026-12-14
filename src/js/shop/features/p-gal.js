RoseApp.module('shop/p-gal', function () {

function pGal(){var i=byId[PSID];if(!i||!i.photos.length)return;gal(true,i.id)}
return [pGal];
});
