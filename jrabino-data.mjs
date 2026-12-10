export const fields = {
  name: ['اسم المنتج *', 'مثال: اسم الجهاز والموديل', 65],
  condition: ['الحالة والملحقات', 'مثال: مستعمل · كامل الملحقات', 110],
  deal: ['نوع العرض', '', 24],
  price: ['السعر *', 'مثال: 4200000', 14],
  currency: ['العملة', 'جنيه سوداني', 25],
  location: ['المكان', 'المدينة أو الحي', 45],
  contact: ['رقم التواصل', 'مع رمز الدولة، إذا لزم', 32],
  display: ['الشاشة', '', 170], processor: ['المعالج', '', 170], memory: ['الرام والتخزين', '', 135],
  cameras: ['الكاميرات', '', 170], design: ['التصميم واللون', '', 170], battery: ['البطارية والشحن', '', 170],
  networks: ['الشبكات', '', 170], tags: ['هاشتاقات أساسية', '#جرابينو', 165],
  igTags: ['هاشتاقات إضافية لإنستغرام', '', 165]
};
export const basicFields = ['name','condition','deal','price','currency','location','contact'];
export const specFields = ['display','processor','memory','cameras','design','battery','networks','tags','igTags'];
export const statuses = {draft:'مسودة',ready:'جاهز للنشر',published:'نشرته بنفسي',sold:'تم البيع'};
const dealPhrases = {sale:'للبيع', swap:'للمقايضة', both:'للبيع أو المقايضة'};
export const newProduct = () => ({id:null, status:'draft', photos:[], values:{deal:'sale',currency:'جنيه سوداني',tags:'#جرابينو'}});
const plain = (s = '') => s.replace(/\p{Extended_Pictographic}|\p{Regional_Indicator}|[\uFE0F\u200D\u20E3]/gu,'').trim();
const join = (...parts) => parts.filter(Boolean).join(' · ');
const labelled = (name, value) => value ? `${name}: ${value}` : '';
const hashtags = s => (s.match(/#[\p{L}\p{N}_]+/gu) || []);
const unique = (tags) => [...new Set(tags)].join(' ');
const digitString = (v) => v.replace(/[٠-٩۰-۹]/g, c => String(c.charCodeAt(0) % 16)).replace(/[,٬\s]/g,'');
export function formatPrice(raw = '') {
  const digits = digitString(raw.trim());
  if (!/^\d{1,14}$/.test(digits)) return '';
  return new Intl.NumberFormat('en').format(Number(digits));
}
export function model(values) {
  const v = Object.fromEntries(Object.keys(fields).map(k=>[k,plain(values[k] || '')]));
  return {...v, price:formatPrice(v.price), deal:dealPhrases[v.deal] || '', tags:hashtags(v.tags), igTags:hashtags(v.igTags)};
}
export function captions(values) {
  const v = model(values);
  if (!v.name) return {facebook:'',instagram:'',threads:'',story:''};
  const price = v.price ? [v.price,v.currency].filter(Boolean).join(' ') : '';
  const full = [v.condition ? `${v.name} (${v.condition})` : v.name,
    labelled('الشاشة', v.display), labelled('المعالج', join(v.processor, labelled('الرام والتخزين',v.memory))),
    labelled('الكاميرات',v.cameras), labelled('التصميم',v.design), labelled('البطارية والشحن',v.battery), labelled('الشبكات',v.networks),
    labelled('السعر', price && (v.deal ? `${price} (${v.deal})` : price)), join(labelled('المكان',v.location),labelled('للتواصل',v.contact))].filter(Boolean);
  const headline = [v.name,v.deal].filter(Boolean).join(' ');
  const essentials = [labelled('السعر',price),join(v.location,v.contact)].filter(Boolean);
  const lead = [headline, v.condition].filter(Boolean);
  const compact = [v.display,join(v.processor,v.memory),v.cameras,v.design,v.battery,v.networks].filter(Boolean);
  const lines = [...lead,...compact,...essentials,unique(v.tags)].filter(Boolean);
  const compactLength = () => Array.from(lines.join('\n')).length;
  // Remove full optional lines, never cut a price or contact in half.
  if (compactLength() > 500 && v.tags.length) lines.pop();
  for (let remaining = compact.length; remaining > 0 && compactLength() > 500; remaining--) lines.splice(lead.length + remaining - 1,1);
  if (compactLength() > 500 && v.condition) lines.splice(1,1);
  return {facebook:[...full,unique(v.tags)].filter(Boolean).join('\n\n'),
    instagram:[...full,unique([...v.tags,...v.igTags])].filter(Boolean).join('\n\n'),
    threads:lines.join('\n'), story:[headline,v.condition,price, v.location && v.contact ? `${v.location}: ${v.contact}` : v.location || v.contact].filter(Boolean).join('\n')};
}
export function openDrafts() {
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open('JrabinoProductStudio',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('drafts',{keyPath:'id'});
    req.onerror=()=>reject(req.error);
    req.onsuccess=()=>resolve(req.result);
  });
}
export function draftOp(db, method, key) {
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('drafts', method === 'getAll' ? 'readonly':'readwrite');
    const store=tx.objectStore('drafts');
    const request=key === undefined ? store[method]() : store[method](key);
    tx.oncomplete=()=>resolve(request.result);
    tx.onerror=()=>reject(tx.error);
    tx.onabort=()=>reject(tx.error || new Error('Storage aborted'));
  });
}
