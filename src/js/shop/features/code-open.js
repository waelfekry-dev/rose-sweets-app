RoseApp.module('shop/code-open', function () {

function codeOpen(){var w=document.getElementById('codewrap');if(!w)return;w.style.display=w.style.display==='none'?'block':'none';if(w.style.display==='block'){var i=document.getElementById('o_code');if(i)try{i.focus()}catch(e){}}}
return [codeOpen];
});
