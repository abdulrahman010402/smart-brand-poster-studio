// Inference runs off the UI thread. Only runtime/model files are fetched.
const cdn='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
const weights='https://huggingface.co/nfa04/u2netp-onnx/resolve/8e72726f035efc3d1918c96b020d536f2b69ba0c/u2netp.onnx';
const sha='309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8';
const side=320, area=side*side;
let runtime;
async function load() {
  const [ort,response]=await Promise.all([import(cdn+'ort.wasm.min.mjs'), fetch(weights,{credentials:'omit'})]);
  if(!response.ok) throw Error('Model unavailable');
  const buffer=await response.arrayBuffer();
  const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',buffer))].map(x=>x.toString(16).padStart(2,'0')).join('');
  if(hash!==sha) throw Error('Model integrity check failed');
  ort.env.wasm.wasmPaths=cdn;
  ort.env.wasm.numThreads=1;
  const session=await ort.InferenceSession.create(buffer,{executionProviders:['wasm']});
  return {ort,session};
}
self.onmessage=async ({data:{pixels,id}})=>{
  let input;
  let out;
  try {
    const {ort,session}=await (runtime ||= load().catch(err=>{runtime=null;throw err;}));
    const means=[.485,.456,.406], std=[.229,.224,.225], planar=new Float32Array(area*3);
    let peak=1;
    for(let i=0;i<area;i++) peak=Math.max(peak,pixels[i*4],pixels[i*4+1],pixels[i*4+2]);
    for(let c=0;c<3;c++) for(let i=0;i<area;i++) planar[c*area+i]=(pixels[i*4+c]/peak-means[c])/std[c];
    input=new ort.Tensor('float32',planar,[1,3,side,side]);
    out=await session.run({[session.inputNames[0]]:input},[session.outputNames[0]]);
    const scores=out[session.outputNames[0]].data, mask=new Uint8ClampedArray(area);
    if(scores.length!==area) throw Error('Unexpected mask size');
    let min=Infinity,max=-Infinity;
    for(const s of scores){min=Math.min(min,s);max=Math.max(max,s);}
    if(!Number.isFinite(min) || max-min < .015) throw Error('No clear subject detected');
    for(let i=0;i<area;i++) mask[i]=255*Math.max(0,Math.min(1,((scores[i]-min)/(max-min)-.08)/.86));
    self.postMessage({id,mask},[mask.buffer]);
  } catch(err){self.postMessage({id,error:String(err?.message||err)});}
  finally{input?.dispose();Object.values(out||{}).forEach(tensor=>tensor.dispose());}
};
