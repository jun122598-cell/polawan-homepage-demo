(() => {
  const catalog = document.getElementById('projects');
  const search = document.getElementById('query');
  document.querySelectorAll('[data-query]').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('#industries button')?.click();
      document.getElementById('status').value = '';
      document.getElementById('budget').value = '';
      search.value = link.dataset.query;
      search.dispatchEvent(new Event('input', {bubbles: true}));
      catalog.scrollIntoView();
    });
  });

  const canvas = document.querySelector('.network-art canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let scale, width, height, visible = true, request = 0, last = 0;
  const panels = [
    [264, 111, '成果验收'], [174, 107, '里程碑'], [92, 125, '团队匹配'],
    [-104, 110, '项目范围'], [-187, 105, '业务场景'], [-265, 93, '企业需求']
  ];

  // An oblique projection keeps the glass panels on a common axis.
  function project(x, depth, z) {
    return [x * .84 + depth * .67, -x * .17 + depth * .25 - z];
  }
  function polygon(points, fill, stroke) {
    ctx.beginPath();
    points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
  }
  function gradient(from, to, stops) {
    const g = ctx.createLinearGradient(...from, ...to);
    stops.forEach(([pos,color]) => g.addColorStop(pos,color));
    return g;
  }
  function block(x, breadth, depth, z, palette) {
    const a=x-breadth/2, b=x+breadth/2, c=-depth/2, d=depth/2;
    const corner=(u,v,h)=>project(u,v,h);
    const tl=corner(a,c,z),tr=corner(a,d,z),br=corner(a,d,0),bl=corner(a,c,0);
    polygon([tl,corner(b,c,z),corner(b,d,z),tr],palette.top,'#ffffffe0');
    polygon([tr,corner(b,d,z),corner(b,d,0),br],palette.side,'#a6b1f981');
    polygon([tl,tr,br,bl],gradient(tl,br,palette.face),'#ffffffed');
    return tl;
  }
  function glass(x,z,label,index) {
    const origin=block(x,5,141,z,{top:'#edefff',side:'#9eacffbb',face:[[0,'#aebfffdb'],[.35,'#e9f4ffd9'],[.68,'#a5abffbf'],[1,'#7575e8a8']]});
    ctx.save(); ctx.transform(.67,.25,0,1,...origin);
    ctx.strokeStyle='#f9fbff';ctx.lineWidth=1.5;
    ctx.strokeRect(4,4,132,z-8);
    ctx.fillStyle='#3b4aa6';ctx.font='600 15px "PingFang SC", sans-serif';ctx.fillText(label,13,24);
    ctx.globalAlpha=.8;
    if (index%2) {
      for(let i=0;i<5;i++){ctx.fillStyle=['#9ba7f2','#707edf','#5368d2'][i%3];ctx.fillRect(16+i*18,z-17-(i*9+13)%37,10,12+(i*9+13)%37);}
    } else {
      ctx.strokeStyle='#5575cc';for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(16,42+i*13);ctx.lineTo(111-i*11,42+i*13);ctx.stroke();}
    }
    ctx.restore();
  }
  function core() {
    const o=block(0,89,145,128,{top:'#8185ff',side:'#5149f4',face:[[0,'#4737e8'],[.4,'#6960ff'],[.78,'#807aff'],[1,'#b0aafa']]});
    ctx.save();ctx.transform(.67,.25,0,1,...o);
    const shine=ctx.createRadialGradient(68,76,0,68,76,65);
    shine.addColorStop(0,'#fff5');shine.addColorStop(1,'#fff0');ctx.fillStyle=shine;ctx.fillRect(0,0,145,128);
    ctx.strokeStyle='#b6c6ffac';ctx.lineWidth=1.4;ctx.strokeRect(7,7,131,114);
    ctx.beginPath();ctx.moveTo(72,26);ctx.bezierCurveTo(77,49,85,58,110,64);
    ctx.bezierCurveTo(85,69,77,81,72,105);ctx.bezierCurveTo(66,81,58,70,34,64);
    ctx.bezierCurveTo(59,58,67,49,72,26);ctx.fillStyle='#fff';ctx.fill();ctx.restore();
  }
  function rail(depth,time) {
    ctx.save();
    for(let i=-30;i<=30;i++) {
      const x=i*38;
      const wave=Math.exp(-((x/390)**2));
      const v=depth*(.22+.78*wave), nextV=depth*(.22+.78*Math.exp(-(((x+34)/390)**2)));
      const points=[project(x,v,0),project(x+34,nextV,0),project(x+34,nextV+6,0),project(x,v+6,0)];
      const light=.5+.5*Math.cos(i*.36-time*.7);
      const alpha=(.42+.48*wave)*(.45+.55*light);
      polygon(points,'rgba(123,121,249,'+alpha+')','#ffffffb0');
      polygon([points[3],points[2],project(x+34,nextV+6,-5),project(x,v+6,-5)],'rgba(131,153,250,'+alpha*.58+')');
    }
    ctx.restore();
  }
  function draw(time) {
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(canvas.width/width,0,0,canvas.height/height,width/2*(canvas.width/width),height*.77*(canvas.height/height));
    ctx.scale(scale,scale);
    ctx.save();ctx.scale(1,.21);
    const shadow=ctx.createRadialGradient(0,40,0,0,40,460);
    shadow.addColorStop(0,'#767dea44');shadow.addColorStop(1,'#9494ec00');ctx.fillStyle=shadow;ctx.fillRect(-480,-425,960,940);ctx.restore();
    rail(-107,time);
    panels.slice(0,3).forEach(([x,z,label],i)=>glass(x,z,label,i));
    core();
    panels.slice(3).forEach(([x,z,label],i)=>glass(x,z,label,i+3));
    rail(108,time);
  }
  function resize() {
    const rect=canvas.getBoundingClientRect();
    width=rect.width;height=rect.height; if (!width || !height) return;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    scale=Math.min(height/270,width/660);
    draw(reduced.matches?0:performance.now()/1000);
  }
  function tick(ms) {
    request=0;
    if(!visible||document.hidden||reduced.matches)return;
    if(ms-last>=45){draw(ms/1000);last=ms;}
    request=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(request);
    if(reduced.matches){draw(0);return;}
    if(visible&&!document.hidden)request=requestAnimationFrame(tick);
  }
  resize();new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(canvas);
  reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
})();
