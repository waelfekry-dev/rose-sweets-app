RoseApp.module('shop/srch', function () {

function srch(v){QRY=String(v||'').trim();const x=$('srchx');if(x)x.style.display=QRY?'block':'none';try{renderCatList()}catch(e){}}
return [srch];
});
