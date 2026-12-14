RoseApp.module('shop/lgn-show', function () {
function lgnShow(st){LG.step=st||LG.step;const d=$('lgn');if(d)d.style.display='block';try{var _nv=$('bar');if(_nv)_nv.style.display='none'}catch(e){}lgnRender();try{lgnPref()}catch(e){}}
return [lgnShow];
});
