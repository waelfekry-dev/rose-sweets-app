RoseApp.module('admin/sett-save', function () {

function settSave(){LS.set('sweets_sett',JSON.stringify({sound:$('st_sound').checked,print:$('st_print').checked,prev:$('st_prev').checked}))}
return [settSave];
});
