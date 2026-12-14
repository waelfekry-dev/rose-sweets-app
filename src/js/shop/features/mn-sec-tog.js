RoseApp.module('shop/mn-sec-tog', function () {

function mnSecTog(){MNOPEN=!MNOPEN;var l=$('mnul'),a=$('mnseca');if(l)l.style.display=MNOPEN?'block':'none';if(a)a.textContent=MNOPEN?'\u25b4':'\u25be';if(MNOPEN)try{mnuFill()}catch(e){}}
return [mnSecTog];
});
