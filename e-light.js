// The two illuminated paths share a clock, so both signals arrive at the agreement together.
(() => {
  const cycle = 2 * Math.PI;
  const palette = ['#2445b9','#3f8be9','#91f9ff','#eafcff','#57bdff','#31478e'];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function glaze(c, x1,y1,x2,y2, colors = palette) {
    const g = c.createLinearGradient(x1,y1,x2,y2);
    colors.forEach((color,i) => g.addColorStop(i/(colors.length-1),color));
    return g;
  }
  function halo(c,x,y,r,color) {
    const g = c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,'rgba(42,151,255,0)');
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  }
  function ellipse(c,x,y,rx,ry) { c.beginPath();c.ellipse(x,y,rx,ry,0,0,cycle); }
  function platform(c) {
    c.save();c.scale(1,.29);halo(c,0,136,69,'rgba(52,225,255,.75)');c.restore();
    for (let i=0;i<3;i++) {
      ellipse(c,0,43-i*2,48-i*5,10-i*1.3);
      c.strokeStyle=i===1?'#6dd9ec':'#367da6';c.lineWidth=i===1?1.2:.6;c.stroke();
    }
  }
  function paper(c,t) {
    c.save();c.transform(.93,-.12,.21,.97,0,-5+Math.sin(t)*2);
    for(let k=2;k>=0;k--){
      const x=-25+k*6, y=-32-k*3;
      c.beginPath();c.roundRect(x,y,45,59,4);
      c.fillStyle=k?'#17416a':glaze(c,-25,-34,20,29,['#b7faff','#499ebf','#325599','#7abbf4']);c.fill();
      c.strokeStyle='#a9e7f9';c.lineWidth=1;c.stroke();
      if(!k){
        c.fillStyle='#183d72';c.fillRect(x+7,y+10,14,3);
        for(let j=0;j<4;j++){c.fillStyle=j===3?'#d4ffff':'#d1f9ffb5';c.fillRect(x+7,y+21+j*6, j===3?17:29,1.6);}
      }
    }
    c.restore();
  }
  function person(c,t) {
    c.save();c.translate(0,Math.sin(t+.7)*2-8);
    c.beginPath();c.moveTo(-25,27);c.bezierCurveTo(-27,0,-10,0,0,2);c.bezierCurveTo(15,-1,27,9,27,24);c.bezierCurveTo(13,35,-12,35,-25,27);
    c.fillStyle=glaze(c,-25,0,23,30);c.fill();c.strokeStyle='#a9faff';c.lineWidth=.7;c.stroke();
    const g=c.createRadialGradient(-6,-21,1,2,-15,17);g.addColorStop(0,'#f0fdff');g.addColorStop(.35,'#a2ecff');g.addColorStop(.8,'#5597dc');g.addColorStop(1,'#25468f');ellipse(c,0,-15,14,16);c.fillStyle=g;c.fill();
    c.rotate(-.33);ellipse(c,0,2,42,12);c.strokeStyle='#88edffb8';c.lineWidth=1.1;c.stroke();c.restore();
  }
  // Project two tubular, interlocked rings, painting the distant surfaces first.
  function links(c,t) {
    const faces=[];
    for(let ring=0;ring<2;ring++){
      const side=ring?1:-1, ang=side*.76+Math.sin(t*.65)*.13;
      const project=(a,b)=>{
        const radius=23+5.5*Math.cos(b), x=radius*Math.cos(a);
        const y=1.26*radius*Math.sin(a),z=5.5*Math.sin(b);
        return [side*12+x*Math.cos(ang)+y*Math.sin(ang),-6-x*Math.sin(ang)*.82+y*Math.cos(ang)*.82-z*.3,z+y*.19+side*x*.45];
      };
      for(let i=0;i<54;i++){for(let j=0;j<12;j++){
        const a=cycle*i/54,b=cycle*j/12;
        const verts=[project(a,b),project(a+cycle/54,b),project(a+cycle/54,b+cycle/12),project(a,b+cycle/12)];
        const lum=35+23*Math.sin(b-.5)+10*Math.sin(a+.5*t)+21*Math.pow(Math.max(0,Math.cos(b-1.8)*Math.cos(a+.4)),5);
        faces.push({verts,depth:verts.reduce((s,p)=>s+p[2],0)/4,color:'hsl('+(ring?194:219)+' 83% '+Math.max(20,Math.min(96,lum))+'%)'});
      }}
    }
    faces.sort((a,b)=>a.depth-b.depth);
    c.lineWidth=.5;
    for(const f of faces){c.beginPath();f.verts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=c.strokeStyle=f.color;c.fill();c.stroke();}
  }
  function sparkle(c,r) {
    c.beginPath();c.moveTo(0,-r);c.bezierCurveTo(.18*r,-.34*r,.3*r,-.18*r,r,0);
    c.bezierCurveTo(.35*r,.17*r,.18*r,.32*r,0,r);c.bezierCurveTo(-.18*r,.34*r,-.31*r,.18*r,-r,0);
    c.bezierCurveTo(-.34*r,-.17*r,-.17*r,-.34*r,0,-r);c.closePath();
  }
  function drawBrand(c,w,h,t){
    const r=Math.min(h*.42,w*.38);
    c.save();c.translate(w*.53,h*.48);c.rotate(-.19+Math.sin(t*.45)*.045);c.scale(.96,.98);
    for(let z=10;z>=0;z--){c.save();c.translate(z*.85,z*.6);sparkle(c,r);
      c.fillStyle=z?glaze(c,-r,-r,r,r,['#a8d2fd','#234b9f','#93d1f6','#162e71']):glaze(c,-r*.6,-r,r*.7,r,['#3869b5','#d8f4ff','#86b1e7','#f5f5f3','#71a4d7','#4f85cc']);c.fill();c.restore();}
    const facet=c.createLinearGradient(-r*.4,-r,r*.2,r);facet.addColorStop(0,'#ffffffa6');facet.addColorStop(1,'#ffffff00');c.fillStyle=facet;c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(-r*.2,-r*.15,-r,0);c.lineTo(0,0);c.closePath();c.fill();
    c.translate(-r*.96,r*.63);c.scale(.23,.23);sparkle(c,r);c.fillStyle='#a8d8fd';c.fill();c.restore();
  }
  function scene(canvas,draw,measure=()=>null) {
    const c=canvas.getContext('2d');if(!c)return;
    let visible=false,frame=0,last=0,geometry=null,w=0,h=0,ratio=1;
    function render(now) {
      frame=0;
      if(now-last>40 || !last){
        c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h);draw(c,w,h,motion.matches?2.4:now/1000,geometry);last=now;
      }
      if(visible&&!document.hidden&&!motion.matches) frame=requestAnimationFrame(render);
    }
    function refresh(){
      cancelAnimationFrame(frame);frame=0;last=0;
      const rect=canvas.getBoundingClientRect();w=rect.width;h=rect.height;if(!w||!h)return;
      ratio=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);geometry=measure(rect);render(performance.now());
    }
    new ResizeObserver(refresh).observe(canvas);
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh();}).observe(canvas);
    document.addEventListener('visibilitychange',refresh);motion.addEventListener('change',refresh);
  }
  const board=document.querySelector('.e-network');
  const nodes=[...document.querySelectorAll('.e-node-visual')];
  function linkPath(c,a,b,t,side) {
    const point=u=>{
      const v=1-u;
      if (b.y-a.y > 60) {
        // First bend into the central gutter, clear of both role captions.
        const bendX=b.x+(side?7:-7);
        return [v*v*v*a.x+3*v*v*u*bendX+3*v*u*u*bendX+u*u*u*b.x,
          v*v*v*a.y+3*v*v*u*a.y+3*v*u*u*(b.y-70)+u*u*u*b.y];
      }
      return [a.x*v+b.x*u, a.y*v+b.y*u - Math.sin(Math.PI*u)*(.07*Math.abs(b.x-a.x)+8)+10];
    };
    const draw=(start,end,n)=>{c.beginPath();for(let i=0;i<=n;i++){const p=point(start+(end-start)*i/n);if(i)c.lineTo(...p);else c.moveTo(...p);}c.stroke();};
    c.lineWidth=1;c.strokeStyle='rgba(122,206,250,.4)';draw(0,1,48);
    const u=t%4/4;
    for(let i=0;i<17;i++){
      const v=u-.008*i;if(v<0)continue;c.strokeStyle='rgba('+ (side?'116,190,255,':'97,248,241,')+(.97*(1-i/17))+')';c.lineWidth=2.2;draw(Math.max(0,v-.009),v,2);
    }
    const [x,y]=point(u);halo(c,x,y,8,'rgba(173,246,255,.8)');
  }
  scene(board,(c,w,h,t,g)=>{
    if(!g)return;linkPath(c,g[0],g[1],t,0);linkPath(c,g[2],g[1],t,1);
    for(let i=0;i<3;i++){
      const p=g[i];c.save();c.translate(p.x,p.y);c.scale(p.scale,p.scale);
      halo(c,0,0,90,i===1?'rgba(91,125,255,.6)':'rgba(27,193,225,.27)');platform(c);
      if(i===0)paper(c,t);
      if(i===1){
        const pulse=t%4;
        if(pulse<1.1){ellipse(c,0,33,30+pulse*35,7+pulse*9);c.strokeStyle='rgba(148,244,255,'+(.72*(1-pulse/1.1))+')';c.lineWidth=1.3;c.stroke();}
        links(c,t);
      }
      if(i===2)person(c,t);c.restore();
    }
  },rect=>nodes.map(el=>{const p=el.getBoundingClientRect();return {x:p.x-rect.x+p.width/2,y:p.y-rect.y+p.height*.51,scale:Math.min(p.width/118,p.height/116,1.9)};}));
  scene(document.querySelector('.e-brand-art canvas'),drawBrand);
})();
