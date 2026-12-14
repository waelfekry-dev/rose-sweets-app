RoseApp.module('shop/p-open', function () {

function pOpen(id){var i=byId[id];if(!i)return;PSID=id;try{var _h=document.getElementById('ioshint');if(_h)_h.style.display='none'}catch(e){}pDraw();var b=$('psbk'),s=$('ps');if(b)b.classList.add('show');if(s)s.classList.add('show');if(navSt[navSt.length-1]!=='ps')navPush('ps')}
return [pOpen];
});
