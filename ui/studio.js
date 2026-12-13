const localPrefs = (key,base)=>JSON.parse(localStorage.getItem(key)||'null')||base;
const storePrefs = (key,data)=>localStorage.setItem(key,JSON.stringify(data));
const preferences=()=>localPrefs('sessionOptions',{subject:'General',mode:'Deep',rounds:1});
const navigate=tab=>document.querySelector('[data-tab="'+tab+'"]').click();
const fields=['subject','mode','rounds','rest','long','reading','idle','paper'];
const goals=localPrefs('subjectGoals',{});
const dayKey=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
const durationText=seconds=>seconds>0 && seconds<60 ? Math.floor(seconds)+"s" : Math.floor(seconds/3600)+'h '+Math.floor(seconds%3600/60)+'m';
const dateTime=ts=>new Date(ts*1000).toLocaleString([], {month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
let lastStats='',lastPlan='',notice=Date.now()/1000-3,latest;
function line(parent,title,value,detail=''){
  const row=document.createElement('div'),text=document.createElement('div'),note=document.createElement('small'),side=document.createElement('b');
  row.className='list-row';
  text.textContent=title;
  note.textContent=detail;
  text.append(note);
  side.textContent=value;
  row.append(text,side);
  $(parent).append(row);
  return row;
}
function readPlan(){
  const prefs=Object.fromEntries(fields.map(k=>[k,$(k).value]));
  prefs.stopwatch=$('clockType').value==='Stopwatch' && prefs.mode!=='Exam';
  return prefs;
}
function modeUI(){
  const {mode,stopwatch}=readPlan(), exam=mode==='Exam';
  $('clockType').disabled=exam;
  if(exam)$('clockType').value='Countdown';
  $('cycles').hidden=exam||stopwatch;
  $('examFields').hidden=!exam;
  $('idleLabel').hidden=exam;
  $('durationLabel').hidden=stopwatch;
  $('modeHint').textContent={
    Light:'A reminder when a listed app opens. No forced closures.',
    Balanced:'Closes listed apps. Applies your blocked sites and YouTube preferences with the extension.',
    Deep:'Closes listed apps and applies your browser allowlist with the extension.',
    Exam:'Closes listed apps and blocks external websites in browser. Reading time comes before writing.'
  }[mode];
  $('planHint').textContent=stopwatch?'Count up until you stop, for up to 24 hours.':exam?'browser filtering requires the extension. Press Escape and choose End session to leave.':'Between rounds, blocking pauses. Long breaks follow every fourth round. Idle pause suspends the clock and blocking until input resumes.';
}
function initStudio(s){
  for(const id of ['subject','goalSubject']){
    $(id).replaceChildren(...s.subjects.map(n=>new Option(n,n)));
  }
  const pref=preferences();
  for(const key of fields)if(pref[key]!==undefined)$(key).value=pref[key];
  $('duration').value=$('minutesInput').value=localStorage.getItem('nextMinutes')||s.duration_minutes||45;
  $('clockType').value=pref.stopwatch?'Stopwatch':'Countdown';
  $('goalSubject').onchange();
  modeUI();
}
$('clockType').onchange=$('mode').onchange=modeUI;
$('ringSub').onclick=()=>navigate('plan');
$('extend').onclick=async()=>{await callApi('extend_timer');await syncLoop();toast('Added five minutes.');};
$('preferences').onsubmit=e=>{
  e.preventDefault();
  storePrefs('sessionOptions',readPlan());
  localStorage.setItem('nextMinutes',$('duration').value);
  $('minutesInput').value=$('duration').value;
  updateTimerVisuals();
  navigate('focus');
  toast(appState.timer_active?'Saved for your next session.':'Session ready.');
};
$('kind').onchange=()=>{
  $('automatic').hidden=$('kind').value!=='Session';
  $('spaced').hidden=$('kind').value!=='Revision';
};
$('schedule').onsubmit=async e=>{
  e.preventDefault();
  if(!$('preferences').reportValidity())return;
  const when=new Date($('when').value);
  if(when.getTime()<=Date.now())return toast('Choose a future time.');
  const kind=$('kind').value;
  for(const offset of kind==='Revision'&&$('repeat').checked?[0,1,3,7]:[0]){
    const at=new Date(when);
    at.setDate(at.getDate()+offset);
    const ok=await callApi('edit_agenda',{at:at.getTime()/1000,kind,auto:kind==='Session'&&$('auto').checked,title:$('planName').value,minutes:$('duration').value,prefs:readPlan()});
    if(!ok)return toast('Could not save this event.');
  }
  $('schedule').reset();
  $('kind').onchange();
  await syncLoop();
  toast('Added to your agenda.');
};
async function switchList(name){
  if(name.trim()&&await callApi('switch_profile',name)){
    $('newProfile').value='';
    await syncLoop();
  }
}
$('addProfile').onclick=()=>switchList($('newProfile').value);
$('profile').onchange=()=>switchList($('profile').value);
function updateStudio(s){
  const previous=latest; latest=s;
  updatePlus(s,previous);
  if(s.notice && s.notice[0]>notice){
    notice=s.notice[0]; toast(s.notice[1]);
  }
  const stamp=JSON.stringify([s.agenda,s.profile,s.profiles,dayKey(new Date())]);
  if(stamp!==lastPlan){
    lastPlan=stamp;
    $('profile').replaceChildren(...s.profiles.map(n=>new Option(n,n)));
    $('profile').value=s.profile;
    $('agenda').textContent=s.agenda.length?'':'No events scheduled.';
    for(const event of [...s.agenda].sort((a,b)=>Number(a.fired)-Number(b.fired)||a.at-b.at)){
      const days=Math.ceil((event.at*1000-Date.now())/86400000);
      const tag=event.fired?'Past':event.kind==='Exam'?days+'d':event.auto?'Auto':event.kind;
      const row=line('agenda',event.title,tag,event.subject+' · '+dateTime(event.at));
      const remove=document.createElement('button');
      remove.textContent='Remove';
      remove.onclick=async()=>{await callApi('edit_agenda',event.id);await syncLoop();};
      row.append(remove);
    }
  }
  const stats=JSON.stringify([s.history.length,s.history.at(-1),s.slack_events?.at(-1),dayKey(new Date()),s.reflections]);
  if(stats!==lastStats){lastStats=stats;drawStats(s);}
}
$('goalSubject').onchange=()=>$('goal').value=goals[$('goalSubject').value]||60;
$('setGoal').onclick=()=>{
  if(!$('goal').reportValidity()||!$('goal').value)return;
  goals[$('goalSubject').value]=Number($('goal').value);
  storePrefs('subjectGoals',goals);
  drawStats(latest);
};
function drawStats(s){
  const days={},hours=Array(24).fill(0),subjects={},counts=new Map();
  const now=new Date(),today=dayKey(now);
  let best=0,done=0,total=0,issues=0,papers=0;
  for(const h of s.history){
    const start=new Date(h.start*1000),day=dayKey(start);
    days[day]=(days[day]||0)+h.seconds;
    hours[start.getHours()]+=h.seconds;
    total+=h.seconds;
    if(day===today)subjects[h.subject]=(subjects[h.subject]||0)+h.seconds;
    if(h.completed){done++;best=Math.max(best,h.seconds);if(h.mode==='Exam')papers++;}
    issues+=h.incidents;
  }
  const ago=n=>new Date(now.getFullYear(),now.getMonth(),now.getDate()-n);
  let streak=0;
  const skip=days[today]?0:1;
  let offset=skip;
  while(days[dayKey(ago(offset))] || ago(offset).getDay()===Number($('offDay').value)){
    if(days[dayKey(ago(offset))])streak++;
    offset++;
  }
  $('today').textContent=durationText(days[today]||0);
  $('streak').textContent=streak+' day streak';
  for(const id of ['week','heat','history','patterns','distribution','interruptions'])$(id).replaceChildren();
  const week=Array.from({length:7},(_,i)=>days[dayKey(ago(6-i))]||0);
  const weekSum=week.reduce((a,b)=>a+b,0);
  for(let i=83;i>=0;i--){
    const date=ago(i),v=days[dayKey(date)]||0;
    const cell=document.createElement('span');
    cell.tabIndex=0;cell.role='button';cell.onclick=()=>explore(date);cell.onkeydown=e=>{if(e.key==='Enter')explore(date)};
    cell.title=date.toLocaleDateString()+' · '+durationText(v);
    cell.style.opacity=.14+Math.min(.86,v/10800);
    cell.setAttribute('aria-label',cell.title);$('heat').append(cell);
    if(i<7){
      const bar=document.createElement('div');
      bar.title=cell.title;
      const stick=document.createElement('i');
      stick.style.height=Math.max(4,78*v/Math.max(60,...week))+'px';
      bar.append(stick,date.toLocaleDateString([],{weekday:'short'}));
      $('week').append(bar);
    }
  }
  $('weekText').textContent='Last 7 days · '+durationText(weekSum);
  const xp=Math.floor(total/60)+done*10;
  $('xp').textContent=xp+' XP';
  const size=Math.min(1,.45+xp/450);
  $('garden').innerHTML='<svg viewBox="0 0 300 140" width="100%" height="135" aria-label="Your focus plant"><ellipse cx="150" cy="130" rx="58" ry="5" fill="#08172755"/><g transform="translate(150 94) scale('+size+')"><path d="M0 0 Q-8 -42 8 -82" fill="none" stroke="#cbf7cb" stroke-width="4"/><path d="M0 -27 Q-48 -21 -56 -66 Q-8 -67 0 -27" fill="#7dcaa1"/><path d="M1 -46 Q8 -89 57 -78 Q50 -38 1 -46" fill="#bbecad"/>'+(xp>=60?'<circle cy="-80" cx="8" r="12" fill="#ffca86"/>':'')+'</g><path d="M114 89H186L176 129H124Z" fill="#ebae90"/><rect x="109" y="84" width="82" height="11" rx="5" fill="#ffdbc0"/></svg>';
  $('awards').textContent=[done?'First finish':'',best>=3600?'Deep hour':'',papers?'Paper finisher':'',streak>=3?'Three-day streak':''].filter(Boolean).join('  ·  ')||'Finish your first session to earn a badge.';
  $('challenge').textContent='Weekly challenge · '+Math.min(300,Math.floor(weekSum/60))+' / 300 min. Earn 1 XP per minute and 10 per finish.';
  for(const subject of new Set([...Object.keys(goals),...Object.keys(subjects)])){
    const mins=Math.floor((subjects[subject]||0)/60),goal=goals[subject];
    line('distribution',subject,mins+(goal?' / '+goal:'')+' min');
    if(goal){
      const bar=document.createElement('progress');bar.max=goal;bar.value=mins;
      $('distribution').append(bar);
    }
  }
  if(!$('distribution').children.length)$('distribution').textContent='Set a target for your first subject.';
  line('patterns','Longest finish',durationText(best));
  line('patterns','Most time by start hour',total?hours.indexOf(Math.max(...hours))+':00':'—');
  line('patterns','Finished sessions',done+' / '+s.history.length);
  line('patterns','Focus score',s.history.length?Math.round(100*done/(s.history.length+issues))+'%':'—','Finishes divided by sessions plus interruptions');
  line('patterns','Exam papers completed',papers);
  for(const e of s.slack_events||[])if(e.reason==='Blocked app launched')counts.set(e.detail,(counts.get(e.detail)||0)+1);
  for(const [name,count] of [...counts].sort((a,b)=>b[1]-a[1]).slice(0,3))line('interruptions',name,count+' blocked');
  for(const h of s.history.slice(-20).reverse()){
    const row=line('history',h.subject+(h.paper?' · '+h.paper:''),durationText(h.seconds),dateTime(h.start)+' · '+h.mode+' · '+(h.completed?'Finished':'Stopped'));
    const ref=s.reflections?.[String(h.start)];
    if(ref){
      for(const [k,v] of [['Learned: ',ref.learned],['Next step: ',ref.next_step]]){
        if(v){const sub=document.createElement('small');sub.textContent=k+v;row.firstChild.append(sub);}
      }
    }
  }
  if(!s.history.length)$('history').textContent='Your study history starts with your next session.';
}
