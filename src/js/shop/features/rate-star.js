RoseApp.module('shop/rate-star', function () {

function rateStar(el,n){var d=el.closest('.rate5');if(d.dataset.done)return;d.dataset.s=n;var bt=d.querySelector('button');if(bt){bt.disabled=false;bt.style.opacity='1'}d.querySelectorAll('.stars span').forEach(function(x){x.style.color=Number(x.dataset.n)<=n?'#f5a400':'#bbb'})}
return [rateStar];
});
