// Optimize files on the administrator's device before sending them to R2.
// Keep an already smaller original rather than degrading it unnecessarily.
const LIMIT=24*1024*1024;
const targetImage=420*1024;
const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
const extension=(name,ext)=>name.replace(/\.[^.]*$/,'')+'.'+ext;
const fit=(width,height,max)=>{const scale=Math.min(1,max/Math.max(width,height));return [Math.max(1,Math.round(width*scale)),Math.max(1,Math.round(height*scale))]};
function timeLimit(promise,ms,message){
 let timer;
 return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(message)),ms)})]).finally(()=>clearTimeout(timer));
}
const encode=(canvas,mime,quality)=>new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('Could not read the image.')),mime,quality));
async function imageFile(file){
 if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('Choose a JPG, PNG or WebP image.');
 const url=URL.createObjectURL(file),image=new Image();
 try{
  await timeLimit(new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(Error('This image could not be opened.'));image.src=url}),20000,'This image could not be opened.');
  let [w,h]=fit(image.naturalWidth,image.naturalHeight,1600);
  if(w===image.naturalWidth&&h===image.naturalHeight&&file.size<=targetImage)return file;
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  if(!ctx)throw Error('Image processing is unavailable.');
  let best=null;
  for(let pass=0;pass<4;pass++){
   canvas.width=w;canvas.height=h;ctx.drawImage(image,0,0,w,h);
   for(const q of [.85,.75,.65]){
    let candidate=await encode(canvas,'image/webp',q);
    // Older browsers can return PNG when WebP encoding is not supported.
    if(!best||candidate.size<best.size)best=candidate;
    if(candidate.size<=targetImage)break;
   }
   if(best.size<=targetImage||Math.max(w,h)<=900)break;
   [w,h]=fit(w,h,Math.max(900,Math.floor(Math.max(w,h)*.8)));
  }
  if(!best||best.size>=file.size)return file;
  const types={'image/webp':'webp','image/png':'png','image/jpeg':'jpg'};
  if(!types[best.type])return file;
  return new File([best],extension(file.name,types[best.type]),{type:best.type});
 }finally{URL.revokeObjectURL(url)}
}
async function videoFile(file){
 const Recorder=globalThis.MediaRecorder, Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
 if(!Recorder||!Audio)return file;
 const mime=['video/mp4;codecs=avc1.42001f,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm'].find(t=>Recorder.isTypeSupported(t));
 if(!mime)return file;
 const url=URL.createObjectURL(file),video=document.createElement('video');
 let context,stream,recorder,raf,source,finished=false,visibility=false;
 try{
  context=new Audio(); // Route audio into the recording, never to the speakers.
  await timeLimit(context.resume(),5000,'Video preparation unavailable.');
  video.preload='auto';video.playsInline=true;video.style.cssText='position:fixed;width:1px;height:1px;left:-9999px;top:0;pointer-events:none;opacity:0';
  document.body.appendChild(video);
  await timeLimit(new Promise((resolve,reject)=>{video.onloadeddata=resolve;video.onerror=()=>reject(Error('This video could not be opened.'));video.src=url;video.load()}),30000,'This video could not be opened.');
  if(!Number.isFinite(video.duration)||video.duration<=0||!video.videoWidth)return file;
  const duration=video.duration;
  // Retain small, already optimized clips. Limit longer videos to a conservative bitrate.
  const sourceBps=file.size*8/duration;
  if(file.size<=LIMIT&&Math.max(video.videoWidth,video.videoHeight)<=1280&&sourceBps<=1050000)return file;
  const [w0,h0]=fit(video.videoWidth,video.videoHeight,1280),w=Math.max(2,Math.floor(w0/2)*2),h=Math.max(2,Math.floor(h0/2)*2);
  const audioBps=64000,videoBps=clamp(Math.floor(Math.min(1150000,sourceBps*.72,(20*1024*1024*8/duration)-audioBps)),120000,1150000);
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');if(!ctx||!canvas.captureStream)return file;
  ctx.drawImage(video,0,0,w,h);
  stream=canvas.captureStream(24);
  source=context.createMediaElementSource(video);
  const destination=context.createMediaStreamDestination();source.connect(destination);
  destination.stream.getAudioTracks().forEach(track=>stream.addTrack(track));
  recorder=new Recorder(stream,{mimeType:mime,videoBitsPerSecond:videoBps,audioBitsPerSecond:audioBps});
  const chunks=[];let total=0;
  const output=new Promise((resolve,reject)=>{
   recorder.ondataavailable=e=>{if(e.data.size){chunks.push(e.data);total+=e.data.size;if(total>LIMIT&&recorder.state!=='inactive')recorder.stop()}};
   recorder.onerror=()=>reject(Error('Video processing unavailable.'));
   recorder.onstop=()=>resolve(new Blob(chunks,{type:recorder.mimeType||mime}));
   video.onerror=()=>reject(Error('Video could not be processed.'));
   video.onended=()=>{finished=true;if(recorder.state!=='inactive')recorder.stop()};
  });
  // Handle errors even if playback itself is blocked before the result is awaited.
  output.catch(()=>{});
  const draw=()=>{if(video.paused||video.ended)return;ctx.drawImage(video,0,0,w,h);raf=requestAnimationFrame(draw)};
  const onVisibility=()=>{if(document.hidden)visibility=true};
  document.addEventListener('visibilitychange',onVisibility);
  try{
   recorder.start(1000);
   await timeLimit(video.play(),10000,'Video playback unavailable.');
   draw();
   const blob=await timeLimit(output,Math.ceil((duration+25)*1000),'Video processing timed out.');
   // Never use an incomplete or background-throttled recording.
   if(!finished||visibility||!blob.size||blob.size>=file.size||blob.size>LIMIT)return file;
   const type=blob.type.startsWith('video/mp4')?'video/mp4':'video/webm';
   return new File([blob],extension(file.name,type==='video/mp4'?'mp4':'webm'),{type});
  }finally{document.removeEventListener('visibilitychange',onVisibility)}
 }catch{return file}
 finally{
  if(raf!=null)cancelAnimationFrame(raf);
  if(recorder&&recorder.state!=='inactive'){try{recorder.stop()}catch{}}
  video.pause();video.removeAttribute('src');video.load();video.remove();
  stream?.getTracks().forEach(t=>t.stop());
  try{source?.disconnect()}catch{}
  if(context)context.close().catch(()=>{});
  URL.revokeObjectURL(url);
 }
}
export async function optimizeUpload(file){
 if(!file||!file.size)throw Error('Select a valid file.');
 let result;
 if(file.type.startsWith('image/'))result=await imageFile(file);
 else if(['video/mp4','video/webm'].includes(file.type))result=await videoFile(file);
 else throw Error('Choose a JPG, PNG, WebP, MP4 or WebM file.');
 if(result.size>LIMIT)throw Error('This file is too large to upload. Choose a shorter video or smaller file (24 MB maximum).');
 return result;
}
