/* Build the rotating strip from the five individual application components.
   Keep text, icons and controls in the DOM. Only the two original vector illustrations are external. */
window.PWKitApps = (sample,id) => {
  const full=id==='apps-full';
  const clean=value=>value.replace(/ data-part="\d+"/g,'');
  const visual=`
.app-slide:is([data-scene="work"],[data-scene="tax"],[data-scene="law"]) {color:#fff}
.app-visual {
  position:absolute;top:0;left:50%;transform:translateX(-50%);width:var(--card);height:100%;
  display:grid;place-items:center;container-type:inline-size;isolation:isolate;
  pointer-events:none;overflow:hidden;
}
.app-visual>img {position:absolute;width:100%;height:100%;object-fit:cover;inset:0;z-index:-1}
.app-word {display:flex;gap:.42em;align-items:center;transform:translateY(-25%);font-size:5.65cqw;line-height:1.25;font-weight:600;letter-spacing:-.025em}
.app-word svg {width:1.7em;height:1.7em;filter:drop-shadow(0 3px 6px #fff4)}
.app-caption {
  position:absolute;bottom:7%;left:6%;width:88%;
  font-size:clamp(14px,.88cqw,22px);font-weight:500;line-height:1.35;white-space:nowrap;
  transition:font-size .4s ease;
}
.app-slide[data-pos="0"] .app-caption {font-size:clamp(16px,1.02cqw,26px)}
/* Scheduling panel */
[data-scene="work"] .app-visual {
  background:radial-gradient(ellipse at 10% 16%,#fffbe9db,transparent 43%),
    radial-gradient(ellipse at 65% 31%,#4f98ff80,transparent 60%),
    linear-gradient(130deg,#94c8ff,#cde4ff 32%,#2874f1 82%,#6fbfff);
}
[data-scene="work"] .app-visual:before,[data-scene="tax"] .app-visual:before {
  content:"";position:absolute;inset:0;z-index:-1;
  background:radial-gradient(circle,#fff8 .1cqw,transparent .2cqw) 0 0/.87cqw .87cqw;
  mask-image:radial-gradient(ellipse at 50% 47%,#0008 32%,transparent 75%);
}
[data-scene="work"] .app-visual:after,[data-scene="tax"] .app-visual:after {
  content:"";position:absolute;inset:50% 0 0;z-index:-1;
  background:linear-gradient(transparent,#1b59cbea);
}
.app-pane,.app-pane:before {
  position:absolute;content:"";width:61%;height:130%;left:10%;top:-20%;
  border-radius:14%;transform:rotate(-25deg);z-index:-2;
  background:linear-gradient(150deg,#ffffff85,#e5f3ff19 32%,#ffffff65 86%,#c1ddff00);
  box-shadow:inset 0 2px 3px #ffffffc2,inset -2px -1px 6px #ffffff80,8px 8px 38px #4073c333;
}
.app-pane:before {width:90%;height:95%;left:67%;top:27%;transform:rotate(-20deg);opacity:.69}
.app-workflow {display:grid;justify-items:center;width:56%;gap:3cqw;transform:translateY(-6%);color:#172136}
.app-task {
  padding:2.25cqw 2.45cqw 2cqw;width:88%;border-radius:3cqw;background:#fff;
  box-shadow:0 1cqw 3cqw #2451a61f,0 0 0 1.6cqw #ffffff23,0 0 0 1.75cqw #ffffff6b;
}
.app-task>span,.app-steps>span {display:flex;align-items:center;gap:.65em;white-space:nowrap;font-weight:500;font-size:2.35cqw;line-height:1.25}
.app-workflow svg {width:1.22em;height:1.22em;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linejoin:round;stroke-linecap:round}
.app-task .app-schedule {background:#f5f8fd;color:#65768d;justify-content:space-between;margin-top:1.55cqw;border-radius:1.3cqw;font-size:1.85cqw;padding:1.45cqw 1.65cqw}
.app-schedule svg {color:var(--pw-brand)}
.app-steps {display:flex;justify-content:center;gap:1.3cqw}
.app-steps>span {position:relative;gap:.4em;font-size:1.8cqw;padding:.95cqw 1.5cqw;border-radius:4cqw;background:#ffffffe0;border:1px solid white}
.app-steps>span:before {position:absolute;content:"";height:3.1cqw;width:1px;left:50%;bottom:100%;background:#fff9}
[data-scene="tax"] .app-visual {
  background:radial-gradient(ellipse 37% 79% at 50% 63%,#002090 3%,#1749d4 26%,#4489ef88 58%,transparent 76%),
    radial-gradient(ellipse at 87% 7%,#f7fcff 0%,#c2e4ff 28%,transparent 59%),
    linear-gradient(132deg,#2262eb,#83c7ff 47%,#65adff);
}
[data-scene="tax"] .app-visual:before {opacity:.44;mask-image:linear-gradient(to right,black,transparent 48%)}
[data-scene="tax"] .app-word {text-shadow:0 .2cqw 1.2cqw #1c39a04f;font-size:5cqw}
[data-scene="law"] .app-visual {
  background:radial-gradient(ellipse at 15% 6%,#c4e7ff,transparent 48%),radial-gradient(ellipse at 72% 105%,#5a61da,transparent 50%),
             linear-gradient(135deg,#8192ff,#4046b2 58%,#c4adff);
}
[data-scene="law"] .app-visual:before,[data-scene="law"] .app-visual:after {
  content:"";position:absolute;inset:-59% -18% 36% 10%;border-radius:50%;transform:rotate(-17deg);
  border-bottom:1px solid #fff8;box-shadow:inset 0 -1cqw 5cqw #dcdeff80,0 1cqw 4cqw #4e40ac38;
  background:linear-gradient(0deg,#a9e8ff65,transparent 38%);z-index:-1;
}
[data-scene="law"] .app-visual:after {inset:65% -8% -72% -28%;transform:rotate(166deg)}
[data-scene="law"] .app-word {font-size:4.68cqw;text-shadow:0 .5cqw 1.4cqw #2a26957d}

`;
  const shared='.stage { --pw-brand:#2450ff; font-family:"PingFang SC","Microsoft YaHei",sans-serif; }';
  if(!full)return {...sample,flow:true,html:clean(sample.html),css:shared+visual+
    '.stage { container-type:inline-size }\n.app-slide { --card:100cqw; position:relative; aspect-ratio:62/35; overflow:hidden; border-radius:20px; color:#14181f }\n.app-slide[data-pos="0"] .app-caption { font-size:clamp(14px,3.55cqw,22px) }'};
  const names=['hiring','work','tax','contract','law'];
  const rows=names.map((key,i)=>clean(PWParts['apps-'+key][2]).replace('data-pos="0"','data-pos="'+(i-3)+'"').replace('aria-current="true"','aria-current="'+(i===3)+'"'));
  const arrow=(side,label)=>'<button type="button" data-shift="'+side+'" aria-label="'+label+'企业应用"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+(side<0?'M21 12H3m7-7-7 7 7 7':'M3 12h18m-7-7 7 7-7 7')+'"/></svg></button>';
  const html='<section class="app-band" aria-label="企业应用" aria-roledescription="轮播">\n'+
    '  <div class="app-track" tabindex="0" role="group" aria-label="应用卡片，按左右方向键切换">\n'+rows.join('\n')+'\n  </div>\n'+
    '  <div class="app-controls">'+arrow(-1,'上一个')+arrow(1,'下一个')+'</div>\n  <span class="app-announcement" role="status"></span>\n</section>';
  const css=shared+visual+`
.app-band { container-type:inline-size }
.app-track {
  --card:clamp(360px,32cqw,620px);
  --wing:calc(var(--card)*20/31);
  --space:clamp(8px,.72cqw,12px);
  --step:calc((var(--card) + var(--wing)) * .5 + var(--space));
  position:relative; height:calc(var(--card) * 35 / 62);
  overflow:hidden; overflow:clip; touch-action:pan-y pinch-zoom; user-select:none;
  cursor:grab; color:#14181f;
}
.app-slide {
  position:absolute; top:0; left:50%; height:100%; width:var(--wing);
  transform:translateX(calc(-50% + var(--drag,0px)));
  margin-left:calc(var(--side,0) * (var(--step) + var(--jump,0) * (var(--wing) + var(--space))));
  background:#e1efff; overflow:hidden; border-radius:clamp(10px,1cqw,20px);
  transition:margin-left .44s cubic-bezier(.22,.65,.24,1), width .44s cubic-bezier(.22,.65,.24,1), transform .44s cubic-bezier(.22,.65,.24,1);
}
.app-track:active {cursor:grabbing}
.app-track.dragging .app-slide {transition:none}
.app-slide[data-pos="0"] {width:var(--card)}
.app-caption {font-size:clamp(14px,.98cqw,18px)}
.app-slide[data-pos="0"] .app-caption {font-size:clamp(16px,1.24cqw,22px)}
.app-controls { display:flex; justify-content:center; gap:12px; margin-top:clamp(18px,1.8cqw,32px) }
.app-controls button {
  display:grid; place-items:center; width:62px; height:36px; border:1px solid #2450ff7a;
  color:var(--pw-brand); border-radius:99px; transition:background .2s,border-color .2s;
}
.app-controls svg {display:block; transition:transform .2s}
.app-controls button:is(:hover,:focus-visible) {background:#2450ff0f; border-color:currentColor}
.app-controls button:is(:hover,:focus-visible) svg {transform:translateX(3px)}
.app-controls button[data-shift="-1"]:is(:hover,:focus-visible) svg {transform:translateX(-3px)}
.app-track:focus-visible {outline-offset:-2px}
.app-announcement {position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%)}
@container (max-width:680px) {
  .app-track {--card:min(460px,100cqw - 56px); --wing:var(--card)}
  .app-slide[data-pos="0"] .app-caption {font-size:clamp(14px,3.85cqw,18px)}
  .app-controls button {height:40px}
}
@media(prefers-reduced-motion:reduce) { .app-band * {transition:none} }
`;
  function carousel(){
    const band=document.querySelector('.app-band'),track=band.querySelector('.app-track');
    const cards=Array.from(track.children),total=cards.length;
    let current=cards.findIndex(el=>el.dataset.pos==='0'),drag=null;
    const radius=Math.max(3,Math.ceil(total/2)+2);
    const ring=[];
    function at(delta){
      return cards[(current+delta+total)%total].cloneNode(true);
    }
    function place(el,pos){
      el.dataset.pos=pos;
      el.style.setProperty('--side',Math.sign(pos));
      el.style.setProperty('--jump',Math.max(0,Math.abs(pos)-1));
      el.setAttribute('aria-current',String(!pos));
      el.setAttribute('aria-hidden',String(Math.abs(pos)>Math.floor(total/2)));
    }
    for(let i=-radius;i<=radius;i++){
      const node=at(i);place(node,i);ring.push(node);
    }
    track.replaceChildren(...ring);
    function step(delta){
      current=(current+delta+total)%total;
      const edge=at(delta*radius);
      if(delta===1){ring.shift().remove();ring.push(edge)}
      else {ring.pop().remove();ring.unshift(edge)}
      ring.forEach((el,i)=>place(el,i-radius));
      track.append(edge);
      band.querySelector('[role=status]').textContent=ring[radius].getAttribute('aria-label')+'，第 '+(current+1)+' 个，共 '+total+' 个';
    }
    band.querySelectorAll('[data-shift]').forEach(btn=>btn.addEventListener('click',()=>step(Number(btn.dataset.shift))));
    band.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.metaKey||e.ctrlKey)return;
      e.preventDefault();step(e.key==='ArrowRight'?1:-1);
    });
    track.addEventListener('pointerdown',e=>{
      if(e.button!==0||!e.isPrimary)return;
      drag={x:e.clientX,y:e.clientY,id:e.pointerId};
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointermove',e=>{
      if(drag?.id!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.abs(dx)<5||Math.abs(dx)<Math.abs(dy))return;
      const limit=ring[radius].clientWidth*.48;
      track.classList.add('dragging');
      track.style.setProperty('--drag',Math.max(-limit,Math.min(limit,dx))+'px');
    });
    function end(e){
      if(drag?.id!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      drag=null;track.classList.remove('dragging');track.style.removeProperty('--drag');
      if(e.type==='pointerup'&&Math.abs(dx)>32&&Math.abs(dx)>1.25*Math.abs(dy))step(dx<0?1:-1);
    }
    for(const evt of ['pointerup','pointercancel','lostpointercapture'])track.addEventListener(evt,end);
  }
  return {...sample,flow:true,html,css,js:'('+carousel.toString()+')();',hint:'点击左右箭头、拖动卡片或在触屏上左右滑动。聚焦后也可以用方向键切换。'};
};
