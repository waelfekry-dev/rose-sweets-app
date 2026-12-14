RoseApp.module('shop/pref-mute', function () {

function prefMute(){try{var b=$('musb');if(b)b.click();var m=$('prefm');if(m){var on=true;try{on=localStorage.getItem('sw_mute')==='1'}catch(e){}m.textContent=on?'مكتوم':'شغال'}}catch(e){}}
return [prefMute];
});
