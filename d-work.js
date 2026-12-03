(() => {
// The scene models are drawn in a shared orthographic projection. Translucent
// bevels, front edges and moving reflections give the six objects consistent materials.
function paintSculpture(canvas, scene, seconds) {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
  const width = Math.round(w * dpr), height = Math.round(h * dpr);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width; canvas.height = height;
  }
  const c = canvas.getContext('2d');
  if (!c) return;
  c.setTransform(dpr,0,0,dpr,0,0); c.clearRect(0,0,w,h);
  const scale = Math.min(w / 405, h / 280);
  c.translate(w / 2, h / 2 + 41 * scale); c.scale(scale,scale);
  const yaw = .61 + .09 * Math.sin(seconds * 1.18), co = Math.cos(yaw), si = Math.sin(yaw);
  const P = ([x,y,z=0]) => [co*x-si*y, (si*x+co*y)*.45-z*.94];
  const lin = (x,y,ex,ey,stops) => {
    const g = c.createLinearGradient(x,y,ex,ey);
    stops.forEach(([at,color])=>g.addColorStop(at,color)); return g;
  };
  function path(points, fill, stroke, lineWidth=1) {
    c.beginPath(); c.moveTo(...points[0]); points.slice(1).forEach(p=>c.lineTo(...p));
    if (fill) {c.closePath(); c.fillStyle=fill; c.fill();}
    if (stroke) {c.strokeStyle=stroke;c.lineWidth=lineWidth;c.lineJoin='round';c.lineCap='round';c.stroke();}
  }
  const line = (points,color,width=1) => path(points.map(P),null,color,width);
  function surface(points,stops,rim='#e5f5ffb3') {
    const coords = points.map(P);
    const xx=coords.map(p=>p[0]), yy=coords.map(p=>p[1]);
    path(coords,lin(Math.min(...xx),Math.min(...yy),Math.max(...xx)+1,Math.max(...yy)+1,stops),rim,.82);
  }
  function shadow(x,y,rx,ry,alpha) {
    c.save(); c.translate(x,y); c.scale(rx,ry);
    const g=c.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,'rgba(65,72,192,'+alpha+')');g.addColorStop(.46,'rgba(81,103,221,'+alpha*.56+')');g.addColorStop(1,'rgba(100,144,248,0)');
    c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
  }
  const glass={
    ice:['#fbffffe8','#b8ebffab','#629efee5','#3680ebd4','#9fd6ffd9'],
    blue:['#e8f9fff2','#609efff0','#3656f8ef','#23359f','#94adff'],
    lilac:['#f4eafff5','#bc9bfff0','#8059f0ed','#613ac7','#d8cafb'],
    violet:['#f7edffe8','#cdbbffcb','#9576f6eb','#7958daeb','#c9bcff'],
    rose:['#fff6fff0','#f4bde1e8','#c493f5f2','#b475c9','#ffdaf0'],
    paper:['#ffffff','#f3faff','#cfdfff','#9fb6e2','#f8fcff'],
    ink:['#7993ec','#506dd7','#354ea9','#243e91','#869fea']
  };
  const gradient=(a,b,e)=>[[0,a],[.42,b],[1,e]];
  function slab(x,y,z,dx,dy,dz,material) {
    const [hi,mid,low,side,edge]=glass[material];
    const top=z+dz,X=x+dx,Y=y+dy;
    // Both visible walls include a narrow polished edge at the bottom.
    surface([[X,y,z],[X,Y,z],[X,Y,top],[X,y,top]],[[0,side],[.45,low],[.93,mid],[1,edge]]);
    surface([[x,Y,z],[X,Y,z],[X,Y,top],[x,Y,top]],[[0,low],[.4,side],[.87,mid],[1,edge]]);
    surface([[x,y,top],[X,y,top],[X,Y,top],[x,Y,top]],gradient(hi,mid,low));
    if (material!=='paper' && dx>12 && dy>4) {
      // A diagonal studio strip reflects across the top; the bevel repeats it
      // as a narrow spectral line along the cut edge.
      const pts=[[x,y,top],[X,y,top],[X,Y,top],[x,Y,top]].map(P);
      const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
      const glint=.38+.18*Math.sin(seconds*1.7+x*.026+z*.031);
      path(pts,lin(Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys),[
        [0,'#ffffff24'],[glint-.11,'#ffffff08'],[glint,'#ffffff90'],[glint+.035,'#bbedff39'],[glint+.17,'#4536db12'],[1,'#9383ff22']
      ]));
      line([[x+.6,Y,top-.25],[X,Y,top-.25]],'#f1deffcc',.7);
      if(dz>=5) line([[x,Y,z+1],[X,Y,z+1],[X,y,z+1]],'#8cb7ffcc',.75);
    }
    if(dx>24&&dy>18) line([[x+2,Y-1,top+.4],[X-1,Y-1,top+.4],[X-1,y+2,top+.4]],'#ffffffc4',.95);
    return top;
  }
  function lineOnTop(x,y,z,length,color='#6486b9bb',width=2) {
    line([[x,y,z],[x+length,y,z]],color,width);
  }
  function ring(cx,cy,rx,ry,width,colors) {
    c.save();c.beginPath();c.ellipse(cx,cy,rx,ry,-.17,0,Math.PI*2);
    c.lineWidth=width;c.strokeStyle=lin(cx-rx,cy-ry,cx+rx,cy+ry,colors);c.stroke();c.restore();
  }
  function ball(point,r,col) {
    const [x,y]=P(point);const g=c.createRadialGradient(x-r*.35,y-r*.5,r*.12,x,y,r);
    g.addColorStop(0,'#fefeff');g.addColorStop(.24,'#c5edff');g.addColorStop(.64,col);g.addColorStop(.92,'#6e70dbc9');g.addColorStop(1,'#ddd7ff');
    c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=g;c.fill();
  }
  const wave=Math.sin(seconds*2.1), wave2=Math.sin(seconds*2.1+.9);
  shadow(3,17,175,47,.37);
  const base=slab(-103,-78,-16,206,153,6,'ice');
  slab(-97,-72,base+.6,193,140,3,'ice');
  // The upper object casts a colored contact shadow on the base plate.
  c.save();
  const baseTop=base+3.6;
  const plate=[[-97,-72,baseTop],[96,-72,baseTop],[96,68,baseTop],[-97,68,baseTop]].map(P);
  c.beginPath();c.moveTo(...plate[0]);plate.slice(1).forEach(p=>c.lineTo(...p));c.closePath();c.clip();
  shadow(2,6,97,26,.4);shadow(13,8,65,18,.24);
  c.restore();
  const lift=wave*4.8;
  c.save();c.translate(0,-lift);
  if(scene===0) {
    // Three invoices fan apart above the reconciliation scanner.
    for(let i=0;i<3;i++) {
      const x=-85+i*11+(i-1)*6*wave2,y=-61-i*5,z=9+i*(22+4.7*wave2);
      const top=slab(x,y,z,155,101,i===2?6:8,['blue','lilac','paper'][i]);
      if(i===2) {
        slab(x+10,y+10,top,17,16,1.3,'blue');
        lineOnTop(x+34,y+14,top+1,69,'#3e68bb',3);
        lineOnTop(x+34,y+21,top+1,41,'#94add4',2);
        for(let k=0;k<4;k++) {
          lineOnTop(x+13,y+38+k*13,top+1,127,'#a8c0dd',1);
          lineOnTop(x+13,y+42+k*13,top+1,36+k*5,'#8ca6c4',2);
          lineOnTop(x+113,y+42+k*13,top+1,20,'#5488c3',2);
        }
        const scanY=y+34+((seconds*.40)%1)*59;
        line([[x+5,scanY,top+2],[x+150,scanY,top+2]],'#5286ffcb',1.6);
        surface([[x+5,scanY,top+2],[x+150,scanY,top+2],[x+150,scanY+9,top+2],[x+5,scanY+9,top+2]],[[0,'#3d80ff08'],[.55,'#70d1ffb5'],[1,'#aa8bff20']],null);
      }
    }
    const mark=P([66,25,77+4*wave2]);
    c.save();c.translate(...mark);c.rotate(-.16);
    c.beginPath();c.arc(0,0,19,0,7);c.fillStyle=lin(-17,-16,17,18,gradient('#bfeeff','#648eff','#6254d2'));c.fill();
    c.strokeStyle='#f4fbffe3';c.lineWidth=1.3;c.stroke();
    path([[-8,0],[-3,5],[8,-6]],null,'#fff',3);c.restore();
  } else if(scene===1) {
    // Unequal translucent book spines and the search lens have their own depths.
    const heights=[81,98,74,105], mats=['blue','ice','violet','lilac'];
    heights.forEach((bh,i)=>{
      const x=-74+i*29,z=2+Math.sin(seconds*2+i*.65)*2;
      const top=slab(x,-33,z,23,49,bh,mats[i]);
      slab(x+3,-31,top+.2,17,43,1.7,'paper');
      for(let j=0;j<3;j++) line([[x+4,16.7,top-15-j*5],[x+19,16.7,top-15-j*5]],'#ffffffbe',1.3);
    });
    const [x,y]=P([66,33,68+wave*3]);
    path([[x+15,y+20],[x+34,y+43]],null,'#6570c7',9);
    path([[x+14,y+19],[x+31,y+40]],null,'#c2bcff',3);
    c.beginPath();c.ellipse(x,y,28,33,-.21,0,7);c.fillStyle=lin(x-21,y-30,x+23,y+32,gradient('#e4fbff7a','#9bccff4a','#9699ffa9'));c.fill();
    ring(x,y,28,33,7,gradient('#fff','#9bbbff','#665cd6'));
    ring(x,y,32,37,1.2,gradient('#fff','#c6e5ff','#a4b8ff'));
  } else if(scene===2) {
    slab(-77,-45,-2,144,85,11,'blue');
    slab(-70,-40,9,129,69,62,'ice');
    for(let j=0;j<3;j++) surface([[-60+j*39,29.4,16],[-29+j*39,29.4,16],[-29+j*39,29.4,57],[-60+j*39,29.4,57]],gradient('#fbfdff','#b6d6ff','#7c9edc'));
    slab(-77,-46,71,145,85,9,'lilac');
    for(let j=0;j<7;j++) {
      const x=-78+j*21;
      surface([[x,18,79],[x+21,18,79],[x+21,48,63],[x,48,63]],gradient(...(j%2 ? ['#deedff','#a3c3fc','#8faef0']:['#b4c9ff','#798df5','#526dd5'])));
      surface([[x,48,63],[x+21,48,63],[x+21,48,57],[x,48,57]],gradient('#e7eaff','#a4aff4','#7187dd'));
    }
    const x=-48+((seconds*.34)%1)*86;
    surface([[x,-30,82],[x+3,-30,82],[x+3,46,43],[x,46,43]],gradient('#d7faff33','#73beff99','#bab3ff66'),null);
    ball([69,20,92+wave*4],8,'#8298ff');
  } else if(scene===3) {
    slab(-75,-60,3,133,110,10,'violet');
    const top=slab(-71,-55,15,126,102,4,'paper');
    slab(-28,-59,top,49,12,4,'ink');
    for(let j=0;j<6;j++) lineOnTop(-56,-34+j*11,top+1, j===0?47:j===5?55:95-j*3,j===0?'#617fc8':'#95abc9',j===0?4:2);
    const sx=10+Math.sin(seconds*1.9)*8, sy=16;
    line([[sx-19,sy+9,top+1],[sx-12,sy-7,top+1],[sx-12,sy+4,top+1],[sx+6,sy-5,top+1]],'#696ccc',1.9);
    const tip=P([sx+6,sy-5,top+3]);
    const end=P([sx+28,sy-46,top+64]);
    path([tip,end],null,'#515f9f',8);path([[tip[0]+1.2,tip[1]-2],end],null,'#bda6fc',5);
    ball([sx+28,sy-46,top+64],4,'#8491ec');
    const [x,y]=P([59,36,48+wave2*4]);
    ring(x,y,20,21,7,gradient('#f4fdff','#85aaff','#7767d7'));
    path([[x-7,y],[x-2,y+4],[x+7,y-5]],null,'#6e76dc',2.7);
  } else if(scene===4) {
    // An industrial motor with fins and a translucent telemetry panel.
    slab(-61,-29,4,98,54,11,'ink');
    slab(-55,-27,15,86,47,38,'blue');
    for(let j=0;j<7;j++) slab(-54+j*12,-28,27,6,51,34,'ice');
    slab(-73,-31,10,13,58,55,'lilac');
    slab(30,-28,13,13,50,45,'violet');
    slab(43,-14,27,26,25,13,'ink');
    const H=90+wave*2;
    surface([[-71,-62,48],[43,-62,48],[43,-62,H],[-71,-62,H]],gradient('#e8f9ffb8','#9fc2ffb0','#9688f5bd'));
    const pts=[];for(let j=0;j<=38;j++) {
      const f=j/38, v=Math.sin(f*12+seconds*3)*4 + Math.exp(-Math.pow((f-.6)*9,2))*18;
      pts.push([-65+102*f,-61,63+v]);
    }
    line(pts,'#4269d3',2.5);ball([53,29,56+wave*4],7,'#aa80f1');
  } else {
    // Three translucent artboards fan into a small editorial studio.
    for(let i=0;i<3;i++){
      const x=-92+i*44,y=-38+i*21,z=16-i*6+Math.sin(seconds*2+i*.8)*3;
      const top=slab(x,y,z,66,5,98,['blue','lilac','rose'][i]);
      surface([[x+4,y+5.3,z+4],[x+61,y+5.3,z+4],[x+61,y+5.3,top-6],[x+4,y+5.3,top-6]],gradient(...[['#ebf8ff','#9fceff','#8598ea'],['#e9ddff','#b9b0f8','#9288ed'],['#fff0ff','#f3bddd','#bd98e9']][i]));
      surface([[x+5,y+5.5,z+24],[x+28,y+5.5,z+65],[x+61,y+5.5,z+22]],gradient('#f9ecff','#aab1f4','#8486dc'),null);
      surface([[x+20,y+5.7,z+22],[x+48,y+5.7,z+52],[x+61,y+5.7,z+37],[x+61,y+5.7,z+22]],gradient('#eaffff','#adccff','#8191ed'),null);
      line([[x+9,y+5.8,z+14],[x+40,y+5.8,z+14]],'#ffffffe0',2.8);
      line([[x+9,y+5.8,z+9],[x+28,y+5.8,z+9]],'#ffffffe0',1.4);
    }
    ball([84,6,103+wave2*5],10,'#a29cf5');
  }
  c.restore();
}

function paintJourney(canvas, stage, seconds) {
  const w=canvas.clientWidth, h=canvas.clientHeight;
  if(!w || !h) return;
  const ratio=Math.min(devicePixelRatio||1,1.7);
  const width=Math.round(w*ratio), height=Math.round(h*ratio);
  if(canvas.width!==width||canvas.height!==height) {canvas.width=width;canvas.height=height;}
  const ctx=canvas.getContext('2d');
  if(!ctx) return;
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
  const scale=Math.min((w-18)/450,h/111);
  ctx.translate(w/2,h/2+1);ctx.scale(scale,scale);
  const wave=Math.sin(seconds*2.1), traveling=seconds*.5%1;
  const pale='#deebff',blue='#7da9ff',violet='#c3a1ff';
  function line(points,color,pen=1) {
    ctx.beginPath();ctx.moveTo(...points[0]);points.slice(1).forEach(p=>ctx.lineTo(...p));
    ctx.lineWidth=pen;ctx.strokeStyle=color;ctx.lineCap='round';ctx.stroke();
  }
  function poly(points,colors) {
    const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
    const g=ctx.createLinearGradient(Math.min(...xs),Math.min(...ys),Math.max(...xs)+1,Math.max(...ys)+1);
    colors.forEach((cl,i)=>g.addColorStop(i/(colors.length-1),cl));
    ctx.beginPath();ctx.moveTo(...points[0]);points.slice(1).forEach(p=>ctx.lineTo(...p));ctx.closePath();ctx.fillStyle=g;ctx.fill();
    ctx.strokeStyle='#f5f6ff9e';ctx.lineWidth=.7;ctx.stroke();
  }
  function tile(x,y,r,z,col) {
    const t=y-z;
    poly([[x-r,y],[x,y+r*.33],[x,t+r*.33],[x-r,t]], [col,'#4964ab']);
    poly([[x+r,y],[x,y+r*.33],[x,t+r*.33],[x+r,t]],[blue,'#595db9']);
    poly([[x-r,t],[x,t-r*.33],[x+r,t],[x,t+r*.33]],[pale,col,blue]);
  }
  function glow(x,y,r=3) {
    ctx.save();ctx.shadowColor='#afcaff';ctx.shadowBlur=9;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle='#e1f6ff';ctx.fill();ctx.restore();
  }
  function stream(x,y,X,Y,offset=0) {
    const mid=(x+X)/2;
    ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(mid,y,mid,Y,X,Y);
    ctx.strokeStyle='#abc5ff76';ctx.lineWidth=1.4;ctx.stroke();
    const t=(traveling+offset)%1,u=1-t;
    glow(u*u*u*x+3*u*t*mid+t*t*t*X,u*u*(u+3*t)*y+t*t*(3*u+t)*Y,3.2);
  }
  function label(x,y,s) {ctx.textAlign='center';ctx.font=Math.max(11,9/scale)+'px "PingFang SC","Microsoft YaHei",sans-serif';ctx.fillStyle='#e0eaff';ctx.fillText(s,x,y);}
  if(stage===0) {
    ['采购单','入库单','供应商账单'].forEach((name,i)=>{
      const x=-159,y=-31+i*29;
      tile(x,y,16,5+wave,blue);label(x-35,y+2,name);
      stream(x+17,y-3,42,0,i*.28);
    });
    tile(78,13,37,12+wave,violet);tile(78,-2,37,7,blue);label(158,4,'需求说明书');
  } else if(stage===1) {
    tile(-145,7,37,10,blue);label(-146,39,'需求说明书');
    for(let i=0;i<6;i++) {
      const x=i<3?28:122,y=-30+i%3*28;
      stream(-108,0,x-14,y,i*.13);tile(x,y+3,14,6+Math.sin(seconds*2.4+i)*2,i%2?blue:violet);
      label(x+38,y+3,'任务 0'+(i+1));
    }
  } else if(stage===2) {
    const coords=[[-135,10],[0,-15],[135,10]],titles=['OPC 顾问','FDE 工程师','数字员工'];
    stream(-108,6,-25,-16);stream(26,-16,109,6,.4);
    coords.forEach(([x,y],i)=>{tile(x,y+7,31,9+i*2,[blue,violet,pale][i]);tile(x,y-5,22,4+Math.sin(seconds*2+i)*2,blue);label(x,37,titles[i]);});
  } else if(stage===3) {
    ['采购 ¥8,000','入库 ¥7,920','账单 ¥8,000'].forEach((name,i)=>{
      const x=(i-1)*126, H=i===1?40:40*8000/7920;
      tile(x,15,32,H,[blue,violet,blue][i]);label(x,40,name);
    });
    const x=-170+traveling*340;line([[x,-38],[x,18]],'#bbdbff8c',1.3);glow(x,-38,2.5);
  } else {
    const labels=['在线签约','分期存管','验收放款','凭据归档'];
    labels.forEach((name,i)=>{
      const x=-155+i*104;
      if(i<3)stream(x+18,0,x+86,0,i*.22);
      tile(x,4,20,7+Math.max(0,Math.sin(seconds*1.9-i))*6,i%2?blue:violet);
      label(x,35,name);
    });
  }
}

const mobile = matchMedia('(max-width: 700px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function startShow(group) {
  const list = group.querySelector('[role="tablist"]');
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab=>document.getElementById(tab.getAttribute('aria-controls')));
  const play = group.querySelector('[data-dw-play]');
  if (!play) return;
  const position = group.querySelector('[data-dw-position]');
  const meter = group.querySelector('.dw-meter i');
  const models = panels.map(panel=>panel.querySelector('canvas'));
  const stages = list.classList.contains('dw-stage-tabs');
  const frameDuration = stages ? 4800 : 4200;
  let active=0, elapsed=0, running=!reduced.matches, visible=false;
  let frame=0, last=0, lastPaint=0;

  function select(index, moveFocus=false) {
    const changed = active !== index;
    active = index;elapsed=0;
    tabs.forEach((tab,i)=>{
      const selected=i===index;
      tab.tabIndex=selected?0:-1;
      tab.setAttribute('aria-selected',String(selected));
      panels[i].hidden=!selected;
      panels[i].classList.toggle('dw-tab-changed',selected&&changed&&!reduced.matches);
    });
    position.textContent=String(index+1).padStart(2,'0')+' / '+String(tabs.length).padStart(2,'0');
    if(moveFocus)tabs[index].focus();
    paint();
  }
  function paint() {
    meter.style.transform='scaleX('+elapsed/frameDuration+')';
    const canvas=models[active];
    if(!canvas)return;
    if(stages)paintJourney(canvas,active,elapsed/1000);
    else paintSculpture(canvas,active,elapsed/1000);
  }
  function tick(now) {
    frame=0;
    if(!running||!visible||document.hidden)return;
    if(last)elapsed+=Math.min(250,now-last);
    last=now;
    if(elapsed>=frameDuration)select((active+1)%tabs.length);
    if(now-lastPaint>=33){paint();lastPaint=now;}
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);frame=0;last=0;
    play.textContent=running?'暂停展示':'播放展示';
    play.setAttribute('aria-label',(running?'暂停':'播放')+(stages?'交付流程':'业务场景')+'自动展示');
    play.dataset.playing=String(running);
    if(visible&&!document.hidden) {
      paint();
      if(running)frame=requestAnimationFrame(tick);
    }
  }
  const userSelect=(index,focus)=>{running=false;select(index,focus);sync();};

  if(stages){
    const setOrientation=()=>list.setAttribute('aria-orientation',mobile.matches?'horizontal':'vertical');
    setOrientation();mobile.addEventListener('change',setOrientation);
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>userSelect(i,false));
    tab.addEventListener('keydown',event=>{
      const vertical=list.getAttribute('aria-orientation')==='vertical';
      const positions={Home:0,End:tabs.length-1,[vertical?'ArrowDown':'ArrowRight']:(i+1)%tabs.length,[vertical?'ArrowUp':'ArrowLeft']:(i+tabs.length-1)%tabs.length};
      if(!(event.key in positions))return;
      event.preventDefault();userSelect(positions[event.key],true);
    });
  });
  group.addEventListener('focusin',e=>{
    if(running&&e.target.closest('[role="tabpanel"]')){running=false;sync();}
  });
  play.addEventListener('click',()=>{running=!running;sync();});
  const observation=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting&&entry.intersectionRatio>=.14;sync();},{threshold:[0,.14]});
  observation.observe(group);
  new ResizeObserver(()=>{if(visible)paint();}).observe(group);
  reduced.addEventListener('change',e=>{if(e.matches){running=false;sync();}});
  document.addEventListener('visibilitychange',sync);
  sync();
}
document.querySelectorAll('[data-dw-tabs]').forEach(startShow);
document.querySelectorAll('[data-d-scene-prompt]').forEach(link=>{
  link.addEventListener('click',()=>document.dispatchEvent(new CustomEvent('polawan:scene-demand',{
    detail:{prompt:link.dataset.dScenePrompt}
  })));
});

})();
