RoseApp.module('admin/save-item', function () {

function clean(a){if(!Array.isArray(a))return null;const out=[],seen={};
a.forEach(x=>{if(!x||typeof x!=='object')return;const name=String(x.name||'').trim().slice(0,60),category=String(x.category||'').trim().slice(0,40);if(!name||!category)return;
let id=String(x.id||'').replace(/[^\w-]/g,'').slice(0,40)||('i'+out.length+Date.now().toString(36));if(seen[id])return;seen[id]=1;
const p=x.price===null||x.price===''||x.price===undefined?null:Number(x.price);
const ph=(Array.isArray(x.photos)?x.photos:[]).map(String).filter(u=>/^https:\/\//.test(u)||/^data:image\/jpeg;base64,/.test(u)||/^[\w-]+\.jpg$/.test(u)).slice(0,SHOP.maxPhotos);
out.push({id,category,name,en:String(x.en||'').trim().slice(0,60),catEn:String(x.catEn||'').trim().slice(0,40),notes:String(x.notes||'').trim().slice(0,100),price:(p!==null&&isFinite(p)&&p>=0)?p:null,unit:String(x.unit||'').trim().slice(0,20),available:x.available!==false&&x.available!=='false',photos:ph})});
return (out.length||!a.length)?out:null}

function numAr(t){t=String(t||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[٫,،]/g,'.').replace(/\s+/g,' ').trim();if(!t)return NaN;var m=t.match(/^(\d+(?:\.\d+)?)?\s*(?:و\s*)?(نص|نصف)?$/);if(!m||(m[1]===undefined&&m[2]===undefined))return NaN;return (m[1]!==undefined?Number(m[1]):0)+(m[2]?0.5:0)}

async function saveItem(){const name=$('e_name').value.trim(),category=$('e_cat').value.trim();if(!name){$('e_msg').textContent='اكتب اسم الصنف';return}if(!category){$('e_msg').textContent='اكتب القسم';return}
const pr=$('e_price').value.trim();const prn=pr===''?null:numAr(pr);if(pr!==''&&!(prn>=0)){$('e_msg').textContent='السعر لازم رقم (مثلاً 150) أو «نص»، أو سيبه فاضي';return}
const it={id:draft.id||('i'+Date.now().toString(36)),name,category,en:(draft&&draft.en)||'',catEn:(draft&&draft.catEn)||'',notes:$('e_notes').value,price:prn,unit:$('e_unit').value,available:$('e_av').checked,photos:draft.photos};
const items=ITEMS.map(x=>x.id===editing?it:x);if(!editing)items.push(it);const c=clean(items);if(!c){$('e_msg').textContent='بيانات غير صالحة';return}
$('e_msg').textContent='جاري الحفظ...';const err=await persist(c);if(err){$('e_msg').textContent=err;return}
ownRender();page('items')}
return [clean, numAr, saveItem];
});
