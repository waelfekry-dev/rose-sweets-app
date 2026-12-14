RoseApp.module('shop/sw-toast', function () {

function swToast(m){var d=document.getElementById('swt');if(!d){d=document.createElement('div');d.id='swt';d.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#3a1020;color:#fff;padding:12px 20px;border-radius:14px;z-index:99999;font-size:15px;max-width:86%;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,.3)';document.body.appendChild(d)}d.textContent=m;d.style.display='block';clearTimeout(d._t);d._t=setTimeout(function(){d.style.display='none'},3500)}
return [swToast];
});
