// One interactive model for the opening topic of each course.
function explore(id){
  const panel=document.createElement('div');
  panel.className='explore';
  const caption=document.createElement('label');
  const slider=document.createElement('input');
  const output=document.createElement('output');
  const chart=document.createElementNS('http://www.w3.org/2000/svg','svg');
  chart.setAttribute('viewBox','0 0 360 110');
  chart.setAttribute('aria-hidden','true');
  const line=(a,b,c,d)=>'<path d="M'+a+' '+b+' L'+c+' '+d+'"/>';
  const disk=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="currentColor"/>';
  const bar=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="currentColor" fill-opacity=".23"/>';
  const label=(x,y,v)=>'<text x="'+x+'" y="'+y+'" stroke="none" fill="currentColor" text-anchor="middle" font-size="12">'+v+'</text>';
  const curve=(a,b,f)=>{
    let d='';
    for(let i=0;i<=140;i++){
      const x=a+(b-a)*i/140;
      d+=(i?' L':'M')+(180+x*38)+' '+(65-f(x)*10);
    }
    return '<path d="'+d+'"/>';
  };
  const models={
    chemistry:['Electrons removed from magnesium',0,3,1,1,n=>{
      const shells=[2,Math.min(8,10-n),Math.max(0,2-n)];
      let art=disk(75,55,5);
      shells.forEach((count,i)=>{
        const radius=15+i*16;
        art+='<circle cx="75" cy="55" r="'+radius+'" opacity=".38"/>';
        for(let j=0;j<count;j++){
          const angle=2*Math.PI*j/count;
          art+=disk(75+radius*Math.cos(angle),55+radius*Math.sin(angle),3);
        }
      });
      return [art+label(239,48,'12 protons  ·  '+(12-n)+' electrons')+label(239,70,'Shells  '+shells.filter(Boolean).join(' / ')),n===3?'The third electron comes from the inner shell. Removing it requires a much larger energy input.':'Charge '+(n?'+'+n:'0')+'. The nucleus stays the same. Move to 3 to reach the inner shell.'];
    }],
    physics:['Radius uncertainty (%)',0,8,0.5,2,n=>{
      const width=300*(2*n+3)/20;
      return [bar(28,22,30*n,20)+bar(28,63,width,20)+label(180,15,'Radius contribution × 2')+label(180,57,'Total with 3% height uncertainty'), 'V = πr²h. Estimated maximum uncertainty ≈ 2 × '+n+'% + 3% = '+(2*n+3)+'%.'];
    }],
    p1:['Constant k in y = x² + k',-4,4,0.25,-2,n=>{
      const root=Math.sqrt(-n);
      return [line(8,65,352,65)+line(180,4,180,108)+curve(-3.2,3.2,x=>x*x+n)+(n<=0?disk(180-root*38,65,4)+disk(180+root*38,65,4):''),n>0?'The minimum is positive. No real roots.':n===0?'The vertex touches the axis. One repeated root.':'The curve crosses twice. Roots ≈ ±'+root.toFixed(3)+'.'];
    }],
    p3:['Number of geometric terms',1,10,1,3,n=>{
      const x=1.5;
      const partial=t=>(1-(t/2)**n)/(2-t);
      return [line(10,65,350,65)+line(180,5,180,105)+
        '<g opacity=".35">'+curve(-1.9,1.8,t=>1/(2-t))+'</g>'+curve(-1.9,1.8,partial)+disk(180+x*38,65-10*partial(x),4),
        'At x = 1.5 the partial sum is '+partial(x).toFixed(4)+'. The faint curve is 1/(2 − x), which equals 2 here. More terms reduce the error.'];
    }],
    s1:['Second class width',4,15,1,10,n=>{
      const h=360/n;
      return [line(18,95,342,95)+bar(40,47,70,48)+bar(110,95-h,n*14,h)+label(75,76,'20')+label(110+7*n,99-h/2,'30'),
        'Density = frequency ÷ width. First bar: 4. Second bar: '+(30/n).toFixed(2)+'. Its area still represents 30 items.'];
    }],
    m1:['Incline angle (degrees)',0,45,1,30,n=>{
      const t=n*Math.PI/180;
      return ['<g transform="translate(180 54) rotate(-'+n+')">'+line(-115,0,115,0)+bar(-20,-25,40,25)+'</g>'+line(180,54,180,102)+line(180,102,175,95)+line(180,102,185,95)+label(246,86,'mg'),
        'Minimum μ = sin θ / cos θ = '+Math.tan(t).toFixed(3)+'. The downhill force increases as the normal reaction decreases.'];
    }],
    cs:['Signed four-bit integer',-8,7,1,-3,n=>{
      const bits=(n&15).toString(2).padStart(4,'0').split('');
      return [bits.map((v,i)=>'<g opacity="'+(v==='1'?1:.42)+'">'+bar(42+70*i,12,60,49)+label(72+i*70,42,v)+label(72+i*70,82,[-8,4,2,1][i])+'</g>').join(''),
        'Add the weights of the highlighted bits. '+(bits.map((v,i)=>Number(v)*[-8,4,2,1][i]).filter(Boolean).join(' + ')||'0')+' = '+n+'.'];
    }]
  };
  const [title,min,max,step,start,draw]=models[id];
  Object.assign(slider,{type:'range',min,max,step,value:start});
  slider.setAttribute('aria-label',title);
  function render(){
    const [art,explanation]=draw(Number(slider.value));
    caption.textContent=title+'  ·  '+slider.value;
    chart.innerHTML=art;
    output.textContent=explanation;
  }
  slider.oninput=render;
  panel.append(caption,chart,slider,output);
  render();
  return panel;
}
