const scene = $('scene'), motion = $('motion');
let still = localStorage.getItem('motion') === 'off' ||
  (!localStorage.getItem('motion') && matchMedia('(prefers-reduced-motion: reduce)').matches);
let media, objectURL;
for(let i=0;i<14;i++){
  const dot=document.createElement('i');
  dot.style.left=((i*37+13)%94+3)+'%';
  dot.style.top=((i*53+19)%90+5)+'%';
  $('fireflies').append(dot);
}
function playState(){
  const unfocused=!document.hasFocus()&&!document.body.classList.contains('wallDisplay');
  const pause = still || document.hidden || unfocused || document.body.classList.contains('eco');
  scene.classList.toggle('still',pause);
  motion.innerHTML = svg(still?'M6 4v16l14-8z':'M8 5v14M16 5v14');
  motion.title = still?'Play wallpaper':'Pause wallpaper';
  motion.setAttribute('aria-label',motion.title);
  if(media?.tagName==='VIDEO'){
    if(pause||$('world').value) media.pause();
    else media.play().catch(e=>{if(e.name!=='AbortError')toast('Use Play to start your wallpaper.');});
  }
  if(media?.tagName==='IMG'){
    const frame = $('freeze');
    if(pause && !frame && /\.(gif|webp)$/i.test(media.srcName||'')){
      const c=document.createElement('canvas');
      c.id='freeze';
      const ratio=Math.min(1,1920/Math.max(media.naturalWidth,media.naturalHeight));
      c.width=Math.max(1,Math.round(media.naturalWidth*ratio));
      c.height=Math.max(1,Math.round(media.naturalHeight*ratio));
      c.getContext('2d').drawImage(media,0,0,c.width,c.height);
      scene.append(c);
      media.hidden=true;
    }else if(!pause){frame?.remove();media.hidden=false;}
  }
}
motion.onclick=()=>{
  still=!still;
  localStorage.setItem('motion',still?'off':'on');
  playState();
};
document.addEventListener('visibilitychange',playState);
window.addEventListener('focus',playState);
window.addEventListener('blur',playState);

playState();
function storage(file,key="selected"){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open('StudyGuardWallpapers',1);
    open.onupgradeneeded=()=>open.result.createObjectStore('files');
    open.onerror=()=>reject(open.error);
    open.onsuccess=()=>{
      const db=open.result;
      const tx=db.transaction('files',file===undefined?'readonly':'readwrite');
      const files=tx.objectStore('files');
      const request=file===undefined?files.get(key):file?files.put(file,key):files.delete(key);
      tx.oncomplete=()=>resolve(request.result);
      tx.onabort=()=>reject(tx.error);
      db.close();
    };
  });
}
let revision=0;
async function showMedia(file,save,preset='local'){
  const request=++revision;
  let next,url;
  if(file){
    const video=/\.(mp4|webm)$/i.test(file.name);
    if(!video && !/\.(gif|webp|jpe?g|png)$/i.test(file.name)) return toast('Choose a supported image or video.');
    next=document.createElement(video?'video':'img');
    next.srcName=file.name;
    next.loop=next.muted=next.playsInline=true;
    url=URL.createObjectURL(file);
    try{
      await new Promise((resolve,reject)=>{
        next.onloadeddata=next.onload=resolve;
        next.onerror=reject;
        next.src=url;
      });
    }catch{
      URL.revokeObjectURL(url);
      return toast('Cannot read this file. Try an H.264 MP4 or a GIF.');
    }
  }
  if(request!==revision){if(url)URL.revokeObjectURL(url);return;}
  if(save){
    window.clearWorld?.();
    try{ await storage(file); }
    catch{ if(url) URL.revokeObjectURL(url); return toast('Could not save wallpaper. Check free space.'); }
  }
  if(request!==revision){if(url)URL.revokeObjectURL(url);return;}
  media?.pause?.();
  media?.remove();
  $('freeze')?.remove();
  if(objectURL) URL.revokeObjectURL(objectURL);
  media=next;
  objectURL=url;
  $('fireflies').hidden=!!file;
  if(media) scene.append(media);
  const selected=file?'local':preset==='sunset'?'sunset':'lake';
  scene.dataset.scene=selected;
  localStorage.setItem('wallpaperScene',selected);
  document.querySelectorAll('[data-scene].sceneChoice').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scene===selected));
  $('wallName').textContent=file?.name || (selected==='lake'?'Lake Como':'Sunset');
  motion.hidden=!file || /\.(jpe?g|png)$/i.test(file.name);
  playState();
}
$('chooseMedia').onclick=()=>$('mediaFile').click();
$('mediaFile').onchange=e=>{
  const file=e.target.files[0];
  if(file) showMedia(file,true);
  e.target.value='';
};
$('resetMedia').onclick=()=>showMedia(null,true,'lake');
const savedScene=localStorage.getItem('wallpaperScene')||'local';
async function selectWallpaper(value){
  if(value!=='local') return showMedia(null,false,value);
  const before=revision;
  try{
    const file=await storage();
    if(before!==revision)return;
    if(file) await showMedia(file,false);
    else await showMedia(null,false,'lake');
  }catch{
    toast('Wallpaper could not be loaded.');
  }
}
document.querySelectorAll('.landscapes button').forEach(b=>{
  b.classList.add('sceneChoice');
  b.onclick=async()=>{
    window.clearWorld?.();
    if(b.dataset.scene==='local'){
      try{
        const file=await storage();
        if(!file)return $('mediaFile').click();
        return showMedia(file,false);
      }catch{return $('mediaFile').click();}
    }
    selectWallpaper(b.dataset.scene);
  };
});
$('shade').value=localStorage.getItem('wallpaperShade')||'10';
$('shade').oninput=()=>{
  const value=$('shade').value;
  $('shadeValue').value=value+'%';
  scene.style.setProperty('--shade',value/100);
  localStorage.setItem('wallpaperShade',value);
};
$('shade').oninput();
selectWallpaper(savedScene);
