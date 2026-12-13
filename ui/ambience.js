const appearance=localPrefs('appearance',{});
appearance.eco ??= navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=4;
function applyLook(){
  const {font,weather,cinema,glow,companion,eco}=appearance;
  const root=document.body;
  root.dataset.font=font||'Modern';
  root.dataset.weather=weather||'Fireflies';
  root.style.setProperty('--clock',({Book:'Palatino Linotype,serif',Digital:'Consolas,monospace',Serif:'Georgia,serif'})[font]||'"Segoe UI",sans-serif');
  root.style.setProperty('--weight',font==='Light'?250:500);
  root.classList.toggle('cinema',!!cinema);
  root.classList.toggle('glowing',!!glow);
  root.classList.toggle('eco',!!eco);
  $('friend').hidden=!companion;
  $('motion').disabled=!!eco;
  if(eco&&media?.tagName==='VIDEO')media.pause();
  playState();
}
$('friend').innerHTML='<svg width="72" height="68" viewBox="0 0 72 68"><ellipse cx="36" cy="61" rx="27" ry="4" fill="#12182c55"/><path d="M36 27Q16 31 12 10Q30 8 36 27Q43 6 61 7Q56 28 36 27" fill="#b8efad"/><path d="M9 47Q9 22 36 22T63 47Q63 61 36 61T9 47" fill="#fff1d7"/><g fill="#39283c"><circle cx="25" cy="41" r="3"/><circle cx="47" cy="41" r="3"/></g><path d="M32 46q4 5 8 0" fill="none" stroke="#39283c" stroke-width="2"/></svg>';
for(const id of ['font','weather','cinema','glow','companion','eco']){
  const el=$(id),prop=el.type==='checkbox'?'checked':'value';
  if(id in appearance)el[prop]=appearance[id];
  el.onchange=()=>{
    appearance[id]=el[prop];
    storePrefs('appearance',appearance);
    applyLook();
  };
}
applyLook();

const tracks=[
  ['Rain','Fine drops over a steady shower','M4 12a4 4 0 0 1 2-8 6 6 0 0 1 11 2 4 4 0 0 1 2 7M8 13l-2 5m7-4-2 6m7-5-2 4'],
  ['Embers','Low rumble with soft crackles','M13 2C15 9 4 10 5 16a7 7 0 0 0 14-2l-2-5-2 3Q17 7 13 2Z'],
  ['Brown noise','Steady, bass-heavy sound','M3 12q4-15 9 0t9 0'],
  ['Shore','Slow waves washing in and out','M2 7q3-3 6 0t6 0 6 0M2 12q3-3 6 0t6 0 6 0M2 17q3-3 6 0t6 0 6 0'],
  ['Breeze','Air drifting through trees','M2 9h12a3 3 0 1 0-3-3M4 13h15a2 2 0 1 0-2-2M3 17h10a2 2 0 1 1-2 2'],
  ['Chimes','Sparse, soft bell tones','M9 17V5l11-2v13M9 5v4l11-2M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0']
];
let audio,bus;
const levels=localPrefs('soundLevels',[25,35,0,15,0,0,0]), gains=[];
if(levels.length>tracks.length+1){
  levels.length=tracks.length+1;
  storePrefs('soundLevels',levels);
}
while(levels.length<=tracks.length)levels.push(0);
function soundBuffer(i){
  const rate=24000, size=rate*(appearance.eco?8:16);
  const buffer=audio.createBuffer(1,size,rate), samples=buffer.getChannelData(0);
  let low=0,smoothed=0,burst=0,pitch=0,age=0;
  for(let j=0;j<size;j++){
    const t=j/rate,noise=Math.random()*2-1;
    low=.985*low+.015*noise;
    smoothed=.8*smoothed+.2*noise;
    burst*=.996;
    if(Math.random()<.0004)burst=Math.random();
    let v=0;
    if(i===0)v=(noise-smoothed)*.17+smoothed*.34+burst*noise*.24;
    if(i===1)v=low*1.6+burst**3*noise*.4;
    if(i===2)v=low*2.6;
    if(i===3)v=smoothed*(.31+.25*Math.sin(t*Math.PI/4));
    if(i===4)v=(low*1.3+smoothed*.12)*(.7+.3*Math.sin(t*3*Math.PI/8));
    if(i===5){
      if(j%(rate*4)===0){pitch=[392,523.25,440,329.63][j/(rate*4)];age=0;}
      age+=1/rate;
      v=Math.sin(age*pitch*2*Math.PI)*.35*Math.min(1,age*12)*Math.exp(-1.55*age);
    }
    samples[j]=v*Math.min(1,j/260,(size-j)/260);
  }
  return buffer;
}
function changeLevel(el,i){
  el.value=levels[i];
  const output=el.parentNode.querySelector('output');
  if(output)output.value=el.value+'%';
  el.oninput=()=>{
    levels[i]=Number(el.value);
    storePrefs('soundLevels',levels);
    if(output)output.value=el.value+'%';
    if(audio){
      if(i && levels[i])startTrack(i-1);
      (i?gains[i-1]:bus).gain.setTargetAtTime(levels[i]/100,audio.currentTime,.04);
    }
  };
}
tracks.forEach(([name,description,icon],i)=>{
  const tile=document.createElement('div');
  tile.className='tech-card track';
  tile.innerHTML=svg(icon)+'<h2>'+name+'</h2><small>'+description+'</small><div class="strip"><input type="range" aria-label="'+name+'"><output></output></div>';
  $('tracks').append(tile);
  changeLevel(tile.querySelector('input'),i+1);
});
changeLevel($('master'),0);
const sources=[];
function startTrack(i){
  if(sources[i])return;
  const src=audio.createBufferSource();
  src.buffer=soundBuffer(i);
  src.loop=true;
  if(i===0){
    const pan=audio.createStereoPanner(),lfo=audio.createOscillator(),depth=audio.createGain();
    lfo.frequency.value=.056;depth.gain.value=.52;
    lfo.connect(depth).connect(pan.pan);lfo.start();src.connect(pan).connect(gains[i]);
  }else src.connect(gains[i]);
  src.start();
  sources[i]=src;
}
$('sound').onclick=async()=>{
  if(!audio){
    audio=new AudioContext();
    bus=audio.createGain();
    bus.gain.value=levels[0]/100;
    bus.connect(audio.createDynamicsCompressor()).connect(audio.destination);
    tracks.forEach((_,i)=>{
      gains[i]=audio.createGain();
      gains[i].gain.value=levels[i+1]/100;
      gains[i].connect(bus);
      if(levels[i+1])startTrack(i);
    });
    await audio.resume();
  }else if(audio.state==='running')await audio.suspend();
  else await audio.resume();
  $('sound').textContent=audio.state==='running'?'Pause mix':'Play mix';
  $('view-mix').classList.toggle('playing',audio.state==='running');
};
$('resetMix').onclick=()=>{
  [$('master'),...document.querySelectorAll('#tracks input')].forEach((node,i)=>{
    node.value=[25,35,0,15,0,0,0][i]||0;
    node.oninput();
  });
};
