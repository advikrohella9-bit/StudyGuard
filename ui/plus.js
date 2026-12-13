const flags=['strict','webQuiet','studyYT','scheduled','earn','delay','quiet'];
const desktop=window.chrome?.webview;
const enabled=id=>$(id).checked;
const nowSec=()=>Date.now()/1000;
const subject=()=>$('subject').value;
function native(op,value='',name=subject()){
 if(!desktop)return toast('Available in the Windows app.');
 desktop.postMessage({op,value:String(value),subject:name});
}
const savedControls=['adapt','cycle','ripple','rotate','fade','keys','available','finishAt','offDay','clockSize','spotifyLink','challengeGoal'];
for(const id of savedControls){
 const el=$(id),prop=el.type==='checkbox'?'checked':'value';
 el[prop]=localPrefs('option-'+id,el[prop]);
 el.addEventListener('change',()=>storePrefs('option-'+id,el[prop]));
}
function ask(title,placeholder='',commands=[]){
 if($('palette').open)return Promise.resolve(null);
 $('question').textContent=title;
 $('answer').value='';$('answer').placeholder=placeholder;
 const suggest=()=>{
   $('suggestions').replaceChildren();
   for(const [name,fn] of commands.filter(([n])=>n.toLowerCase().includes($('answer').value.trim().toLowerCase()))){
     const btn=document.createElement('button');btn.type='button';btn.textContent=name;
     btn.onclick=()=>{$('palette').close('cancel');setTimeout(fn,0)};
     $('suggestions').append(btn);
   }
 };
 $('answer').oninput=suggest;suggest();
 $('submitAnswer').textContent=commands.length?'Open':'Save';
 $('palette').returnValue='cancel';$('palette').showModal();$('answer').focus();
 return new Promise(resolve=>$('palette').onclose=()=>{
   const ok=$('palette').returnValue==='ok';
   if(ok&&commands.length){
     const match=commands.find(([n])=>n.toLowerCase().includes($('answer').value.trim().toLowerCase()));
     if(match)setTimeout(match[1],0);
   }
   resolve(ok?$('answer').value.trim():null);
 });
}
let lastNotesSig='',lastReflectSig='';
let noteBusy=false;
async function runNoteAction(btn,fn){
 if(noteBusy)return;
 noteBusy=true;if(btn)btn.disabled=true;
 try{
   const res=await fn();
   if(!res?.ok)throw Error();
   await syncLoop();
 }catch{toast('Could not update distraction list.');}
 finally{noteBusy=false;if(btn)btn.disabled=false;}
}
function parked(s=latest){
 if(!s)return;
 const notes=s.parked_notes||[];
 const sig=JSON.stringify(notes);
 if(sig===lastNotesSig)return;
 lastNotesSig=sig;
 const open=notes.filter(n=>!n.resolved),done=notes.filter(n=>n.resolved);
 $('thoughts').replaceChildren();
 if(!open.length){
   const empty=document.createElement('small');empty.textContent='No active parked items.';$('thoughts').append(empty);
 }
 for(const n of open){
   const item=line('thoughts',n.text,'',[dateTime(n.at),n.subject].filter(Boolean).join(' · '));
   const btn=document.createElement('button');btn.type='button';btn.textContent='Resolve';
   btn.onclick=()=>runNoteAction(btn,()=>callApi('toggle_park_note',n.id,true));
   item.append(btn);
 }
 $('resolvedThoughts').replaceChildren();
 $('resolvedWrap').hidden=!done.length;
 $('resolvedSummary').textContent='Resolved ('+done.length+')';
 for(const n of done){
   const item=line('resolvedThoughts',n.text,'',[dateTime(n.at),n.subject].filter(Boolean).join(' · '));
   const actions=document.createElement('div');actions.className='note-actions';
   const restore=document.createElement('button');restore.type='button';restore.textContent='Restore';
   restore.onclick=()=>runNoteAction(restore,()=>callApi('toggle_park_note',n.id,false));
   const del=document.createElement('button');del.type='button';del.textContent='Remove';
   del.onclick=()=>runNoteAction(del,()=>callApi('delete_park_note',n.id));
   actions.append(restore,del);item.append(actions);
 }
 $('parkCountBtn').textContent=open.length+' parked';
 $('parkCountBtn').hidden=!open.length;
}
let parkBusy=false;
async function submitPark(input,btn){
 const text=input.value.trim();
 if(!text||parkBusy)return false;
 parkBusy=true;if(btn)btn.disabled=true;
 try{
   const res=await callApi('park_note',text,subject());
   if(!res?.ok)throw Error();
   input.value='';
   await syncLoop();
   toast('Parked for later.');
   return true;
 }catch{
   toast('Could not save note.');
   return false;
 }finally{
   parkBusy=false;if(btn)btn.disabled=false;
 }
}
async function thought(){
 if($('palette').open||!$('alarmOverlay').classList.contains('hidden'))return;
 if(!$('immersive').hidden){
   $('immParkToggle').hidden=true;$('immParkForm').hidden=false;$('immParkInput').focus();
   return;
 }
 if($('view-focus').classList.contains('active')&&appState.timer_active){
   $('quickParkInput').focus();
   return;
 }
 const text=await ask('Park a thought','Save for the next break');
 if(text){
   try{
     const res=await callApi('park_note',text,subject());
     if(!res?.ok)throw Error();
     await syncLoop();toast('Parked for later.');
   }catch{toast('Could not save note.');}
 }
}
$('immParkToggle').onclick=()=>{
 $('immParkToggle').hidden=true;$('immParkForm').hidden=false;$('immParkInput').focus();
};
$('quickParkForm').onsubmit=async e=>{e.preventDefault();await submitPark($('quickParkInput'),e.submitter);};
$('immParkForm').onsubmit=async e=>{e.preventDefault();if(await submitPark($('immParkInput'),e.submitter)){closeImmPark();$('focusClock').focus({preventScroll:true});}};
$('parkPlanForm').onsubmit=async e=>{e.preventDefault();await submitPark($('parkPlanInput'),e.submitter);};
$('parkCountBtn').onclick=()=>{navigate('plan');$('thoughts').closest('details').open=true;$('thoughts').scrollIntoView({block:'center'});};
function commands(){
 if($('palette').open||!$('alarmOverlay').classList.contains('hidden'))return;
 const tabs=[...document.querySelectorAll('.nav-pill')].map(btn=>[btn.ariaLabel,()=>{leaveClock();btn.click()}]);
 ask('Commands','Type to search',[
 ['Park a thought',thought],...tabs,['Play or pause soundscape',()=>$('sound').click()],
 ['Open subject workspace',()=>native('open')],['Move to next monitor',()=>native('monitor')],
 ...(appState.timer_active?[['Timer only',()=>$('showClock').click()],['End session',()=>$('stopTimerBtn').click()]]:[])
 ]);
}
$('commands').onclick=commands;
document.addEventListener('keydown',e=>{
 if(e.ctrlKey&&['k','n'].includes(e.key.toLowerCase())){
   if($('palette').open||!$('alarmOverlay').classList.contains('hidden'))return;
   e.preventDefault();(e.key.toLowerCase()==='k'?commands:thought)();
 }
},true);
desktop?.addEventListener('message',e=>{
 const d=e.data;
 if(d.sync){if(document.hidden)callApi('get_ui_state').then(renderState);return}
 if(d.shortcut)return (d.shortcut===1?thought:commands)();
 if(d.subject===subject())$('paths').textContent=d.list.join('\n')||'No resources saved.';
 $('startup').checked=d.startup;
});
for(const el of document.querySelectorAll('[data-native]'))el.onclick=()=>native(el.dataset.native);
$('keys').onchange=()=>native('hotkeys',enabled('keys'));
$('startup').onchange=()=>native('startup',enabled('startup'));
$('goSpotify').onclick=()=>native('spotify',$('spotifyLink').value.trim());
$('addLink').onclick=async()=>{const value=await ask('Remember a website','https://');if(value)native('link',value)};
$('restoreWork').onchange=()=>storePrefs('restore-'+subject(),enabled('restoreWork'));
const ratings=localPrefs('ratings',{});
function switchSubject(){
 const name=subject(),r=ratings[name]||{};
 $('coachSubject').textContent=$('workTitle').textContent=name;
 $('confidence').value=r.confidence??'';$('mark').value=r.mark??'';
 $('restoreWork').checked=localPrefs('restore-'+name,false);
 if(desktop)native('list');
}
$('subject').onchange=switchSubject;
$('assess').onclick=()=>{
 if(!$('confidence').reportValidity()||!$('mark').reportValidity())return;
 ratings[subject()]={confidence:$('confidence').valueAsNumber||null,mark:$('mark').value===''?null:Number($('mark').value)};
 storePrefs('ratings',ratings);coach(latest);toast('Assessment saved.');
};
function weakness(name){
 const r=ratings[name]||{};
 return (5-(r.confidence??3))/4+(100-(r.mark??70))/100;
}
function todaySum(s,date){
 return s.history.filter(h=>dayKey(new Date(h.start*1000))===dayKey(date)).reduce((v,h)=>v+h.seconds,0);
}
const sum=arr=>arr.reduce((v,h)=>v+h.seconds,0);
const setText=(id,v)=>{const el=$(id);if(el&&el.textContent!==v)el.textContent=v;};
function coach(s){
 const date=new Date(),yesterday=new Date();yesterday.setDate(date.getDate()-1);
 const past=s.history.filter(h=>dayKey(new Date(h.start*1000))===dayKey(yesterday));
 const ghost=past.reduce((v,h)=>v+Math.max(0,Math.min(h.seconds,yesterday/1000-h.start)),0);
 const total=todaySum(s,date);
 const diff=total-ghost;
 setText('pace',durationText(Math.abs(diff))+(diff>=0?' ahead':' behind'));
 setText('ghost','Today '+durationText(total)+' / yesterday at this time '+durationText(ghost));
 const left=Object.entries(goals).reduce((v,[n,m])=>v+Math.max(0,m*60-todaySum({history:s.history.filter(h=>h.subject===n)},date)),0);
 setText('budget',Object.keys(goals).length?durationText(left)+' left across your daily targets.':'Set daily targets below.');
 const exams=s.agenda.filter(a=>a.kind==='Exam'&&a.at>nowSec()).sort((a,b)=>a.at-b.at);
 const names=[...new Set([...exams.map(a=>a.subject),...Object.keys(ratings),...Object.keys(goals)])];
 names.sort((a,b)=>weakness(b)-weakness(a));
 const recent=s.history.slice(-8),complete=recent.filter(h=>h.completed);
 const minutes=complete.length?Math.min(90,Math.max(15,Math.round(sum(complete)/complete.length/300)*5)):25;
 const priority=names[0]||subject();
 setText('nextTip',priority+' / '+minutes+' min');
 const missed=s.agenda.filter(a=>a.fired&&a.kind==='Session'&&!s.history.some(h=>h.subject===a.subject&&Math.abs(h.start-a.at)<1800)).length;
 setText('advice','Try '+minutes+' min based on recent finishes. '+(names.length?'Priority by confidence and score: '+priority+'. ':'')+(missed>=2?missed+' planned sessions had no matching start within 30 minutes. Try a different time.':''));
 let run=s.timer_active&&s.session.phase==='Focus'?Math.max(0,(s.session.pause_at||nowSec())-s.session.start-s.session.paused):0;
 let cursor=run?s.session.start:nowSec();
 for(const h of [...s.history].reverse()){if(cursor-h.start-h.seconds>=300)break;run+=h.seconds;cursor=h.start}
 setText('restTip',run>=5400?'90 minutes without a five-minute break. Take a rest.':'A five-minute break resets the long-session reminder.');
 if(run>=5400&&!sessionStorage.restAlert){toast($('restTip').textContent);sessionStorage.restAlert='1'}
 if(run<5400)sessionStorage.removeItem('restAlert');
}
let draft=[];
$('generate').onclick=()=>{
 const exams=latest.agenda.filter(e=>e.kind==='Exam'&&e.at>nowSec()).sort((a,b)=>a.at-b.at);
 const names=[...new Set(exams.map(e=>e.subject))],used={};
 const length=Math.max(10,Math.min(90,Number($('duration').value)||25));
 if(!$('available').value||!$('finishAt').value||$('available').value>=$('finishAt').value)return toast('Choose a start and later finish time.');
 const time=id=>$(id).value.split(':').map(Number);
 draft=[];$('previewPlan').replaceChildren();
 for(let i=0;i<7;i++){
   const day=new Date();day.setDate(day.getDate()+i);
   if(day.getDay()===Number($('offDay').value))continue;
   const last=day.setHours(...time('finishAt'),0,0)/1000;
   for(let at=day.setHours(...time('available'),0,0)/1000;at+length*60<=last;at+=(length+10)*60){
     if(at<=nowSec()||latest.agenda.some(a=>a.at<at+length*60&&a.at+60*a.minutes>at))continue;
     const weight=name=>{
       const exam=exams.find(e=>e.subject===name&&e.at>at+length*60);
       return exam?(1+weakness(name))/Math.sqrt(1+(exam.at-at)/86400)/(1+(used[name]||0)):0;
     };
     const name=names.sort((a,b)=>weight(b)-weight(a))[0];
     if(!name||!weight(name))continue;
     used[name]=(used[name]||0)+1;
     draft.push({kind:'Revision',title:'Exam review',prefs:{subject:name,mode:'Deep'},minutes:length,at});
     line('previewPlan',name,length+' min',dateTime(at));
   }
 }
 $('commit').hidden=!draft.length;
 if(!draft.length)$('previewPlan').textContent='Add a future exam and choose an available time window.';
};
$('commit').onclick=async()=>{
 $('commit').hidden=true;
 const targets={};
 for(const item of draft){
   if(!await callApi('edit_agenda',item))return toast('Could not finish. Check your agenda.');
   const name=item.prefs.subject,day=dayKey(new Date(item.at*1000));
   targets[name]??={};targets[name][day]=(targets[name][day]||0)+item.minutes;
 }
 for(const [n,days] of Object.entries(targets))goals[n]=Math.max(...Object.values(days));
 storePrefs('subjectGoals',goals);$('goalSubject').onchange();$('previewPlan').textContent='Revision added.';
 await syncLoop();drawStats(latest);
};
function localDate(d){return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
function explore(date){
 $('past').value=localDate(date);$('past').closest('details').open=true;calendar(latest);$('past').scrollIntoView({block:'center'});
}
function calendar(s){
 if(!s)return;
 const day=$('past').value,month=$('month').value;
 $('byDay').replaceChildren();$('wrapped').replaceChildren();
 const group={},refs=s.reflections||{};let count=0,seconds=0,incidents=0;
 for(const h of s.history){
   const key=localDate(new Date(h.start*1000));
   if(key===day){
     const row=line('byDay',h.subject,durationText(h.seconds),[dateTime(h.start),h.incidents+' interruptions'].filter(Boolean).join(' / '));
     const ref=refs[String(h.start)];
     if(ref){
       for(const [k,v] of [['Aim: ',ref.aim],['Learned: ',ref.learned],['Next step: ',ref.next_step]]){
         if(v){const sub=document.createElement('small');sub.textContent=k+v;row.firstChild.append(sub);}
       }
     }
   }
   if(key.slice(0,7)!==month)continue;
   count+=Number(h.completed);seconds+=h.seconds;incidents+=h.incidents;group[h.subject]=(group[h.subject]||0)+h.seconds;
 }
 if(!$('byDay').children.length)$('byDay').textContent='No sessions that day.';
 line('wrapped','Study time',durationText(seconds));
 line('wrapped','Finished sessions',count);
 line('wrapped','Interruptions',incidents);
 for(const [name,v] of Object.entries(group).sort((a,b)=>b[1]-a[1]))line('wrapped',name,durationText(v));
}
$('past').value=localDate(new Date());$('month').value=$('past').value.slice(0,7);
$('past').onchange=$('month').onchange=()=>calendar(latest);

$('makeRoom').onclick=()=>{
 const at=new Date($('when').value)/1000;
 if(!(at>nowSec())||!$('duration').reportValidity())return toast('Choose a future local time below.');
 $('invite').value='SG-'+at+'-'+$('duration').value;$('invite').select();
};
$('join').onclick=async()=>{
 const match=/^SG-(\d{10})-(\d{1,3})$/.exec($('invite').value.trim());
 if(!match||+match[1]<=nowSec()||+match[2]<1||+match[2]>480)return toast('Invalid or expired room.');
 if(latest.agenda.some(a=>a.at===+match[1]))return toast('Time already booked.');
 if(!confirm('Start '+match[2]+' min on '+dateTime(+match[1])+'? Your selected mode may close listed apps. Keep StudyGuard running.'))return;
 const prefs={subject:subject(),mode:$('mode').value};
 if(await callApi('edit_agenda',{at:+match[1],title:'Focus room',minutes:+match[2],kind:'Session',auto:true,prefs})){await syncLoop();toast('Joined. See your agenda.')}
};
function progressAt(start){return Math.floor(sum(latest.history.filter(h=>h.start>=start&&h.start<start+604800))/60)}
$('makeChallenge').onclick=()=>{
 if(!$('challengeGoal').reportValidity()||!$('challengeGoal').value)return;
 const start=Number(localStorage.challengeStart)>nowSec()-604800?Number(localStorage.challengeStart):Math.floor(nowSec());
 localStorage.challengeStart=start;
 $('inviteGoal').value='SGW-'+start+'-'+$('challengeGoal').value+'-'+progressAt(start);
 $('inviteGoal').select();$('versus').textContent='Share this code. Refresh for new progress. Ends '+dateTime(start+604800);
};
$('compare').onclick=()=>{
 const m=/^SGW-(\d{10})-(\d{1,5})-(\d{1,6})$/.exec($('inviteGoal').value.trim());
 if(!m||+m[1]>nowSec()||+m[1]<nowSec()-604800||+m[2]<1||+m[2]>10080)return toast('Invalid or expired challenge.');
 localStorage.challengeStart=m[1];$('challengeGoal').value=m[2];storePrefs('option-challengeGoal',m[2]);
 $('versus').textContent='You '+progressAt(+m[1])+' / Friend '+m[3]+' / Goal '+m[2]+' min. Share your progress to reply.';
};
const listInput=id=>$(id).value.split(',').map(x=>x.trim()).filter(Boolean);
$('chooseGames').onclick=()=>$('gameFiles').click();
$('gameFiles').onchange=e=>$('games').value=[...new Set([...listInput('games'),...Array.from(e.target.files,f=>f.name)])].join(', ');
$('saveRules').onclick=async()=>{
 const data=Object.fromEntries(flags.map(id=>[id,enabled(id)]));
 data.deny=listInput('deny').map(x=>x.toLowerCase().replace(/^https?:\/\//,'').split('/')[0]);
 data.games=listInput('games');
 if(data.deny.some(x=>!/^[-.a-z0-9]+$/.test(x)))return toast('Use comma-separated domains.');
 if(data.games.some(x=>!x.toLowerCase().endsWith('.exe')))return toast('Use executable filenames ending in .exe.');
 for(const id of ['fromTime','untilTime'])data[id]=$(id).value;
 if((data.scheduled||data.earn)&&!confirm('StudyGuard will force-close '+data.games.join(', ')+' during restrictions, even outside sessions. Unsaved progress may be lost. Continue?'))return;
 if(!await callApi('save_rules',data))return toast('Check game names, hours or strict mode.');
 await syncLoop();toast('Restrictions saved.');
};
$('quiet').onchange=async()=>{
 if(!await callApi('save_rules',{...latest.rules,quiet:enabled('quiet')})){$('quiet').checked=!enabled('quiet');toast('Strict session active.')}
 await syncLoop();
};
$('redeem').onclick=async()=>{
 if(await callApi('redeem'))await syncLoop();else toast('Enable earned time and finish studying before spending credit.');
};
$('pass').onclick=async()=>{if(await callApi('request_delay'))await syncLoop();else toast('Save pass permission and start a non-strict session first.')};
let lastPassText='',lastPassDisabled=null;
function passLabel(){
 if(document.hidden||!latest)return;
 const diff=Math.ceil((latest.delayAt||0)-nowSec());
 const text=diff>0?'Wait '+diff+'s, then reopen app':diff>-300?'App pass '+formatHMS(300+diff).slice(3):'Request app pass';
 const disabled=diff>-300||!latest.timer_active||!!latest.rules.strict;
 if(text!==lastPassText){$('pass').textContent=lastPassText=text;}
 if(disabled!==lastPassDisabled){$('pass').disabled=lastPassDisabled=disabled;}
}
setInterval(passLabel,1000);
const portable=['appearance','subjectGoals','sessionOptions','nextMinutes','wallpaperShade','soundLevels','motion',...savedControls.filter(k=>!['keys','spotifyLink'].includes(k)).map(k=>'option-'+k)];
$('exportSettings').onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,settings:Object.fromEntries(portable.filter(k=>localStorage.getItem(k)!=null).map(k=>[k,localStorage.getItem(k)]))})],{type:'application/json'}));
 a.download='StudyGuard-settings.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};
$('importSettings').onclick=()=>$('prefFile').click();
$('prefFile').onchange=async e=>{
 try{
  if(latest.timer_active)return toast('Finish the session first.');
  const file=e.target.files[0];if(!file||file.size>50000)throw Error();
  const {version,settings}=JSON.parse(await file.text());
  if(version!==1||!settings||typeof settings!=='object')throw Error();
  const valid={};
  for(const k of portable)if(Object.hasOwn(settings,k)){
   const value=settings[k],obj=k==='motion'?value:JSON.parse(value);
   if(typeof value!=='string'||obj==null)throw Error();
   if(k==='soundLevels'&&(!Array.isArray(obj)||obj.some(v=>typeof v!=='number'||v<0||v>100)))throw Error();
   if(k==='sessionOptions'&&(!latest.subjects.includes(obj.subject)||!['Light','Balanced','Deep','Exam'].includes(obj.mode)))throw Error();
   if(k==='subjectGoals'&&Object.entries(obj).some(([n,v])=>!latest.subjects.includes(n)||!Number.isInteger(v)||v<1||v>1440))throw Error();
   if(['appearance','sessionOptions','subjectGoals'].includes(k)&&Object.prototype.toString.call(obj)!=='[object Object]')throw Error();
   valid[k]=value;
  }
  if(confirm('Replace saved timer, sound and appearance preferences from this file?')){
    for(const [k,v] of Object.entries(valid))localStorage.setItem(k,v);
    location.reload();
  }
 }catch{toast('Invalid preferences file.')}
};
$('intent').oninput=()=>{localStorage.intention=$('intent').value;updateTimerVisuals();updateReviewCards(latest);};
$('intent').value=localStorage.intention||'';
let pendingReflection=null;
function showReflectCard(h){
 pendingReflection=h;
 $('reflectTitle').textContent=h.subject+' · '+durationText(h.seconds);
 $('reflectLearned').value='';
 $('reflectNext').value='';
 $('reflectCard').hidden=false;
 $('resumeStepCard').hidden=true;
}
function updateReviewCards(s){
 if(!s)return;
 if(s.timer_active){
   $('reflectCard').hidden=true;
   $('resumeStepCard').hidden=true;
   return;
 }
 const step=(s.next_step||'').trim();
 const showResume=Boolean(step && $('reflectCard').hidden && $('intent').value.trim()!==step);
 $('resumeStepCard').hidden=!showResume;
 if(showResume){
   const sub=s.next_step_subject&&s.next_step_subject!=='General'?' · '+s.next_step_subject:'';
   $('resumeStepMeta').textContent='Next step'+sub;
   $('resumeStepText').textContent=step;
 }
}
$('reflectDismiss').onclick=()=>{
 pendingReflection=null;
 localStorage.currentAim='';
 $('reflectCard').hidden=true;
 updateReviewCards(latest);
};
let reflectBusy=false;
$('reflectCard').onsubmit=async e=>{
 e.preventDefault();
 if(!pendingReflection||reflectBusy)return;
 const learned=$('reflectLearned').value.trim();
 const nextStep=$('reflectNext').value.trim();
 const aim=localStorage.currentAim||'';
 if(!learned&&!nextStep&&!aim){
   pendingReflection=null;localStorage.currentAim='';$('reflectCard').hidden=true;updateReviewCards(latest);return;
 }
 reflectBusy=true;const btn=e.submitter;if(btn)btn.disabled=true;
 try{
   const res=await callApi('save_reflection',pendingReflection.start,learned,nextStep,aim,pendingReflection.subject);
   if(!res?.ok)throw Error();
   pendingReflection=null;
   localStorage.currentAim='';
   $('reflectCard').hidden=true;
   await syncLoop();
   toast('Reflection saved.');
 }catch{
   toast('Could not save reflection.');
 }finally{
   reflectBusy=false;if(btn)btn.disabled=false;
 }
};
$('resumeStepBtn').onclick=async()=>{
 if(!latest?.next_step)return;
 const prevIntent=$('intent').value,prevSubject=$('subject').value,prevOpts=localStorage.getItem('sessionOptions');
 $('intent').value=localStorage.intention=latest.next_step;
 if(latest.next_step_subject&&latest.subjects.includes(latest.next_step_subject)){
   $('subject').value=latest.next_step_subject;
   storePrefs('sessionOptions',readPlan());
   switchSubject();
 }
 updateTimerVisuals();
 const started=await startFocus();
 if(!started){
   $('intent').value=localStorage.intention=prevIntent;
   if(prevOpts===null)localStorage.removeItem('sessionOptions');else localStorage.setItem('sessionOptions',prevOpts);
   $('subject').value=prevSubject;
   switchSubject();
   updateTimerVisuals();
   updateReviewCards(latest);
 }
};
$('dismissStepBtn').onclick=async()=>{
 $('dismissStepBtn').disabled=true;
 try{
   const res=await callApi('set_next_step','','General');
   if(!res?.ok)throw Error();
   await syncLoop();
 }catch{toast('Could not dismiss next step.');}
 finally{$('dismissStepBtn').disabled=false;}
};
function safeLocalJson(key,base){try{return JSON.parse(localStorage.getItem(key)||'null')||base;}catch{return base;}}
function updatePlus(s,old){
 if(!old){
   switchSubject();
   const legacyNotes=safeLocalJson('notes',[]),legacyRefs=safeLocalJson('reflections',{});
   if((Array.isArray(legacyNotes)&&legacyNotes.length&&!(s.parked_notes||[]).length)||(legacyRefs&&typeof legacyRefs==='object'&&Object.keys(legacyRefs).length&&!Object.keys(s.reflections||{}).length)){
     callApi('import_review_data',legacyNotes,legacyRefs).then(r=>{
       if(r?.ok){localStorage.removeItem('notes');localStorage.removeItem('reflections');if(r.migrated)syncLoop();}
     }).catch(()=>{});
   }
   if(enabled('keys')&&desktop)native('hotkeys',true);
   flags.forEach(id=>$(id).checked=!!s.rules[id]);
   for(const id of ['games','deny'])$(id).value=(s.rules[id]||[]).join(', ');
   for(const id of ['fromTime','untilTime'])if(s.rules[id])$(id).value=s.rules[id];
 }
 parked(s);
 $('wallet').textContent=s.credit+' min earned'+(s.playUntil>nowSec()?' / until '+dateTime(s.playUntil):'');
 const locked=s.timer_active&&s.rules.strict;
 $('stopTimerBtn').textContent=locked?'Emergency exit':'End session';
 for(const id of ['saveRules','profile','addProfile','addWebBtn','addYtBtn'])$(id).disabled=locked;
 passLabel();
 if(s.timer_active&&!old?.timer_active){
   if(!old||localStorage.startedAt!=s.session.start){
     localStorage.startedAt=s.session.start;
     if(old){
       localStorage.currentAim=$('intent').value.trim();$('intent').value=localStorage.intention='';
       if(desktop&&localPrefs('restore-'+s.session.subject,false))native('open','',s.session.subject);
     }
   }
 }
 if(old?.timer_active&&!s.timer_active){
   leaveClock();
   if(enabled('rotate'))nextWallpaper();
   if(enabled('fade'))fadeOut();
   if(s.history.length>old.history.length){
     showReflectCard(s.history.at(-1));
   }
 }
 const typingPark=document.activeElement===$('quickParkInput')||document.activeElement===$('immParkInput');
 if(!document.hidden&&!typingPark&&$('alarmOverlay').classList.contains('hidden')&&s.session.phase==='Break'&&old?.session.phase!=='Break'&&(s.parked_notes||[]).some(n=>!n.resolved)){
   leaveClock();navigate('plan');$('thoughts').closest('details').open=true;$('thoughts').scrollIntoView();
 }
 updateReviewCards(s);
 coach(s);
 const refSig=JSON.stringify(s.reflections||{});
 if(!old||old.history.length!==s.history.length||refSig!==lastReflectSig){lastReflectSig=refSig;calendar(s);growWorld(s);}
 lighting();
}

