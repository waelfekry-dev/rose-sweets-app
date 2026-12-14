RoseApp.module('admin/set-unit', function () {

function setUnit(v){try{var i=document.getElementById('e_unit');if(i){i.value=v}}catch(e){}unitRender()}
return [setUnit];
});
