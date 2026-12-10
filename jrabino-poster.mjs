import {model} from './jrabino-data.mjs';
export const sizes = {post:[1080,1350],story:[1080,1920]};
const ink='#f8f1ff', soft='#e0ccee', cyan='#00e5ff', purple='#9d4dff', pink='#ff2bd6';
const hasArabic = t => /\p{Script=Arabic}/u.test(t);
const fonts = {ar:'Changa, sans-serif',brand:'Orbitron, Changa, sans-serif',spec:'Rajdhani, Changa, sans-serif'};
export const raster = async blob => {
  const url=URL.createObjectURL(blob);
  const img=new Image();
  try {img.src=url; await img.decode(); return img;} finally {URL.revokeObjectURL(url);}
};
const images = new WeakMap();
function rasterCached(blob) {
  if (!images.has(blob)) images.set(blob,raster(blob).catch(()=>null));
  return images.get(blob);
}
export async function normalizePhoto(file) {
  const img=await raster(file), max=1600;
  const ratio=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(img.naturalWidth*ratio)); c.height=Math.max(1,Math.round(img.naturalHeight*ratio));
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  return asBlob(c,file.type === 'image/png' ? 'image/png':'image/webp',.9);
}
export function asBlob(canvas,type='image/png',quality) {
  return new Promise((resolve,reject)=> canvas.toBlob(b=>b ? resolve(b):reject(new Error('Image encoding failed')),type,quality));
}
function path(ctx,x,y,w,h,r) {ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function box(ctx,x,y,w,h,r,fill,stroke) {path(ctx,x,y,w,h,r);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}}
function gradient(ctx,x,y,w,h,stops) {const g=ctx.createLinearGradient(x,y,x+w,y+h);stops.forEach(([p,c])=>g.addColorStop(p,c));return g;}
function text(ctx,value,x,y,width,size,{align='center',fill=ink,font='ar',weight=700,min=18}={}) {
  if (!value) return;
  ctx.direction=hasArabic(value) ? 'rtl':'ltr';ctx.textAlign=align;ctx.textBaseline='middle';
  const apply=()=>ctx.font=`${weight} ${size}px ${fonts[font]}`;
  apply();while(size > min && ctx.measureText(value).width > width) {size-=2;apply();}
  let label=value;
  if (ctx.measureText(label).width > width) {
    const chars=Array.from(label);while(chars.length && ctx.measureText(chars.join('')+'…').width > width) chars.pop();
    label=chars.join('')+'…';
  }
  ctx.fillStyle=fill;ctx.fillText(label,x,y);
}
function glow(ctx,x,y,r,col){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);}
function photo(ctx,img,x,y,w,h,contain){
  const edge=gradient(ctx,x,y,w,h,[[0,cyan],[.5,purple],[1,pink]]);
  box(ctx,x,y,w,h,22,'#191126',edge);
  ctx.save();path(ctx,x+2,y+2,w-4,h-4,20);ctx.clip();
  const scale=(contain ? Math.min:Math.max)((w-(contain?22:0))/img.naturalWidth,(h-(contain?22:0))/img.naturalHeight);
  const iw=img.naturalWidth*scale, ih=img.naturalHeight*scale;
  ctx.drawImage(img,x+(w-iw)/2,y+(h-ih)/2,iw,ih);ctx.restore();
}
const fontReady = async () => {
  await Promise.all([document.fonts.load('800 80px Orbitron'), document.fonts.load('700 32px Rajdhani'), document.fonts.load('700 35px Changa','جرابينو')]);
};
export async function renderPoster(canvas, product, mode) {
  const [w,h]=sizes[mode];
  const [photos]=await Promise.all([Promise.all(product.photos.map(async p=>({img:await rasterCached(p.cutout || p.original),cutout:!!p.cutout}))),fontReady()]);
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d'), story=mode === 'story', v=model(product.values);
  ctx.fillStyle='#0a0714';ctx.fillRect(0,0,w,h);
  glow(ctx,950,160,1050,'#4a2684');glow(ctx,50,h*.66,610,'#0b4a61');glow(ctx,w,h,740,'#64154f');
  ctx.lineWidth=1;ctx.strokeStyle='#ebe2ff10';ctx.beginPath();
  for(let x=0;x<=w;x+=54){ctx.moveTo(x,0);ctx.lineTo(x,h);}for(let y=0;y<=h;y+=54){ctx.moveTo(0,y);ctx.lineTo(w,y);}ctx.stroke();
  const m=48, span=w-2*m, top=story ? 250:61;
  const tag=[v.deal,v.location].filter(Boolean).join(' · ');
  text(ctx,'جرابينو', w-m,top+20,220,33,{align:'right'});
  text(ctx,'JRABINO', w-m-146,top+20,205,23,{font:'brand',align:'right'});
  if(tag){ctx.lineWidth=2;box(ctx,m,top-5,360,49,24,'#091322ac',cyan);text(ctx,tag,m+180,top+20,336,29,{fill:cyan});}
  const nameFill=gradient(ctx,m,0,span,0,[[0,cyan],[.55,purple],[1,pink]]);
  text(ctx,v.name || 'اسم المنتج',w/2,top+123,span,114,{font:hasArabic(v.name || 'اسم المنتج')?'ar':'brand',fill:nameFill,weight:800,min:38});
  text(ctx,v.condition,w/2,top+206,span,34,{fill:soft,min:22});
  const start=top+250, galleryHeight=story ? 805:483, validPhotos=photos.filter(p=>p.img), count=validPhotos.length;
  if(count===0){ctx.lineWidth=2;ctx.setLineDash([14,9]);box(ctx,m,start,span,galleryHeight,27,'#151025a0','#8865ad');ctx.setLineDash([]);text(ctx,'أضف صور المنتج للمعاينة',w/2,start+galleryHeight/2,span-42,38,{fill:soft});}
  else {
    const gap=14, columns=story ? (count===1?1:2) : count, rows=story && count>2?2:1;
    const pw=(span-(columns-1)*gap)/columns, ph=(galleryHeight-(rows-1)*gap)/rows;
    validPhotos.forEach((p,i)=>{
      const finalSingle=story && count===3 && i===2;
      ctx.lineWidth=3;photo(ctx,p.img,finalSingle?m:w-m-pw-(i%columns)*(pw+gap),start+Math.floor(i/columns)*(ph+gap),finalSingle?span:pw,ph,p.cutout);
    });
  }
  const list=[['المعالج',v.processor],['الرام والتخزين',v.memory],['البطارية والشحن',v.battery], ...(!story ? [['الشاشة',v.display],['الكاميرات',v.cameras],['الشبكات',v.networks]]:[])].filter(([,value])=>value);
  const cardW=(span-24)/3, cardH=story ? 96:80, specY=start+galleryHeight+24;
  list.forEach(([label,value],i)=>{
    const y=specY+Math.floor(i/3)*(cardH+12),x=w-m-cardW-(i%3)*(cardW+12);
    ctx.lineWidth=1.6;box(ctx,x,y,cardW,cardH,16,'#241937dd','#8155ad');
    text(ctx,value,x+cardW/2,y+cardH*.40,cardW-22,30,{font:'spec',min:19});
    text(ctx,label,x+cardW/2,y+cardH*.76,cardW-20,21,{fill:soft});
  });
  const priceY=story?1564:1103;
  if(v.price){const g=gradient(ctx,m,priceY,span,0,[[0,'#8432df'],[1,'#d000a4']]);box(ctx,m,priceY,span,99,24,g);text(ctx,'السعر',w-m-26,priceY+49,130,28,{align:'right'});text(ctx,v.price,m+25,priceY+50,440,56,{font:'brand',weight:900,align:'left',min:26});text(ctx,v.currency,m+582,priceY+50,245,29,{min:20});}
  if(v.contact || v.location){ctx.lineWidth=3;box(ctx,m,priceY+118,span,83,22,'#10172acb',cyan);text(ctx,v.contact || v.location,w/2,priceY+159,span-42,v.contact?48:37,{font:v.contact?'brand':'ar',min:24});}
  return canvas;
}
