const backdrop=document.createElement('div');
backdrop.id='worldLayer';scene.append(backdrop);
let hoursEarned=0,finishes=0;
const repeatArt=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function art(type){
 const space=type==='Orbit',forest=type==='Forest'||type==='Alpine dusk',room=type==='Bedroom',kyoto=type==='Kyoto',cafe=type==='Rainy cafe';
 const season=Math.floor(hoursEarned/5)%4;
 const tint=type==='Alpine dusk'?'#29154b':forest?['#255368','#376766','#a95746','#53648b'][season]:space?'#060e28':'#292344';
 const sunset=type==='Alpine dusk'?'#dc7390':space?'#593e8d':forest?['#ffcc9e','#ffdc94','#ffad72','#aeceff'][season]:'#ff9981';
 let out='<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky'+type.replaceAll(' ','')+'" x2="0" y2="1"><stop stop-color="'+tint+'"/><stop offset=".7" stop-color="'+sunset+'"/><stop offset="1" stop-color="#192445"/></linearGradient></defs>';
 const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const orb=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>';
 out+=rect(0,0,1440,900,'url(#sky'+type.replaceAll(' ','')+')');
 out+='<g class="twinkle">'+repeatArt(space?440:88,i=>orb(i*997%1440,i*i*13%(space?900:350),.4+i%4*.42,'#fff8de'))+'</g>';
 const x=space?1030:930;
 out+=repeatArt(9,i=>orb(x,317,85+i*18,'#ffdaa30a'))+orb(x,317,space?150:85,'#ffebbf');
 if(space){
   out+='<g class="driftWorld"><ellipse cx="1030" cy="317" rx="291" ry="57" transform="rotate(-22 1030 317)" fill="none" stroke="#eec7aa" stroke-width="20"/></g>';
   out+=orb(260,1740,1130,'#8ddafe')+orb(260,1751,1130,'#17203f')+orb(268,1780,1130,'#0a1129');
 }else{
   out+='<g class="driftWorld">'+repeatArt(15,i=>rect(i*301%1400,152+i*163%313,60+i*49%330,3+i%6,'#fff1df25',6))+'</g>';
   for(let j=0;j<4;j++)out+=path('M0 900 '+repeatArt(38,i=>'L'+i*40+' '+(435+j*85+80*Math.sin(i*.31+j)+20*Math.sin(i*3.1+j)))+' V900Z',['#7a638076','#564966b5','#393856','#182c48'][j]);
   if(type==='Alpine dusk'){
     out+=path('M0 650L345 251L516 535L672 389L947 590L1144 279L1440 625V710H0Z','#554368')+path('M261 348L345 251L416 368L359 326L333 350L314 329Z M1066 402L1144 279L1242 394L1166 352L1142 381L1122 340Z','#ffd8df');
   }
   if(forest){
     out+=path('M0 741 Q750 623 1440 716V900H0Z','#61788b')+'<g class="twinkle">'+repeatArt(50,i=>rect(600+i*71%515,711+i*53%185,15+i*7%85,2,'#ffdda69c'))+'</g>';
     for(let i=0;i<Math.min(240,60+finishes*6);i++){
       let a=i*997%1450,y=715+(i%42)*6+Math.sin(i)*18;
       if(a>510&&a<1120)y=669+Math.sin(i)*8;
       const size=.4+(i%8)*.14+(a<250||a>1210?1.3:0);
       out+='<g transform="translate('+a+' '+y+') scale('+size+')">'+path('M0 -143L-20 -80H-12L-32 -46H-21L-45 0H45L21 -46H32L12 -80H20Z',i%3===0?tint:'#132e42')+'</g>';
     }
     out+=path('M0 742Q352 642 601 900H0Z M1440 687Q1130 700 1010 900H1440Z','#132e42');
     for(let i=0;i<Math.min(6,Math.floor(hoursEarned/2));i++)out+=rect(566+83*i,647,60,46,'#33253e')+path('M'+(555+83*i)+' 650l41 -35 41 35Z','#432738')+rect(586+83*i,660,14,18,'#ffd894');
   }else{
     for(let i=0;i<23;i++){
       const a=i*66,y=415+i*109%207;
       out+=rect(a,y,68,750-y,'#29283e')+repeatArt(9,j=>rect(a+10+18*(j%3),y+14+Math.floor(j/3)*24,10,14,(i+j)%3?'#f8b691':'#484158'));
     }
     if(kyoto){
       out+=path('M0 900L650 685H810L1440 900Z','#835164');
       for(const flip of [0,1]){
         out+='<g transform="'+(flip?'translate(1440 0) scale(-1 1)':'')+'">';
         for(let i=4;i>=0;i--){
           const a=128*i,y=170+i*107,w=188-i*28;
           out+=rect(a,y,w,900-y-49*i,'#281e34')+path('M'+a+' '+y+'l'+w+' 0 33 44 -'+(w+33)+' -12Z','#161a31');
           out+=repeatArt(5,j=>rect(a+j*w/5,y+67,w/6,125-i*25,'#d27858'));
           out+='<g class="twinkle">'+orb(a+w,y+86,27-i*4,'#ffae62')+orb(a+w,y+86,41-i*7,'#ffa76635')+'</g>';
         }
         out+='</g>';
       }
       out+='<path d="M0 37Q720 345 1440 60" stroke="#291a32" fill="none" stroke-width="5"/>'+repeatArt(14,i=>orb(i*108,48+Math.sin(i*.235)*155,10,'#ffcf87'));
     }else{
       out+=rect(0,0,1440,70,'#1a172c')+rect(0,0,170,900,'#262036')+rect(1230,0,210,900,'#262036')+rect(0,682,1440,218,'#302139')+rect(0,685,1440,27,'#70454c');
       for(let i=0;i<4;i++)out+=rect(160+i*353,0,18,690,'#221b30');
       if(room){
         out+=rect(95,655,650,184,'#bb776d',35)+rect(130,596,231,94,'#fff1d6',38)+rect(303,638,472,176,'#735984',29);
         for(let i=0;i<Math.min(21,finishes);i++)out+=rect(1260+i%7*19,210+Math.floor(i/7)*96,17,62+i%4*7,['#cf6d57','#ffd794','#6b9183'][i%3],2);
         if(hoursEarned>=1)out+=rect(998,515,16,180,'#492b33')+path('M954 460H1056L1094 566H917Z','#ffd684')+orb(1006,529,135,'#ffc68627');
         if(hoursEarned>=3)out+=rect(811,585,72,110,'#bb7656',12)+repeatArt(5,i=>orb(803+i*19,574-24*Math.sin(i),24,'#478372'));
       }else{
         out+=rect(265,0,6,221,'#221b30')+orb(268,230,67,'#ffd990')+orb(268,230,125,'#ffd99022')+rect(902,593,113,108,'#f6cbad',19)+'<circle cx="1023" cy="644" r="32" stroke="#f6cbad" stroke-width="15" fill="none"/>';
         out+='<g class="driftWorld">'+repeatArt(90,i=>rect(186+i*243%1021,87+i*83%520,2,8+i%13,'#c0ebff77',2))+'</g>';
       }
     }
   }
 }
 return out+'</svg>';
}
function worldChange(){
 const type=$('world').value;
 storePrefs('living',type);
 document.body.classList.toggle('oled',type==='OLED');
 backdrop.innerHTML=type&&type!=='OLED'?art(type):'';
 $('miniScene').innerHTML=backdrop.innerHTML.replaceAll('sky','sampleSky');
 $('miniScene').hidden=!backdrop.innerHTML;
 if(type&&media?.pause)media.pause();else playState();
 $('fireflies').hidden=!!media&&!type;
 matchGlass();
}
window.clearWorld=()=>{$('world').value='';worldChange()};
$('world').onchange=worldChange;
function growWorld(s){
 hoursEarned=sum(s.history)/3600;finishes=s.history.filter(h=>h.completed).length;
 $('growth').textContent=finishes+' finishes / '+Math.floor(hoursEarned)+' hours';
 $('rewards').textContent='Finishes grow your forest and fill your bookshelf. Every 5 hours changes seasons. Unlock Aurora at 1 hour, Book font at 2, crystal glass at 3 and Alpine dusk at 5.';
 if(hoursEarned>=1&&!$('weather').querySelector('[value=Aurora]'))$('weather').add(new Option('Aurora','Aurora'));
 if(hoursEarned>=2&&!$('font').querySelector('[value=Book]'))$('font').add(new Option('Book','Book'));
 if(appearance.weather==='Aurora')$('weather').value='Aurora';
 if(appearance.font==='Book')$('font').value='Book';
 $('world').lastElementChild.disabled=hoursEarned<5;
 $('world').value=localPrefs('living','');
 if($('world').selectedOptions[0]?.disabled)$('world').value='';
 if(hoursEarned>=3&&!$('crystal')){
   $('rewards').insertAdjacentHTML('afterend','<label class="check"><input type="checkbox" id="crystal">Crystal glass</label>');
   $('crystal').checked=localPrefs('crystal',false);
   $('crystal').onchange=()=>{storePrefs('crystal',enabled('crystal'));document.body.classList.toggle('crystal',enabled('crystal'))};
   $('crystal').onchange();
 }
 worldChange();
}

function matchGlass(){
 document.body.classList.toggle('adaptive',enabled('adapt'));
 if(!enabled('adapt'))return;
 const src=media||new Image();
 function sample(){
  let accent=scene.dataset.scene==='sunset'?'#ffd6ae':'#c3eaff';
  if($('world').value)accent=$('world').value==='Orbit'?'#e4cdff':'#ffcead';
  else try{
    const ctx=document.createElement('canvas').getContext('2d');
    ctx.drawImage(src,0,0,12,12);
    const pixels=ctx.getImageData(0,0,12,12).data;
    let rgb=[0,0,0],best=-1;
    for(let i=0;i<pixels.length;i+=4){
      const p=[...pixels.slice(i,i+3)],score=Math.max(...p)-Math.min(...p);
      if(score>best){best=score;rgb=p}
    }
    accent='rgb('+rgb.map(v=>Math.round(148+v*.42)).join(',')+')';
  }catch{}
  document.body.style.setProperty('--accent',accent);
 }
 if(media||$('world').value)sample();
 else{src.onload=sample;src.src=scene.dataset.scene==='sunset'?'dusk.svg':'como.png'}
}
new MutationObserver(matchGlass).observe(scene,{attributes:true,attributeFilter:['data-scene']});
let lastNight='',lastDim='';
function lighting(){
 const hr=new Date().getHours(),t=appState.session;
 const daylight=enabled('cycle')?.77+.23*Math.max(0,Math.cos((hr-13)*Math.PI/12)):1;
 const night=((1-daylight)*0.65).toFixed(3);
 const elapsed=t?.active?(t.pause_at||nowSec())-t.start-t.paused:0;
 const dim=(.05+.34*Math.min(1,elapsed/(t?.stopwatch?3600:t?.end_timestamp-t?.start-t?.paused||1))).toFixed(3);
 if(night!==lastNight){scene.style.setProperty('--night',lastNight=night);}
 if(dim!==lastDim){scene.style.setProperty('--dim',lastDim=dim);}
}
$('cycle').onchange=lighting;$('adapt').onchange=matchGlass;
document.addEventListener('pointerdown',e=>{
 if(!enabled('ripple')||still||appearance.eco||e.target.closest('button,input,select,dialog,details'))return;
 const wave=document.createElement('i');wave.className='water';wave.style.left=e.clientX-50+'px';wave.style.top=e.clientY-50+'px';
 document.body.append(wave);setTimeout(()=>wave.remove(),900);
});
const clock=$('focusClock');
let drag,dragged=false;
function placeClock(x,y){
 const scale=$('clockSize').value/100;
 clock.style.setProperty('--cs',scale);
 for(const [axis,v,room] of [['x',x,innerWidth-clock.offsetWidth*scale],['y',y,innerHeight-clock.offsetHeight*scale-40]]){
  const max=Math.max(0,room/2);
  clock.style.setProperty('--c'+axis,Math.max(-max,Math.min(max,v))+'px');
 }
}
function restorePosition(){placeClock(...localPrefs('clockXY',[0,0]))}
new ResizeObserver(restorePosition).observe(clock);
window.addEventListener('resize',restorePosition);
$('clockSize').oninput=restorePosition;
$('centerClock').onclick=()=>{storePrefs('clockXY',[0,0]);restorePosition();toast('Timer centred.')};
clock.onpointerdown=e=>{
 const b=clock.getBoundingClientRect();dragged=false;
 drag=[e.clientX,e.clientY,b.x+b.width/2-innerWidth/2,b.y+b.height/2-innerHeight/2];clock.setPointerCapture(e.pointerId);
};
clock.onpointermove=e=>{
 if(!drag)return;
 const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.hypot(dx,dy)<4)return;
 dragged=true;placeClock(dx+drag[2],dy+drag[3]);
};
clock.onpointercancel=clock.onpointerup=()=>{
 drag=null;storePrefs('clockXY',['x','y'].map(k=>parseFloat(clock.style.getPropertyValue('--c'+k))||0));
};
clock.onclick=e=>{if(!dragged||!e.detail)leaveClock()};
$('desktopMode').onclick=()=>{
 document.body.classList.add('wallDisplay');playState();
 if(desktop)native('wall');else document.documentElement.requestFullscreen().catch(()=>{});
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('wallDisplay')){
   document.body.classList.remove('wallDisplay');playState();if(desktop)native('unwall');else if(document.fullscreenElement)document.exitFullscreen();
 }
});
$('addPlaylist').onclick=()=>$('playlist').click();
$('playlist').onchange=async e=>{
 const files=[...e.target.files];if(!files.length)return;
 try{
   await storage(files,'playlist');localStorage.slide=-1;
   $('playlistSize').textContent=files.length+' wallpapers';await nextWallpaper();
 }catch{toast('Could not store playlist. Check available space.')}
};
storage(undefined,'playlist').then(files=>$('playlistSize').textContent=files?.length?files.length+' wallpapers':'No playlist yet.').catch(()=>{});
async function nextWallpaper(){
 const files=await storage(undefined,'playlist');if(!files?.length)return;
 const i=(Number(localStorage.slide??-1)+1)%files.length;
 localStorage.slide=i;await showMedia(files[i],true);
}
$('localSong').onclick=()=>$('songFile').click();
$('songFile').onchange=e=>{
 const f=e.target.files[0];if(!f)return;
 URL.revokeObjectURL($('song').src);$('song').src=URL.createObjectURL(f);$('song').play().catch(()=>toast('Unsupported audio format.'));
};
function fadeOut(){
 const song=$('song'),v=song.volume,playing=!song.paused,mix=audio?.state==='running';
 if(!playing&&!mix)return;
 let step=20;
 const id=setInterval(()=>{
   const ratio=--step/20;
   if(playing)song.volume=v*ratio;
   if(mix)bus.gain.value=levels[0]/100*ratio;
   if(!step){
     clearInterval(id);
     if(playing){song.pause();song.volume=v}
     if(mix){if(audio.state==='running')$('sound').click();bus.gain.value=levels[0]/100}
   }
 },150);
}
