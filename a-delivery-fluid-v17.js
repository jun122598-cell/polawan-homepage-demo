/** A soft, deforming ribbon of light behind the delivery card. No remote assets. */
export function initDeliveryFluid({canvas,root,reduce,getPaused=()=>false,getStage=()=>0}) {
  const noop={sync(){},destroy(){}};
  if(!canvas||!root)return noop;
  const ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return noop;
  canvas.setAttribute('aria-hidden','true');

  const TAU=Math.PI*2;
  let width=0,height=0,dpr=1,frame=0,last=0,time=0,paintTime=0;
  let destroyed=false,visible=false,lastStage=-1;
  const initial=root.getBoundingClientRect();
  visible=initial.bottom>0&&initial.top<innerHeight;
  const running=()=>!destroyed&&visible&&!document.hidden&&!reduce?.matches&&!getPaused();
  const stage=()=>Number(getStage())||0;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));

  // The path itself breathes and folds. The light also travels along it, so the
  // result does not read as a rotating ellipse or a traced rectangular border.
  function point(angle,t,layer=0) {
    const s=lastStage*.16;
    const c=Math.cos(angle),n=Math.sin(angle);
    const x=Math.sign(c)*Math.pow(Math.abs(c),.62);
    const y=Math.sign(n)*Math.pow(Math.abs(n),.68);
    const swell=1+.032*Math.sin(angle*3-t*.38+s)
      +.022*Math.cos(angle*2+t*.31-layer*.7)
      +.012*Math.sin(angle*5-t*.19+layer);
    return {
      x:width*(.5+.44*x*swell+.010*Math.sin(angle*2+t*.26+layer)),
      y:height*(.515+.445*y*swell+.011*Math.cos(angle*3-t*.21+s))
    };
  }

  function wash(x,y,rx,ry,color,opacity) {
    ctx.save();
    ctx.translate(x*width,y*height);
    ctx.scale(rx*width,ry*height);
    const g=ctx.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,`rgba(${color},${opacity})`);
    g.addColorStop(.4,`rgba(${color},${opacity*.48})`);
    g.addColorStop(1,`rgba(${color},0)`);
    ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }

  function closedPath(t,offset=0) {
    ctx.beginPath();
    for(let j=0;j<=180;j++) {
      const p=point(j/180*TAU,t,offset);
      if(j===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);
    }
    ctx.closePath();
  }

  // A tapered strip with a changing cross section makes the main light feel
  // like silk carried by a current. Each strip folds at a different rate.
  function ribbon(t,phase,span,baseWidth,layer,opacity) {
    // Keep the brighter U-shaped current below the card. It sways and folds
    // rather than rotating behind the opaque card and disappearing for seconds.
    const start=phase+Math.sin(t*.22+layer*.4)*.22+lastStage*.04;
    const count=100,outer=[],inner=[],center=[];
    for(let j=0;j<=count;j++) {
      const u=j/count,a=start+span*u;
      const p=point(a,t,layer);
      const before=point(a-.008,t,layer),after=point(a+.008,t,layer);
      const dx=after.x-before.x,dy=after.y-before.y;
      const length=Math.hypot(dx,dy)||1,nx=-dy/length,ny=dx/length;
      const taper=Math.pow(Math.max(0,Math.sin(u*Math.PI)),.85);
      const fold=.84+.16*Math.sin(a*3-t*.43+layer);
      const breadth=baseWidth*taper*fold;
      const twist=Math.sin(u*TAU-t*.27+layer)*baseWidth*.14;
      outer.push({x:p.x+nx*(breadth+twist),y:p.y+ny*(breadth+twist)});
      inner.push({x:p.x-nx*(breadth-twist),y:p.y-ny*(breadth-twist)});
      center.push(p);
    }
    const first=center[0],end=center[count];
    const gradient=ctx.createLinearGradient(first.x,first.y,end.x,end.y);
    gradient.addColorStop(0,'rgba(25,71,190,0)');
    gradient.addColorStop(.18,`rgba(44,107,255,${opacity*.42})`);
    gradient.addColorStop(.47,`rgba(67,132,255,${opacity})`);
    gradient.addColorStop(.62,`rgba(141,202,255,${opacity*.92})`);
    gradient.addColorStop(.82,`rgba(76,137,255,${opacity*.45})`);
    gradient.addColorStop(1,'rgba(36,85,220,0)');
    ctx.beginPath();
    outer.forEach((p,j)=>j?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
    for(let j=count;j>=0;j--)ctx.lineTo(inner[j].x,inner[j].y);
    ctx.closePath();ctx.fillStyle=gradient;ctx.fill();

    // Narrow flowing creases inside the broad ribbon, never a hard neon edge.
    for(let line=0;line<4;line++) {
      const position=(line+1)/5;
      ctx.beginPath();
      for(let j=0;j<=count;j++) {
        const a=outer[j],b=inner[j];
        const x=a.x+(b.x-a.x)*position,y=a.y+(b.y-a.y)*position;
        if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      ctx.strokeStyle=gradient;
      ctx.lineWidth=.7+line*.35;
      ctx.globalAlpha=.27;ctx.stroke();ctx.globalAlpha=1;
    }
  }

  function draw() {
    if(destroyed||!width||!height)return;
    lastStage=stage();
    ctx.clearRect(0,0,width,height);
    const t=time,scale=clamp(Math.min(width,height)/650,.48,1.2);
    const drift=Math.sin(t*.2)*.035;
    wash(.14+drift,.75,.33,.36,'44,107,255',.29);
    wash(.88,.35-drift,.30,.43,'39,88,223',.24);
    wash(.46-drift,.93,.40,.23,'85,145,255',.32);

    const edge=ctx.createLinearGradient(0,height,width,0);
    edge.addColorStop(0,'rgba(58,122,255,.12)');
    edge.addColorStop(.42,'rgba(44,95,213,.04)');
    edge.addColorStop(1,'rgba(119,139,255,.12)');
    ctx.save();
    ctx.strokeStyle=edge;ctx.lineWidth=22*scale;
    ctx.shadowColor='rgba(70,138,255,.36)';ctx.shadowBlur=24*scale;
    closedPath(t);ctx.stroke();ctx.restore();

    // Broad diffuse ribbons first; sharper folds stay subordinate to the UI.
    ctx.save();ctx.globalCompositeOperation='screen';
    ctx.filter=`blur(${12*scale}px)`;
    ribbon(t,.03,3.05,38*scale,0,.64);
    ribbon(t,3.32,2.68,28*scale,1,.41);
    ctx.filter='none';
    ribbon(t,.03,3.05,18*scale,0,.86);
    ribbon(t,3.32,2.68,14*scale,1,.51);
    ribbon(t,.48,2.3,6*scale,2,.29);
    ctx.restore();
  }

  function stop() {
    if(frame)cancelAnimationFrame(frame);
    frame=0;last=0;paintTime=0;
  }
  function tick(now) {
    frame=0;
    if(!running()){last=0;paintTime=0;return;}
    if(!last)last=now;
    time+=Math.min(now-last,60)/1000;last=now;
    // Cap the decorative surface at 30 fps independently of display refresh.
    if(now-paintTime>=1000/30){paintTime=now;draw();}
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    if(destroyed)return;
    if(lastStage!==stage())draw();
    if(running()) {if(!frame){last=0;frame=requestAnimationFrame(tick);}}
    else stop();
  }
  function resize() {
    if(destroyed)return;
    const r=canvas.getBoundingClientRect();
    width=Math.max(1,r.width);height=Math.max(1,r.height);
    dpr=Math.min(devicePixelRatio||1,1.5);
    const w=Math.round(width*dpr),h=Math.round(height*dpr);
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    ctx.setTransform(dpr,0,0,dpr,0,0);draw();sync();
  }
  const resizeObserver=new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const visibilityObserver=new IntersectionObserver(entries=>{
    visible=entries[0]?.isIntersecting??false;sync();
  },{threshold:0});
  visibilityObserver.observe(root);
  const mutationObserver=new MutationObserver(sync);
  mutationObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  mutationObserver.observe(root,{attributes:true,attributeFilter:['class','data-stage','data-delivery-stage','data-running','data-paused']});
  document.addEventListener('visibilitychange',sync);
  reduce?.addEventListener?.('change',sync);
  resize();
  return {
    sync,
    destroy() {
      destroyed=true;stop();resizeObserver.disconnect();visibilityObserver.disconnect();mutationObserver.disconnect();
      document.removeEventListener('visibilitychange',sync);
      reduce?.removeEventListener?.('change',sync);
      ctx.clearRect(0,0,width,height);
    }
  };
}
