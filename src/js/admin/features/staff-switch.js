RoseApp.module('admin/staff-switch', function () {

function staffSwitch(){if(pairMode)pinSwitch();staffMode=!staffMode;$('pinv').value='';$('pinerr').textContent='';$('pinlbl').firstChild.textContent=staffMode?'كلمة سر الموظفين':'كلمة السر';$('pinstaff').textContent=staffMode?'رجوع لدخول المدير':'دخول الموظفين (الطلبات بس)';$('pint').textContent=staffMode?'دخول الموظفين':'دخول المدير';$('pinsw').style.display=staffMode?'none':'inline';if(staffMode){$('pinmode').textContent='كلمة سر الموظفين بتفتح الطلبات بس. مش بتغيّر ولا تمسح حاجة.';$('pinmode').className='note'}else pinOpen2()}
return [staffSwitch];
});
