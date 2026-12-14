RoseApp.module('admin/page', function () {

function page(p){['pin','pick','own','ord','items','unav','set','ed','acl','acr','afg','me','acm','setup','offm','adm','codm','prm','cxp','dlvm','fbm'].forEach(x=>{const e=$(x);if(e)e.className='page'+(x==p?' show':'')});navPage(p);if(p==='own'){try{fbBadge()}catch(e){}}}
return [page];
});
