RoseApp.module('admin/staff-out', function () {

async function staffOut(){if(stok())await apiPost({action:'logout',token:stok()});try{await bioCall('pushOff')}catch(e){}LS.del('sweets_stok');LS.del('sweets_pst');page('pin')}
return [staffOut];
});
