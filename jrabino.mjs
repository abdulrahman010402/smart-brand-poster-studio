import {fields,basicFields,specFields,statuses,newProduct,formatPrice,captions,openDrafts,draftOp} from './jrabino-data.mjs';
import {zipSync,strToU8} from './jrabino-zip.mjs';
import {renderPoster,normalizePhoto,asBlob} from './jrabino-poster.mjs';
const $=id=>document.getElementById(id);
const el=(tag,text)=>{const node=document.createElement(tag);if(text)node.textContent=text;return node;};
let current=newProduct(), db, drafts=[], picture='post', platform='facebook', rendering=0, isDirty=false, busy=false, exporting=false;
let urls=[], paintTimer;
const status=(id,message)=>{$(id).textContent=message;};
const snapshot=()=>({...current,values:{...current.values},photos:current.photos.map(p=>({...p}))});
function makeInput(key){
  const [title,placeholder,max]=fields[key], label=el('label');label.className='field';
  if(['name','condition'].includes(key))label.classList.add('wide');
  label.append(el('span',title));
  const node=el(key==='deal'?'select':'input');node.name=key;node.id=`f-${key}`;
  if(key==='deal') for(const [value,text] of Object.entries({sale:'بيع',swap:'مقايضة',both:'بيع أو مقايضة',none:'بدون تحديد'})){const opt=el('option',text);opt.value=value;node.append(opt);}
  else{node.maxLength=max;node.placeholder=placeholder;node.dir=['contact','price'].includes(key)?'ltr':'auto';}
  if(key==='price')node.inputMode='numeric';
  if(key==='contact')node.inputMode='tel';
  if(['name','price'].includes(key))node.setAttribute('aria-required','true');
  label.append(node);return label;
}
$('basics').append(...basicFields.map(makeInput));$('specs').append(...specFields.map(makeInput));
function updateButtons(){
  $('save').disabled=!db || busy || !isDirty;
  $('delete').hidden=!current.id;
  $('delete').disabled=!db || busy;
  $('new').disabled=busy;
  $('drafts').disabled=busy || !drafts.length;
  $('photos').disabled=busy || current.photos.length>=4;
  const needed=[!current.values.name?.trim() && 'اسم المنتج',!formatPrice(current.values.price) && 'سعر بالأرقام',!current.photos.length && 'صورة واحدة على الأقل'].filter(Boolean);
  for(const id of ['download-post','download-story','download-pack']) $(id).disabled=needed.length>0 || busy || exporting;
  status('export-note',needed.length?`للتنزيل أضف: ${needed.join('، ')}.`:'بوست 4:5 وستوري 9:16، العرض 1080 بكسل للاتنين.');
}
function updateCaption(){
  const value=captions(current.values)[platform];$('caption').value=value;$('copy').disabled=!value;
  status('caption-count',value ? `${Array.from(value).length}${platform==='threads'?' / 500':''} حرف`:'');
}
function updatePreview(){
  const generation=++rendering;
  clearTimeout(paintTimer);
  paintTimer=setTimeout(async()=>{
    try{
      const render=await renderPoster(document.createElement('canvas'),snapshot(),picture);
      if(generation!==rendering)return;
      const target=$('poster');target.width=render.width;target.height=render.height;
      target.getContext('2d').drawImage(render,0,0);
    }catch{status('export-state','المعاينة ما اشتغلت. أعد تحميل الصفحة وحاول مرة أخرى.');}
  },80);
}
function onChange(){isDirty=true;status('save-state','في تغييرات لسه ما اتحفظت.');updateButtons();updateCaption();updatePreview();}
function fillDraftSelector(){
  const selected=current.id || '', list=$('drafts');list.replaceChildren();
  const empty=el('option','مسودة جديدة');empty.value='';list.append(empty);
  for(const draft of drafts){const opt=el('option',`${draft.values.name?.trim() || 'بدون اسم'} · ${statuses[draft.status] || statuses.draft}`);opt.value=draft.id;list.append(opt);}
  list.value=selected;updateButtons();
}
async function reloadDrafts(){drafts=(await draftOp(db,'getAll')).sort((a,b)=>b.updated-a.updated);fillDraftSelector();}
function control(text,click){const b=el('button',text);b.type='button';b.disabled=busy;b.addEventListener('click',click);return b;}
function updatePhotos(){
  for(const url of urls)URL.revokeObjectURL(url);urls=[];
  const list=$('photo-list');list.replaceChildren();
  current.photos.forEach((p,i)=>{
    const wrapper=el('div');wrapper.className='photo';const img=el('img');img.alt=`صورة المنتج ${i+1}${p.cutout?' بدون خلفية':''}`;
    const url=URL.createObjectURL(p.cutout || p.original);urls.push(url);img.src=url;
    const info=el('p',p.cutout?'بدون خلفية':`صورة ${i+1}`);info.className='hint';
    const controls=el('div');controls.className='controls';
    const remove=control('إزالة',()=>{current.photos.splice(i,1);updatePhotos();onChange();});remove.setAttribute('aria-label',`إزالة الصورة ${i+1}`);
    const mask=control(p.cutout?'استرجاع الأصل':'تفريغ',async()=>{
      if(p.cutout){delete p.cutout;status('photo-state','رجّعنا الصورة الأصلية.');updatePhotos();onChange();return;}
      busy=true;updateButtons();updatePhotos();status('photo-state','جارٍ تحميل أداة التفريغ ومعالجة الصورة على الجهاز…');
      try{const {removeBackground}=await import('./jrabino-cutout.mjs');p.cutout=await removeBackground(p.original);onChange();status('photo-state','تم التفريغ. راجع الحواف أو استرجع الأصل لو النتيجة ما مناسبة.');}
      catch(error){console.warn('Cutout failed',error);status('photo-state','ما قدرنا نفرّغ الصورة. جرّب بعد التحقق من الاتصال أو استخدم الأصل.');}
      finally{busy=false;updateButtons();updatePhotos();}
    });
    mask.setAttribute('aria-label',`${p.cutout?'استرجاع أصل':'تفريغ خلفية'} الصورة ${i+1}`);
    controls.append(mask,remove);
    if(i>0){const first=control('أول صورة',()=>{current.photos.unshift(...current.photos.splice(i,1));updatePhotos();onChange();});first.setAttribute('aria-label',`اجعل الصورة ${i+1} أول صورة`);controls.append(first);}
    wrapper.append(img,info,controls);list.append(wrapper);
  });
  status('photo-count',`${current.photos.length} / 4`);
}
function show(newValue){
  current=newValue ? {...newValue,values:{...newValue.values},photos:newValue.photos.map(p=>({...p}))}:newProduct();
  isDirty=false;
  for(const key of Object.keys(fields))$(`f-${key}`).value=current.values[key]||'';
  $('state').value=current.status;status('save-state',current.id?'محفوظة في المتصفح.':'مسودة جديدة.');status('photo-state','');status('export-state','');
  fillDraftSelector();updatePhotos();updateCaption();updatePreview();
}
$('product').addEventListener('submit',event=>event.preventDefault());
$('product').addEventListener('input',event=>{const node=event.target;if(!fields[node.name])return;current.values[node.name]=node.value;onChange();});
$('state').addEventListener('change',event=>{current.status=event.target.value;onChange();});
$('new').addEventListener('click',()=>{if(!isDirty || confirm('تغييراتك ما اتحفظت. تفتح منتج جديد؟')){show();$('f-name').focus();}});
$('drafts').addEventListener('change',event=>{const id=event.target.value;if(isDirty&&!confirm('تغييراتك ما اتحفظت. تفتح مسودة تانية؟')){event.target.value=current.id||'';return;}show(drafts.find(p=>p.id===id));});
$('save').addEventListener('click',async()=>{
  busy=true;updateButtons();updatePhotos();const record={...snapshot(),id:current.id || crypto.randomUUID(),updated:Date.now()};
  try{
    await draftOp(db,'put',record);current.id=record.id;
    // Keep any typing that happened while the IndexedDB write was in progress.
    isDirty=current.status!==record.status || JSON.stringify(current.values)!==JSON.stringify(record.values);
    await reloadDrafts();status('save-state',isDirty?'اتحفظت المسودة، وفي تغييرات أحدث لسه ما اتحفظت.':'اتحفظت المسودة على جهازك.');
  }catch{status('save-state','تعذّر الحفظ المحلي. اتأكد من مساحة المتصفح وحاول تاني.');}
  finally{busy=false;updateButtons();updatePhotos();}
});
$('delete').addEventListener('click',async()=>{
  if(!confirm('تحذف المسودة دي وصورها من هذا المتصفح؟'))return;
  busy=true;updateButtons();updatePhotos();
  try{await draftOp(db,'delete',current.id);show();await reloadDrafts();status('save-state','اتحذفت المسودة.');}
  catch{status('save-state','ما قدرنا نحذف المسودة. حاول تاني.');}
  finally{busy=false;updateButtons();updatePhotos();}
});
$('photos').addEventListener('change',async event=>{
  const all=[...event.target.files];event.target.value='';
  if(!all.length)return;
  busy=true;updateButtons();updatePhotos();const free=4-current.photos.length;
  const selected=all.slice(0,free);let added=0,skipped=all.length-selected.length;
  for(const file of selected){
    if(!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size>20*1024*1024){skipped++;continue;}
    try{current.photos.push({original:await normalizePhoto(file)});added++;}catch{skipped++;}
  }
  busy=false;updatePhotos();if(added)onChange();else updateButtons();
  status('photo-state',[added?'اتضافت الصور.':'',skipped?'بعض الصور ما اتضافت. الحد ٤ صور و٢٠ ميغابايت للصورة. الصيغ: JPEG / PNG / WebP.':''].filter(Boolean).join(' '));
});
function choices(container,key,onChoose){$(container).addEventListener('click',event=>{
  const b=event.target.closest(`button[data-${key}]`);if(!b)return;
  $(container).querySelectorAll('button').forEach(node=>node.setAttribute('aria-pressed',String(b===node)));onChoose(b.dataset[key]);
});}
choices('preview-choices','picture',value=>{picture=value;updatePreview();});
choices('caption-choices','caption',value=>{platform=value;updateCaption();});
$('copy').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText($('caption').value);status('caption-count','اتنسخ النص.');}
  catch{$('caption').focus();$('caption').select();status('caption-count','النص محدد. انسخه من قائمة الجهاز.');}
});
function download(blob,filename){
  const url=URL.createObjectURL(blob), a=el('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
const posterBlob=async(product,mode)=>asBlob(await renderPoster(document.createElement('canvas'),product,mode));
async function exportFiles(kind){
  exporting=true;updateButtons();status('export-state','جارٍ تجهيز الملفات…');const product=snapshot();
  try{
    if(kind==='pack'){
      const [post,story]=await Promise.all([posterBlob(product,'post'),posterBlob(product,'story')]);
      const text=captions(product.values), files={'post-4x5.png':new Uint8Array(await post.arrayBuffer()),'story-9x16.png':new Uint8Array(await story.arrayBuffer())};
      for(const [name,value] of Object.entries(text)) files[`${name}.txt`]=strToU8('\uFEFF'+value+'\n');
      download(new Blob([zipSync(files,{level:0})],{type:'application/zip'}),'jrabino-publish-pack.zip');
    }else{download(await posterBlob(product,kind),kind==='post'?'jrabino-post-4x5.png':'jrabino-story-9x16.png');}
    status('export-state','الملف جاهز للتنزيل. ما اتنشر أي شيء.');
  }catch{status('export-state','فشل التصدير. جرّب تنزيل كل بوستر براهو.');}
  finally{exporting=false;updateButtons();}
}
for(const id of ['post','story','pack'])$(`download-${id}`).addEventListener('click',()=>exportFiles(id));
window.addEventListener('beforeunload',event=>{if(isDirty){event.preventDefault();event.returnValue='';}});
show();
try{db=await openDrafts();await reloadDrafts();}catch{status('save-state','التخزين المحلي غير متاح. تقدر تجهّز وتنزّل بدون حفظ.');}
