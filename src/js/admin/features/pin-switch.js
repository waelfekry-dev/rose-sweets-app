RoseApp.module('admin/pin-switch', function () {
function pinSwitch(){if(staffMode)staffSwitch();pairMode=!pairMode;$('pinv').value='';$('pinerr').textContent='';$('pinlbl').firstChild.textContent=pairMode?'كود الربط':'كلمة السر';$('pinsw').textContent=pairMode?'رجوع لكلمة السر':'عندي كود ربط بدل كلمة السر'}
return [pinSwitch];
});
