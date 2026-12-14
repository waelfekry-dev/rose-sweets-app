RoseApp.module('admin/ad-pick', function () {

function adPick(){var v=$('ad_item').value;var it=adItem(v);AD.itemId=v;if(it&&(!AD.t||AD.t===AD.last)){AD.t=it.name;$('ad_t').value=it.name}AD.last=it?it.name:'';adUpd()}
return [adPick];
});
