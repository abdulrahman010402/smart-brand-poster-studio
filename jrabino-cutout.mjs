import {asBlob,raster} from './jrabino-poster.mjs';
let worker, sequence=0;
const half=320;
async function infer(image){
  const small=document.createElement('canvas');small.width=small.height=half;
  const ctx=small.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,half,half);ctx.drawImage(image,0,0,half,half);
  const pixels=ctx.getImageData(0,0,half,half).data;
  const runner=worker ||= new Worker(new URL('./jrabino-mask-worker.mjs',import.meta.url),{type:'module'});
  const id=++sequence;
  return new Promise((resolve,reject)=>{
    const done=()=>{clearTimeout(deadline);runner.removeEventListener('message',message);runner.removeEventListener('error',failed);};
    const failed=()=>{done();runner.terminate();worker=null;reject(new Error('Cutout engine unavailable'));};
    const message=event=>{if(event.data.id!==id)return;done();event.data.error ? reject(new Error(event.data.error)):resolve(event.data.mask);};
    const deadline=setTimeout(failed,150_000);
    runner.addEventListener('message',message);runner.addEventListener('error',failed);
    runner.postMessage({id,pixels},[pixels.buffer]);
  });
}
export async function removeBackground(blob){
  const img=await raster(blob), alpha=await infer(img);
  const tiny=document.createElement('canvas');tiny.width=tiny.height=half;
  const t=tiny.getContext('2d'), mask=t.createImageData(half,half);
  for(let i=0;i<alpha.length;i++) mask.data[i*4+3]=alpha[i];t.putImageData(mask,0,0);
  const output=document.createElement('canvas');output.width=img.naturalWidth;output.height=img.naturalHeight;
  const ctx=output.getContext('2d');ctx.drawImage(img,0,0);
  ctx.globalCompositeOperation='destination-in';ctx.imageSmoothingQuality='high';ctx.drawImage(tiny,0,0,output.width,output.height);
  return asBlob(output);
}
