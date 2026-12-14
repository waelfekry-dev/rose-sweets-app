RoseApp.module('admin/ann-add', function () {

function annAdd(){if(ANNL.length>=10){annDraw();return}ANNL.push('');annDraw();const t=$('ann_list').querySelectorAll('textarea');if(t.length)t[t.length-1].focus()}
return [annAdd];
});
