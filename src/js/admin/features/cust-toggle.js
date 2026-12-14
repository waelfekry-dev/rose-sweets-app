RoseApp.module('admin/cust-toggle', function () {

function custToggle(){custMode(CUST.mode==='login'?'reg':'login')}
return [custToggle];
});
