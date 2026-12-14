RoseApp.module('shop/trk-close', function () {

function trkClose(){clearInterval(TK.t);TK.t=null;var o=document.getElementById('trkov');if(o)o.style.display='none';try{if(TK.map)TK.map.remove()}catch(e){}TK.map=null}
return [trkClose];
});
