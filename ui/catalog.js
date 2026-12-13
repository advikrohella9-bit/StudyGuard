const $=id=>document.getElementById(id);
const svg=d=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const icons=['M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M10 1h4M12 13l3-4','M12 2 3 6v6q0 6 9 10 9-4 9-10V6zM8 12l3 3 5-6','M12 2Q12 12 2 12q10 0 10 10 0-10 10-10Q12 12 12 2M19 2v5m-2.5-2.5h5','M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0'];
const glyphs={focus:icons[0],apps:icons[1],firefox:icons[3],
  plan:'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M8 14h3M14 14h2M8 17h3',
  stats:'M4 20V9m5 11V4m5 16v-7m5 7V7',
  mix:'M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4',
  look:'M3 4h18v16H3zM3 16l5-5 5 5 3-3 5 5M17 8a1 1 0 1 0-2 0 1 1 0 1 0 2 0'};
document.querySelectorAll('nav button').forEach(b=>b.insertAdjacentHTML('afterbegin',svg(glyphs[b.dataset.tab])));
$('startTimerBtn').insertAdjacentHTML('afterbegin',svg('M6 4v16l14-8z').replace('fill="none"','fill="currentColor"'));
$('minutesInput').oninput=updateTimerVisuals;
function updateTimerVisuals(){
  const active=appState.timer_active, mins=Number($('minutesInput').value);
  const t=active?appState.session||{}:preferences();
  const sec=t.stopwatch?(active?Math.max(0,Math.floor((t.pause_at||Date.now()/1000)-t.start-t.paused)):0):active?appState.remaining_seconds:Math.min(480,Math.max(0,Math.floor(mins)))*60;
  const time=formatHMS(sec);
  $('countdownText').textContent=sec<3600?time.slice(3):time;
  const phase=t.pause_at?'Paused':t.phase==='Break'?'Break':t.phase==='Reading'?'Reading':t.mode==='Exam'?'Writing':t.stopwatch?'Stopwatch':'Focus';
  $('ringSub').textContent=active?phase+(t.rounds>1?' / '+t.round+' of '+t.rounds:''):(t.subject==='General'?'':t.subject+' / ')+(t.stopwatch?'Stopwatch':t.mode==='Deep'?'Focus timer':t.mode);
  $('statusPill').textContent=active?phase+' '+time:'Ready';
  $('extend').hidden=!active||t.stopwatch;
  $('ringSub').disabled=active;
  document.querySelector('.presets').hidden=!!t.stopwatch;
  $('focusClock').dataset.phase=active && (phase!=='Focus' || t.rounds>1)?$('ringSub').textContent:'';
  document.body.classList.toggle('working',active && phase!=='Break');
  $('statusPill').classList.toggle('active',active);
  $('startTimerBtn').hidden=active;
  $('stopTimerBtn').hidden=!active;
  $('showClock').hidden=!active;
  $('quickParkForm').hidden=!active;
  const aimText=active?(localStorage.currentAim||''):($('intent')?.value?.trim()||'');
  $('focusAim').textContent=aimText?(active?aimText:'Up next: '+aimText):'';
  $('focusAim').hidden=!aimText;
  $('focusClock').textContent=$('countdownText').textContent;
  if(!active) leaveClock();
  $('minutesInput').disabled=active;
  document.querySelectorAll('.preset-chip').forEach(b=>{
    b.disabled=active;
    b.classList.toggle('active',Number(b.dataset.mins)===mins);
  });
  $('progress').style.setProperty('--p',active&&!t.stopwatch?Math.min(1,sec/(t.end_timestamp-t.start-t.paused)):0);
}
let scanning=false, games={};
const blockedNames=()=>JSON.parse(lastSigs.blocked||'[]');
function row(app,action,handler){
  const el=document.createElement('div');
  el.className='list-row';
  const icon=document.createElement(app.icon?'img':'span');
  icon.className='app-icon';
  if(app.icon) icon.src=app.icon;
  else icon.textContent=app.name[0].toUpperCase();
  const label=document.createElement('div');
  label.textContent=app.name;
  const sub=document.createElement('small');
  sub.textContent=(app.running?'Running / ':'')+app.exe;
  label.append(sub);
  const b=document.createElement('button');
  b.textContent=action;
  b.disabled=!handler;
  b.onclick=handler;
  el.append(icon,label,b);
  return el;
}
function renderBlocked(items){
  $('total').textContent=items.length;
  const list=$('blockedAppsList');
  list.replaceChildren();
  items.forEach(exe=>{
    const app=cachedRunningApps.find(a=>a.exe.toLowerCase()===exe.toLowerCase())||{name:exe.slice(0,-4),exe};
    list.append(row(app,'Remove',()=>removeBlockedApp(exe)));
  });
  if(!items.length) list.innerHTML='<div class="empty-state">Add apps to close during focus.</div>';
}
function renderRunningApps(){
  const q=$('appSearchInput').value.toLowerCase().trim();
  const running=$('running').getAttribute('aria-pressed')==='true';
  const blocked=new Set(blockedNames().flatMap(x=>games[x.toLowerCase()]||[x]).map(x=>x.toLowerCase()));
  const apps=cachedRunningApps.filter(a=>(!running||a.running)&&(a.name+' '+a.exe).toLowerCase().includes(q));
  $('runningAppsList').replaceChildren(...apps.map(a=>blocked.has(a.exe.toLowerCase())
    ?row(a,'On list',null):row(a,'+ Block',()=>blockApp(a.exe,a.name))));
  $('scan').textContent=scanning?'Scanning Windows...':apps.length?apps.length+' results including game presets':'No matches. Browse for an .exe or type its name.';
}
async function catalog(refresh=false){
  scanning=true;
  $('refreshAppsBtn').disabled=true;
  renderRunningApps();
  try {
    const data=await callApi('app_catalog',refresh);
    games=data.games;
    const presets=Object.values(games).map(([exe,...other])=>{
      const matches=data.apps.filter(a=>[exe,...other].some(n=>n.toLowerCase()===a.exe.toLowerCase()));
      return {exe,name:exe.toLowerCase()==='valorant.exe'?'VALORANT':'Roblox',running:matches.some(a=>a.running),icon:matches.find(a=>a.icon)?.icon};
    });
    cachedRunningApps=[...presets,...data.apps.filter(a=>!presets.some(p=>p.exe.toLowerCase()===a.exe.toLowerCase()))];
    scanning=!data.ready;
    renderBlocked(blockedNames());
    renderRunningApps();
    if(scanning) setTimeout(()=>catalog(),1000);
  } catch {
    scanning=false;
    $('scan').textContent='Scan failed. Refresh or choose an .exe.';
  }
  $('refreshAppsBtn').disabled=scanning;
}
$('running').onclick=()=>{
  $('running').setAttribute('aria-pressed',$('running').getAttribute('aria-pressed')!=='true');
  renderRunningApps();
};
$('browse').onclick=()=>$('picker').click();
$('picker').onchange=async()=>{
  for(const f of Array.from($('picker').files)){
    if(/\.exe$/i.test(f.name)) await blockApp(f.name);
    else toast('Choose an .exe file.');
  }
  $('picker').value='';
};
$('refreshAppsBtn').onclick=()=>catalog(true);
$('appSearchInput').oninput=renderRunningApps;
$('addCustomExeBtn').onclick=async()=>{
  const input=$('customExeInput');
  if(input.value.trim()){
    await blockApp(input.value.trim());
    input.value='';
  }
};
$('customExeInput').onkeydown=e=>{if(e.key==='Enter') $('addCustomExeBtn').click();};
