RoseApp.module('admin/dlv-set', function () {

async function dlvSet(id,on){var r=await apiPost({action:'courierset',token:tok(),id:id,on:on});if(r&&r.ok){dlvLoad()}else{$('dv_m').textContent='مقدرتش أعدّل. جرّب تاني'}}
return [dlvSet];
});
