RoseApp.module('shop/nav-home', function () {

function navHome(){var n=navSt.length;navSt.length=0;if(n){navSup++;try{history.go(-n)}catch(e){}}inCart=false;page('home')}
return [navHome];
});
