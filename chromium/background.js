const api=globalThis.browser||chrome;
const bridge='http://127.0.0.1:47821/';
let cache,stamp=0;
let quiet;
async function notifications(value){
  const setting=api.contentSettings?.notifications;
  if(!setting||quiet===value)return;
  try{
    if(value)await setting.set({primaryPattern:'<all_urls>',setting:'block',scope:'regular'});
    else await setting.clear({scope:'regular'});
    quiet=value;
  }catch{quiet=undefined}
}
async function state(force=false){
  if(!force && cache && Date.now()-stamp<2000)return cache;
  try{
    const res=await fetch(bridge+'browser',{method:'POST',headers:{'X-StudyGuard':'1'}});
    if(!res.ok)throw Error();
    cache=await res.json();
    stamp=Date.now();
  }catch{
    if(!cache||Date.now()-stamp>15000||cache.end_timestamp<Date.now()/1000){await notifications(false);return {active:false}}
  }
  await notifications(!!cache.quiet);
  return cache;
}
function forbidden(raw,s){
  if(!s.active||!/^https?:/.test(raw))return false;
  const host=new URL(raw).hostname;
  if(['localhost','127.0.0.1','[::1]'].includes(host))return false;
  function matches(value){
    const name=value.trim().toLowerCase().replace(/^https?:\/\//,'').split('/')[0];
    return name&&(host===name||host.endsWith('.'+name));
  }
  return s.deny.some(matches)||(s.restricted&&!s.allowed_websites.some(matches));
}
async function block(id,url,reason){
  const host=new URL(url).hostname;
  const current=await api.tabs.get(id).catch(()=>null);
  if(current?.url!==url)return;
  await api.tabs.update(id,{url:api.runtime.getURL('blocked.html')+'?reason='+encodeURIComponent(reason)+'&target='+encodeURIComponent(host)});
  await fetch(bridge+'incident',{method:'POST',headers:{'X-StudyGuard':'1','X-Site':host}}).catch(()=>{});
}
async function check(id,url){
  if(!url?.startsWith('http'))return;
  if(forbidden(url,await state()))await block(id,url,'Website blocked during focus');
}
api.tabs.onUpdated.addListener((id,info,tab)=>{if(info.url||info.status==='loading')check(id,info.url||tab.url)});
api.tabs.onActivated.addListener(({tabId})=>api.tabs.get(tabId).then(tab=>check(tabId,tab.url)).catch(()=>{}));
api.runtime.onMessage.addListener((msg,sender,reply)=>{
  if(msg.type==='GET_STUDY_STATE'){state().then(reply);return true}
  if(msg.type==='YOUTUBE_BLOCKED'&&sender.tab)state(true).then(s=>{
    if(s.active&&s.studyYT)block(sender.tab.id,msg.detail,msg.reason);
  });
});
api.alarms.create('sync',{periodInMinutes:.5});
api.alarms.onAlarm.addListener(async()=>{
  if((await state(true)).active)for(const tab of await api.tabs.query({active:true}))check(tab.id,tab.url);
});
