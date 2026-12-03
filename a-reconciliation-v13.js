/** A readable, guided procurement reconciliation flow. No service calls. */
export function initReconciliationFlow({root,reduce,getPaused=()=>false,onStart=()=>{}}){
  if(!root)return {destroy(){}};
  const stages=[...root.querySelectorAll('[data-recon-stage]')],tasks=[...root.querySelectorAll('[data-recon-task]')];
  const canvas=root.querySelector('.recon-canvas'),flow=root.querySelector('.recon-flow');
  const source=root.querySelector('[data-recon-node="source"]'),platform=root.querySelector('[data-recon-node="platform"]');
  const output=root.querySelector('[data-recon-node="output"]'),human=root.querySelector('.recon-human');
  const wires=[...root.querySelectorAll('[data-recon-wire]')],svg=root.querySelector('.recon-connections');
  const pause=root.querySelector('[data-recon-pause]'),replay=root.querySelector('[data-recon-replay]');
  const checkpoint=root.querySelector('[data-recon-checkpoint]'),note=root.querySelector('[data-recon-note]'),live=root.querySelector('.recon-live');
  const durations=[3500,5200,4600,4500];
  const files=[...root.querySelectorAll('.recon-files>span')],sampleDocs=[...root.querySelectorAll('.recon-sample-docs>div')];
  const notes=[
    '先把三单对账口径写清楚，再由企业确认说明书。',
    '说明书确认后，生成六项工作建议；每项对应明确的交付物。',
    '任务与分工由你确认，再匹配团队和档期。',
    'AI 标记记录差异，仓库复核原因，财务主管按约定标准验收。'
  ];
  const checkpoints=['先由企业确认需求说明书','按已确认说明书拆解任务','确认任务后，再匹配团队','交付差异、原单与复核记录'];
  let stage=0,elapsed=0,last=0,frame=0,resizeFrame=0,visible=false,hovering=false,destroyed=false;
  let reducedMotion=Boolean(reduce?.matches),stopped=reducedMotion,hotTask=-1;
  const basePaths=wires.map(w=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('class','recon-wire-base');svg.insertBefore(p,w);w.setAttribute('pathLength','1');return p});
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const focused=()=>canvas.contains(document.activeElement)||root.querySelector('.recon-stages').contains(document.activeElement);
  const running=()=>visible&&!stopped&&!hovering&&!focused()&&!getPaused()&&!document.hidden&&!reduce?.matches;
  function drawConnections(){
    resizeFrame=0;if(destroyed)return;
    const origin=flow.getBoundingClientRect();
    const box=node=>{const r=node.getBoundingClientRect();return{x:r.left-origin.left,y:r.top-origin.top,w:r.width,h:r.height}};
    const a=box(source),b=box(platform),out=box(output),end=box(human);
    const mid=(x,y,toX,toY)=>`M${x},${y} C${x+(toX-x)*.48},${y} ${toX-(toX-x)*.48},${toY} ${toX},${toY}`;
    const paths=[mid(a.x+a.w,a.y+a.h*.5,b.x,b.y+b.h*.5)];
    tasks.forEach(task=>{const c=box(task);paths.push(mid(b.x+b.w,b.y+b.h*.5,c.x,c.y+c.h*.5))});
    const tail=box(tasks[tasks.length-1]);
    paths.push(`M${tail.x+tail.w*.73},${tail.y+tail.h} C${tail.x+tail.w*.73},${out.y-12} ${end.x+end.w*.5},${out.y-12} ${end.x+end.w*.5},${out.y}`);
    wires.forEach((w,i)=>{w.setAttribute('d',paths[i]);basePaths[i].setAttribute('d',paths[i])});
  }
  function queueResize(){if(!resizeFrame)resizeFrame=requestAnimationFrame(drawConnections)}
  function status(){
    const reduced=Boolean(reduce?.matches),globallyPaused=Boolean(getPaused());
    pause.disabled=reduced||globallyPaused;
    pause.textContent=reduced?'已减少动效':globallyPaused?'全局已暂停':stopped?'继续播放':'暂停播放';
    pause.setAttribute('aria-pressed',String(reduced||globallyPaused||stopped));
    root.dataset.reconPlayback=running()?'playing':reduced||globallyPaused||stopped?'paused':'reading';
  }
  function syncPreference(){
    const next=Boolean(reduce?.matches);
    if(next!==reducedMotion){reducedMotion=next;if(next)stopped=true;updateMotion()}
  }
  function updateMotion(){
    const progress=elapsed/durations[stage];
    stages.forEach((button,i)=>button.style.setProperty('--recon-progress',String(i===stage?progress:0)));
    const still=Boolean(reduce?.matches);
    const segment=(delay,duration)=>still?1:clamp((elapsed-delay)/duration,0,1);
    wires.forEach((wire,i)=>{
      let amount=0;
      if(i===0)amount=stage>0?1:segment(180,700);
      else if(i<7)amount=stage>1?1:stage===1?segment(200+(i-1)*560,680):0;
      else amount=stage===3?segment(150,850):0;
      wire.style.setProperty('--wire-progress',String(amount));
    });
    const nextHot=stage===1?clamp(Math.floor(Math.max(0,elapsed-350)/660),0,5):stage===2?clamp(Math.floor(elapsed/720),0,5):-1;
    if(nextHot!==hotTask){hotTask=nextHot;tasks.forEach((task,i)=>task.classList.toggle('is-current',i===hotTask))}
    tasks.forEach((task,i)=>{
      task.classList.toggle('is-assigned',stage>=2);
      const start=460+i*560,local=(elapsed-start)/540;
      const moving=stage===1&&!still&&local>=0&&local<1;
      const x=moving?-12*Math.pow(1-local,3):0;
      task.style.transform=x?`translateX(${x.toFixed(2)}px)`:'none';
      task.classList.toggle('is-unfolding',moving);
    });
    files.forEach((file,i)=>{
      const local=(elapsed-180-i*160)/620;
      const x=stage===0&&!still&&local>=0&&local<1?-7*Math.pow(1-local,3):0;
      file.style.transform=x?`translateX(${x.toFixed(2)}px)`:'none';
    });
    sampleDocs.forEach((doc,i)=>{
      const local=(elapsed-220-i*180)/600;
      const y=stage===3&&!still&&local>=0&&local<1?5*Math.pow(1-local,3):0;
      doc.style.transform=y?`translateY(${y.toFixed(2)}px)`:'none';
    });
  }
  function select(index,{manual=false}={}){
    stage=(index+4)%4;elapsed=0;hotTask=-2;root.dataset.reconStage=String(stage);
    stages.forEach((button,i)=>{button.setAttribute('aria-selected',String(i===stage));button.tabIndex=i===stage?0:-1});
    canvas.setAttribute('aria-labelledby',`recon-stage-${stage}`);
    source.classList.toggle('is-current',stage===0);platform.classList.toggle('is-current',stage===0||stage===1);
    checkpoint.textContent=checkpoints[stage];note.textContent=notes[stage];
    if(manual){stopped=true;live.textContent=`${stages[stage].textContent.trim()}。${notes[stage]}`}
    updateMotion();status();sync();
  }
  function tick(now){
    frame=0;if(destroyed)return;
    syncPreference();
    if(!running()){last=0;status();return}
    const dt=last?Math.min(now-last,100):0;last=now;elapsed+=dt;
    if(elapsed>=durations[stage])select(stage+1);else updateMotion();
    if(running()&&!frame)frame=requestAnimationFrame(tick);
  }
  function sync(){
    if(destroyed)return;
    syncPreference();
    if(running()){if(!frame){last=0;frame=requestAnimationFrame(tick)}}
    else {if(frame)cancelAnimationFrame(frame);frame=0;last=0}
    status();
  }
  stages.forEach((button,i)=>{
    button.addEventListener('click',()=>select(i,{manual:true}));
    button.addEventListener('keydown',event=>{
      const keys={ArrowRight:stage+1,ArrowDown:stage+1,ArrowLeft:stage-1,ArrowUp:stage-1,Home:0,End:3};
      if(event.key in keys){event.preventDefault();select(keys[event.key],{manual:true});stages[stage].focus({preventScroll:true})}
    });
  });
  pause.addEventListener('click',()=>{stopped=!stopped;sync()});
  replay.addEventListener('click',()=>{stopped=Boolean(reduce?.matches);select(0);live.textContent='从确认说明书开始。'});
  root.querySelector('[data-recon-start]').addEventListener('click',()=>{stopped=true;sync();onStart('财务和仓库每月底核对采购单、入库单与供应商账单，希望先上传 ERP 导出的 Excel，统一公司、期间、供应商和单据匹配口径，自动整理差异清单与历史记录。仓库复核差异原因，财务主管确认验收，本期不改 ERP 接口。')});
  const enter=event=>{if(event.pointerType==='mouse'){hovering=true;sync()}};
  const leave=()=>{hovering=false;sync()};
  const focusChange=()=>queueMicrotask(sync);
  canvas.addEventListener('pointerenter',enter);canvas.addEventListener('pointerleave',leave);
  root.addEventListener('focusin',sync);root.addEventListener('focusout',focusChange);
  const onReduce=()=>{syncPreference();sync()};
  document.addEventListener('visibilitychange',sync);reduce?.addEventListener('change',onReduce);
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.18});io.observe(root);
  const resize=new ResizeObserver(queueResize);resize.observe(canvas);
  const globalState=new MutationObserver(sync);globalState.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  select(0);drawConnections();
  return {
    select:index=>select(index,{manual:true}),
    syncMotion:sync,
    destroy(){destroyed=true;if(frame)cancelAnimationFrame(frame);if(resizeFrame)cancelAnimationFrame(resizeFrame);io.disconnect();resize.disconnect();globalState.disconnect();canvas.removeEventListener('pointerenter',enter);canvas.removeEventListener('pointerleave',leave);root.removeEventListener('focusin',sync);root.removeEventListener('focusout',focusChange);document.removeEventListener('visibilitychange',sync);reduce?.removeEventListener('change',onReduce)}
  };
}
