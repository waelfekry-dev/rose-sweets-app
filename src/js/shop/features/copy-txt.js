RoseApp.module('shop/copy-txt', function () {

async function copyTxt(t,btn){try{await navigator.clipboard.writeText(t)}catch(e){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}if(btn){const o=btn.textContent;btn.textContent='اتنسخ ✓';setTimeout(()=>{btn.textContent=o},1500)}}
return [copyTxt];
});
