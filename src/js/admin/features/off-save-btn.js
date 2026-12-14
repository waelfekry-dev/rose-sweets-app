RoseApp.module('admin/off-save-btn', function () {

async function offSaveBtn(b){var r=await offSave();if(r)okBtn(b,'اتحفظت')}
return [offSaveBtn];
});
