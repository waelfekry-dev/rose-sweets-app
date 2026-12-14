RoseApp.module('admin/soc-add', function () {

function socAdd(){if(SOCL.length>=12)return;SOCL.push({p:'facebook',u:''});socDraw2()}
return [socAdd];
});
