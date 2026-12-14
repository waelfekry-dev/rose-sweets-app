RoseApp.module('shop/pm-set', function () {

function pmSet(m){PM=m==='now'?'now':'cod';if(PM==='cod')payProof=null;const a=$('pm_cod'),b=$('pm_now');if(a)a.classList.toggle('on',PM==='cod');if(b)b.classList.toggle('on',PM==='now');payShow();if(PM==='now'&&!payProof){const p=PAYINFO;payOpen()}try{paybarUpd()}catch(e){}}
return [pmSet];
});
