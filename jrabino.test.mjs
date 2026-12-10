import test from 'node:test';
import {deepEqual,equal,match,doesNotMatch,ok} from 'node:assert/strict';
import {formatPrice,captions,fields} from './jrabino-data.mjs';

test('normalize Arabic, Persian and Western digits and reject malformed prices',()=>{
  for(const raw of ['٤٬٢٠٠٬٠٠٠','۴٬۲۰۰٬۰۰۰','4,200,000','4200000'])equal(formatPrice(raw),'4,200,000');
  for(const raw of ['','٤٫٥','-49','4M','123456789012345']) equal(formatPrice(raw),'');
});

test('captions preserve field order, platform hashtags and no emoji',()=>{
  const values={name:'Sample X 📱',condition:'مستعمل',deal:'both',price:'٥٠٠٠',currency:'جنيه سوداني',location:'المدينة',contact:'+0000000000',display:'120Hz',processor:'Processor',memory:'12GB',cameras:'50MP',design:'Metal',battery:'90W',networks:'5G',tags:'#جرابينو #جرابينو',igTags:'#عرض_جديد'};
  const c=captions(values);const order=['Sample X','الشاشة','المعالج','الرام والتخزين','الكاميرات','التصميم','البطارية والشحن','الشبكات','السعر','المكان','للتواصل','#جرابينو'];
  for(let i=0;i<order.length-1;i++)ok(c.facebook.indexOf(order[i])>=0&&c.facebook.indexOf(order[i])<c.facebook.indexOf(order[i+1]));
  match(c.instagram,/#عرض_جديد/);doesNotMatch(c.facebook,/#عرض_جديد|📱/u);
  equal(c.facebook.match(/#جرابينو/g).length,1);
  deepEqual(c.story.split('\n'),['Sample X للبيع أو المقايضة','مستعمل','5,000 جنيه سوداني','المدينة: +0000000000']);
});

test('Threads trims entire optional lines and never drops contact or price',()=>{
  const dense=Object.fromEntries(Object.entries(fields).map(([key,[,,len]])=>[key,'ج'.repeat(len)]));
  dense.name='Example';dense.price='4200000';dense.contact='+0000000000';
  const {threads}=captions(dense);
  ok(Array.from(threads).length<=500);match(threads,/Example/);match(threads,/4,200,000/);match(threads,/\+0000000000/);
});

test('blank fields do not produce empty spec or contact lines',()=>{
  equal(captions({name:'Example'}).facebook,'Example');
  deepEqual(captions({}),{facebook:'',instagram:'',threads:'',story:''});
});
