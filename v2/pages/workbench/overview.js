/* Retired workbench bookmarks resolve to this hub in the shared router. */
(() => {
  'use strict';
  const directory=document.getElementById('pw-developer');
  // Coordinates follow the existing snow illustration, including its mobile crop.
  const horizon=directory.querySelector('.dev-horizon');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let sky;
  function createSky(){
    const canvas=document.createElement('canvas');
    canvas.width=2172;
    canvas.height=724;
    const ctx=canvas.getContext('2d');
    if(!ctx)return;
    horizon.append(canvas);
    const trails=[
      ['M350 270 C752 -17 1362 -28 1760 266',12,.18,1.25],
      ['M0 295 C180 307 205 410 360 428 S443 465 544 470 S651 506 723 525 S910 563 997 572',8,.52,1],
      ['M2172 272 C1970 293 1910 410 1730 442 S1600 470 1505 505 S1370 519 1305 549 L1160 571',7.5,.09,1],
      ['M0 388 C330 414 381 574 909 584',6,.06,.65],
      ['M2172 404 C1851 424 1654 554 1204 586',6.8,.63,.75]
    ].map(([d,period,phase,scale])=>{
      const path=document.createElementNS('http://www.w3.org/2000/svg','path');
      path.setAttribute('d',d);
      const length=path.getTotalLength();
      return {path,length,period,phase,scale};
    });
    const flakes=Array.from({length:95},()=>({
      x:Math.random()*canvas.width, y:Math.random()**.6,
      phase:Math.random(),period:5+Math.random()*6,radius:.6+Math.random()*1.4
    }));
    const glow=ctx.createRadialGradient(0,0,0,0,0,1);
    glow.addColorStop(0,'#ffffff');
    glow.addColorStop(.15,'#d1f4ffb0');
    glow.addColorStop(.42,'#8bdcff4d');
    glow.addColorStop(1,'#a6cfff00');
    const pi=Math.PI;
    function light(w,h){
      ctx.save();
      ctx.scale(w,h);
      ctx.fillStyle=glow;
      ctx.fillRect(-1,-1,2,2);
      ctx.restore();
    }
    function draw(time){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle='#fff';
      for(const f of flakes){
        const t=(time/f.period+f.phase)%1;
        const x=f.x+30*t+7*Math.sin(t*2*pi+f.x);
        // Concentrate snow near the ridges and keep the centre clear for the copy.
        const edge=Math.min(1,Math.abs(x-1086)/750);
        const y=566-230*edge*edge-170*(1-f.y)-80*t;
        ctx.globalAlpha=Math.sin(t*pi)**2*edge*.86;
        ctx.beginPath();
        ctx.arc(x,y,f.radius,0,2*pi);
        ctx.fill();
      }
      for(const {path,length,period,phase,scale} of trails){
        const t=(time/period+phase)%1;
        const p=path.getPointAtLength(t*length);
        const q=path.getPointAtLength(t*length+1);
        ctx.save();
        ctx.translate(p.x,p.y);
        ctx.rotate(Math.atan2(q.y-p.y,q.x-p.x));
        ctx.scale(scale,scale);
        ctx.globalAlpha=Math.min(1,Math.sin(t*pi)*2);
        light(104,22);
        light(86,4);
        light(16,16);
        ctx.restore();
      }
    }
    let frame=0,last=0;
    function tick(now){
      if(now-last>=32){draw(now/1000);last=now}
      frame=requestAnimationFrame(tick);
    }
    return active=>{
      if(active&&!frame)frame=requestAnimationFrame(tick);
      if(!active&&frame){cancelAnimationFrame(frame);frame=0}
    };
  }
  let inView=false;
  function syncSky(){
    const active=inView&&!directory.hidden&&!document.hidden&&!reduce.matches;
    if(active&&!sky)sky=createSky();
    sky?.(active);
  }
  new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting;
    syncSky();
  }).observe(horizon);
  reduce.addEventListener('change',syncSky);
  document.addEventListener('visibilitychange',syncSky);

  window.pwOverview={
    route(visible){
      directory.hidden=!visible;
      syncSky();
      if(visible)document.title='开发者中心 · PolaWan';
    }
  };
})();
