RoseApp.module('admin/lock-admin', function () {

function lockAdmin(){TOKM=null;LS.del('sweets_tok');LS.del('sweets_stok');ownerPin=null;editing=null;draft=null;try{gal(false)}catch(e){}
['ownlist','ordlist','pinv'].forEach(x=>{const e=$(x);if(e){if('value' in e&&e.tagName==='INPUT')e.value='';else e.innerHTML=''}});
['c_own'].forEach(x=>{const e=$(x);if(e)e.textContent=''});if(window.hideNb)hideNb();page('pin')}
return [lockAdmin];
});
