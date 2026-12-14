RoseApp.module('shop/ava-pick', function () {

function avaPick(){var i=$('ava_f');if(!i){i=document.createElement('input');i.type='file';i.accept='image/*';i.id='ava_f';i.style.display='none';document.body.appendChild(i);
 i.onchange=function(){var f=i.files&&i.files[0];if(!f)return;avaSave(f)}}
 try{i.value=''}catch(e){};i.click()}
return [avaPick];
});
