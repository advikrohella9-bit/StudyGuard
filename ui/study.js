let lastExchange = "";
let customTopics = [];
const subject = $('subject'), topicMenu = $('topicSelect');
const progress = new Set(JSON.parse(localStorage.getItem('revision2027') || '[]'));
function initCourses(topics){
  customTopics = topics;
  for(const [id,[name]] of Object.entries(courses)) subject.add(new Option(name,id));
  subject.add(new Option('My custom syllabus','custom'));
  subject.value = localStorage.getItem('course2027') || 'chemistry';
  subject.onchange = showCourse;
  showCourse();
}
function courseContext(){
  const course = courses[subject.value];
  if(!course) return '';
  return 'Cambridge International AS & A Level, exams 2027. '+$('courseCode').textContent+' '+course[0]+
    '. Use Cambridge notation and the selected level. These are revision prompts, not official exam questions.\n'+course[3]+'\nCurrent lesson: '+lessons[subject.value][topicMenu.selectedIndex].join('\n');
}
function showCourse(){
  lastExchange = "";
  const id = subject.value;
  const custom = id === 'custom';
  localStorage.setItem('course2027',id);
  $('library').hidden = $('prompts').hidden = $('cue').hidden = custom;
  $('customBar').hidden = $('customPanel').hidden = !custom;
  $('adviceOutput').textContent = 'Ask a question or choose a study prompt.';
  $('problemInput').value = '';
  topicMenu.onchange = null;
  $('lesson').hidden = custom;
  $('coach').open = custom;
  $('studyLayout').classList.toggle('builtIn',!custom);
  if(custom) return populateTopics(customTopics);
  const [name,code,part,text] = courses[id];
  const maths = code === '9709';
  const units = text.trim().split('\n').map(line=>line.split('|'));
  $('courseCode').textContent = code+(maths?' / Paper '+part:' / AS + A Level');
  $('courseName').textContent = name;
  $('official').onclick = ()=>callApi('open_outline',code);
  topicMenu.replaceChildren();
  const chapters = $('chapters');
  chapters.replaceChildren();
  const buttons = [];
  function count(){
    const n = units.filter((_,i)=>progress.has(id+i)).length;
    $('done').textContent = n+' of '+units.length+' topics revised';
    $('completion').max = units.length;
    $('completion').value = n;
  }
  units.forEach(([title],i)=>{
    const number = (maths?part+'.':'')+(i+1);
    const label = number+'  '+title;
    if(!maths && (i===0 || i===part)){
      const h = document.createElement('small');
      h.textContent = i?'A Level extension':'AS Level';
      chapters.append(h);
    }
    topicMenu.add(new Option(label));
    const row = document.createElement('div'), box = document.createElement('input'), b = document.createElement('button');
    box.type = 'checkbox';
    box.checked = progress.has(id+i);
    box.setAttribute('aria-label','Revised '+title);
    box.onchange = ()=>{
      if(box.checked) progress.add(id+i); else progress.delete(id+i);
      localStorage.setItem('revision2027',JSON.stringify([...progress]));
      count();
    };
    b.textContent = label;
    b.onclick = ()=>{topicMenu.selectedIndex=i; selectUnit();};
    buttons.push(b);
    row.append(box,b);
    chapters.append(row);
  });
  function selectUnit(){
    lastExchange = "";
    $('coach').open=false;
    const i = topicMenu.selectedIndex;
    buttons.forEach((b,j)=>b.classList.toggle('current',j===i));
    $('cue').textContent = units[i][1];
    $('adviceOutput').textContent = 'Choose a prompt or write a question below the topic.';
    $('problemInput').value = '';
    localStorage.setItem('unit-'+id,i);
    readLesson(id,i,units[i],buttons[i].previousElementSibling);
  }
  topicMenu.onchange = ()=>{selectUnit();buttons[topicMenu.selectedIndex].scrollIntoView({block:'nearest'});};
  topicMenu.selectedIndex = Math.min(Number(localStorage.getItem('unit-'+id)),units.length-1);
  selectUnit();
  count();
  chapters.scrollTop = buttons[topicMenu.selectedIndex].offsetTop-34;
}
$('prompts').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  $('problemInput').value = ['Explain this from first principles with an example. ','Give me one original exam-style question with marks. Wait for my answer before revealing the solution. ','Show me a fully worked exam-style example. '][i]+$('cue').textContent;
  $('problemInput').focus();
});