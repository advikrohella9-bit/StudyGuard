// Decorative studies in motion. Lesson examples use their own staged explanations.
function illustration(id,index){
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const path=d=>'<path d="'+d+'"/>';
  const dot=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="currentColor"/>';
  let art='';
  if(id==='chemistry'){
    art=repeat(3,i=>'<g transform="rotate('+60*i+')"><ellipse rx="84" ry="31"/>'+dot(84,0,3.5)+'</g>')+dot(0,0,9);
  }else if(id==='physics'){
    art=repeat(14,i=>path('M-130 '+(i-7)+' Q-77 '+(-140+i*12)+' 0 0 T130 '+(7-i)));
  }else if(id==='s1'){
    art=repeat(35,i=>{
      const x=(i-17)*5, y=46-106*Math.exp(-x*x/1700);
      return path('M'+x+' 46V'+y)+dot(x,y,1.3);
    });
  }else if(id==='cs'){
    art=repeat(9,i=>{
      const y=(i-4)*13,x=(i-4)*8;
      return path('M-104 '+y+' H'+(x-32)+'l27 -25H'+(x+22)+'l18 18H112')+dot(x+20,y-25,3);
    });
  }else if(id==='m1'){
    art=repeat(12,i=>'<g transform="rotate('+(i*8-44)+' 0 -65)">'+path('M0 -65V48')+dot(0,48,6)+'</g>');
  }else{
    art=repeat(16,i=>'<ellipse transform="rotate('+(i*(id==='p1'?11.25:6))+')" rx="'+(84-i*1.8)+'" ry="'+(27+i*1.7)+'"/>');
  }
  return '<svg width="100%" height="100%" viewBox="-115 -85 230 170" fill="none" stroke="currentColor"><g transform="rotate('+(index%5-2)*3+')"><g class="drift">'+art+'</g></g></svg>';
}
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
function setArt(paused){
  $('lesson').classList.toggle('quiet',paused);
  $('pauseArt').innerHTML=svg(paused?'M6 4v16l14-8z':'M8 5v14M16 5v14');
  $('pauseArt').title=paused?'Play lesson animations':'Pause lesson animations';
  $('pauseArt').setAttribute('aria-label',$('pauseArt').title);
}
setArt(localStorage.getItem('lessonMotion')==='off'||motionPreference.matches);
$('pauseArt').onclick=()=>{
  const pause=!$('lesson').classList.contains('quiet');
  localStorage.setItem('lessonMotion',pause?'off':'on');
  setArt(pause);
};
function readLesson(id,index,unit,check){
  const sections=lessons[id][index];
  const [,code,part]=courses[id];
  const key='lesson2027-'+id+'-'+index;
  const last=index===lessons[id].length-1;
  const tint={chemistry:'#ffb585',physics:'#a3c7ff',p1:'#d6b5ff',p3:'#afc4ff',cs:'#94e0d1',m1:'#ffad9d',s1:'#f4d18f'};
  $('lesson').style.setProperty('--ink',tint[id]);
  $('level').textContent=(code==='9709'?'Paper '+part:index<part?'AS Level':'A Level')+'  /  Topic '+String(index+1).padStart(2,'0');
  $('lessonTitle').textContent=unit[0];
  $('drawing').innerHTML=illustration(id,index);
  const labels=[sections[0],sections[2],'Go deeper','Practice'];
  let at=0;
  function turn(n){
    at=n;
    localStorage.setItem(key,n);
    $('segments').replaceChildren(...labels.map((label,i)=>{
      const b=document.createElement('button');
      b.textContent='0'+(i+1)+'  '+label;
      b.setAttribute('aria-current',String(i===at));
      b.onclick=()=>turn(i);
      return b;
    }));
    const page=$('page');
    const title=document.createElement('h3');
    title.textContent=at===3?'Try it yourself':sections[at*2];
    const body=document.createElement('p');
    body.textContent=sections[at===3?6:2*at+1];
    page.replaceChildren(title,body);
    if(index===0 && at===0) page.append(explore(id));
    if(at===3){
      const reveal=document.createElement('button');
      reveal.textContent='Show worked answer';
      reveal.className='reveal';
      reveal.onclick=()=>{
        const list=document.createElement('ol');
        sections[7].split(/(?<=[.!?])\s+(?=[A-Z0-9(Δ])/u).forEach((sentence,i)=>{
          const step=document.createElement('li');
          step.style.animationDelay=i*110+'ms';
          step.textContent=sentence;
          list.append(step);
        });
        reveal.replaceWith(list);
      };
      page.append(reveal);
    }else if(at!==1 && (index!==0 || at!==0)){
      const note=document.createElement('aside');
      note.textContent=at===0?unit[1]:sections[6];
      const tag=document.createElement('small');
      tag.textContent=at===0?'Revision goal':'Think ahead';
      note.prepend(tag);
      page.append(note);
    }
    $('back').disabled=!at&&!index;
    $('forward').textContent=at===3?(last?'Finish topic ✓':'Complete & continue →'):at===2?'Try practice →':'Next section →';
    $('cue').textContent=unit[0]+' — '+(at===3?sections[6]:sections[at*2]+'. '+body.textContent);
    $('coach').open=false;
    lastExchange='';
    $('adviceOutput').textContent='Ask about this section or choose a study prompt.';
    $('problemInput').value='';
  }
  function jump(to){
    topicMenu.selectedIndex=to;
    topicMenu.onchange();
    $('studyLayout').scrollIntoView({block:'nearest'});
  }
  $('back').onclick=()=>at?turn(at-1):jump(index-1);
  $('forward').onclick=()=>{
    if(at<3) return turn(at+1);
    if(!check.checked) check.click();
    localStorage.removeItem(key);
    if(!last) jump(index+1);
    else {turn(0);toast('Topic marked as revised.');}
  };
  $('deep').onclick=()=>{
    $('coach').open=true;
    $('problemInput').value='Teach me '+unit[0]+' in depth, focusing on '+(at===3?sections[6]:sections[at*2])+'. Start with prerequisites, explain why each step works, give two contrasting worked examples, and show a common exam mistake. End with a question for me.';
    $('problemInput').focus();
    $('coach').scrollIntoView({block:'nearest'});
  };
  turn(Number(localStorage.getItem(key)||0));
}
