window.PWKitBanner = function(){
  const TAU = 2*Math.PI, {sin,cos,exp,abs,min,max}=Math;
  const clamp=x=>max(0,min(1,x));
  function ease(x){x=clamp(x);return x*x*(3-2*x)}
  function seed(i,j){
    let x=Math.imul(i+17,73856093)^Math.imul(j+19,19349663);
    x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);
    return ((x^(x>>>15))>>>0)/4294967296;
  }
  const alphabet='..,:/-~+*^=<>01{}#%PX';
  const inks=['#1750fc','#0776f9','#009ad4','#5047ef','#7f44f3','#ac3beb','#e16abc','#f9ffff'];
  // Rasterize glyphs once. The animation only copies atlas tiles.
  function atlas(size,dpr){
    const cell=Math.ceil(size*1.6*dpr),sheet=document.createElement('canvas');
    sheet.width=cell*alphabet.length;sheet.height=cell*inks.length;
    const pen=sheet.getContext('2d');
    pen.font='500 '+size*dpr+'px Menlo,Consolas,monospace';pen.textAlign='center';pen.textBaseline='middle';
    inks.forEach((c,k)=>{pen.fillStyle=c;
      for(let j=0;j<alphabet.length;j++)pen.fillText(alphabet[j],(j+.5)*cell,(k+.52)*cell)
    });
    return {sheet,cell}
  }
  function banner(host) {
    if(host.dataset.skyMounted)return;
    host.dataset.skyMounted='1';
    const canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false});
    if(!ctx)return;
    let star=host.classList.contains('polaris');
    const reduced=matchMedia('(prefers-reduced-motion:reduce)');
    let W,H,dpr,side,cx,cy,radius,grid,ink,time=0,raf=0,last=0,visible=false;
    let px=-500,py=-500,dragX=0,dragY=0,hover=0,inside=false,trail=[];
    const background=document.createElement('canvas'),paint=background.getContext('2d',{alpha:false});
    function glow(c,x,y,w,h,color,strength=1,angle=0){
      c.save();c.translate(x,y);c.rotate(angle);c.scale(w,h);
      const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,color);g.addColorStop(1,color+'00');
      c.globalAlpha=strength;c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
    }
    function resize(){
      W=host.clientWidth;H=host.clientHeight;if(!W||!H)return;
      dpr=min(2,devicePixelRatio||1);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);background.width=Math.round(W*.225);background.height=Math.round(H*.225);
      paint.setTransform(background.width/W,0,0,background.height/H,0,0);
      side=min(W/2,H*2.35);grid=min(11,max(8,H*.042));
      ink=atlas(grid*1.12,dpr);trail=[];draw()
    }
    // The folds, ASCII density and passing light follow the same curved surface.
    function curve(x,k,t,layer){
      const u=star?(x-cx)/side:(k<0?x:W-x)/side;
      const phase=t+(k<0?0:2.4);
      if(star) return cy+H*(.16*sin(u*4.3-.62+.5*cos(t))-.42*u+.12*cos(u*6+phase)+.14*sin(phase+layer*2.3)+layer*.09);
      return H*(.59+.31*sin(u*4.4-1.32+.55*cos(phase))+.14*sin(phase+u*5+layer*2)+.08*cos(u*9+2*phase)+layer*(.18-.21*cos(u*4+phase)));
    }
    function ground(t){
      const p=paint;p.fillStyle=star?'#f6faff':'#f9fbff';p.fillRect(0,0,W,H);
      if(star){
        glow(p,cx-.27*side,H*.8,side*1.06,H*1.08,'#7adaff',.97);
        glow(p,cx+.29*side,H*.36,side*.89,H*1.18,'#b7a4ff',.8);
        glow(p,cx+.25*side,H*.1,side*.55,H*.66,'#ffcbf8',.74);
        glow(p,cx,H*.56,radius*2,radius*1.65,'#477fff',.8);
        glow(p,cx+radius*.35,H*.67,radius*1.24,radius,'#934eff',.65);
      }else{
        glow(p,W*.47+.05*W*sin(t),H*.83,W*.56,H*.92,'#9dceff',.72);
        glow(p,.24*W,H*.8,.37*W,H,'#abf4ff',.65);
        glow(p,.76*W,H*.5,.35*W,H*.94,'#c6b9ff',.67);
      }
      for(const k of (star?[1]:[-1,1])){
        const x0=star?max(0,cx-side*1.17):(k<0?0:W*.5),x1=star||k===1?W:W*.5;
        for(let layer=-1;layer<=1;layer++){
          const col=layer===0?(k===1?'#5736fe':'#1476ff'):layer===-1?(k===1?'#ed74ec':'#775afe'):(k===1?'#3887ff':'#00d9fc');
          for(let x=x0;x<x1+6;x+=8){
            const q=star?abs(x-cx)/side:(k===1?W-x:x)/side;
            let a=star?ease((x/W-.29)*3.6):ease((1-q)*1.8);
            const y=curve(x,k,t,layer);
            const h=H*(.33+.16*cos(q*5+t+layer));
            if(a>.01)glow(p,x,y,side*.26,h,col,a*(layer===0?.105:.079)*min(2.8,450/side));
          }
        }
      }
      if(star){
        glow(p,W*.12,H*.23,W*.48,H*1.24,'#ffffff',.87);
        glow(p,cx-radius*.5,cy+radius*.09,radius*1.28,radius*.87,'#34efff',.86,-.44);
        glow(p,cx+.46*radius,cy-.16*radius,radius*1.36,radius*.9,'#ffb5ea',.68,-.54);
        glow(p,cx,cy,radius*1.15,radius*1.2,'#334aff',.9);
      }else{
        glow(p,W/2,H*.3,W*.39,H*.92,'#ffffff',.94);
        glow(p,W*.44,H*.99,W*.35,H*.64,'#9cd5ff',.62)
      }
      if(!star&&W<=750)glow(p,.5*W,.39*H,.57*W,.53*H,'#ffffff',.93);
      if(hover>.01)glow(p,px,py,155,110,'#ffffff',.52*hover);
      ctx.imageSmoothingEnabled=true;
      ctx.save();ctx.filter='blur(5px)';ctx.drawImage(background,-8,-7,W+16,H+14);ctx.restore()
    }
    function ribbon(t){
      ctx.save();
      for(const k of (star?[1]:[-1,1])){
        const x0=star?cx-side*1.12:(k<0?0:W*.5),x1=star||k===1?W:W*.5;
        const pen=ctx.createLinearGradient(x0,0,x1,0);
        if(star){pen.addColorStop(0,'#fff0');pen.addColorStop(.42,'#fbffff');pen.addColorStop(1,'#fff9')}
        else{pen.addColorStop(0,k<0?'#fff9':'#fff0');pen.addColorStop(.5,'#ffffffbd');pen.addColorStop(1,k<0?'#fff0':'#fff9')}
        ctx.strokeStyle=pen;
        for(let i=0;i<24;i++){
          ctx.beginPath();ctx.lineWidth=i===0?1.45:.65;
          ctx.globalAlpha=i===0?.65:(.06+.24*(1-i/24));
          for(let x=x0;x<=x1+5;x+=5){
            const q=(x-x0)/(x1-x0);
            let y=curve(x,k,t,0)+i*(.4+2.85*sin(q*4+t+k+i*.02))+.09*H*sin(4*q+t+k);
            ctx.lineTo(x,y);
          }
          ctx.stroke();
        }
      }
      ctx.restore()
    }
    function letters(t){
      const {sheet,cell}=ink,sz=cell/dpr;
      for(let i=-1;i<W/grid+1;i++){
        const x=(i+.5)*grid,k=star||x>W*.5?1:-1,u=star?(x-cx)/side:(k<0?x:W-x)/side;
        let zone=star?ease((x/W-(W<540?.445:.335))*4.3):ease((.91-u)*2.3);
        if(zone<.008)continue;
        const middle=curve(x,k,t,0),ridge=curve(x,k,t,1),cap=curve(x,k,t,-1);
        for(let j=-1;j<=H/grid+1;j++){
          const y=(j+.5)*grid,h=(y-middle)/H;
          const clear=star?1:1-ease((min(W*.499,215)-abs(x-W*.5))/55)*ease((.69-y/H)*6);
          const jitter=seed(i,j), v=seed(i+91,j+17);
          const dx=x-cx,dy=y-cy;
          const strength=sin(13*u-t*2+k+.006*y);
          const z=exp(-h*h*32),z1=exp(-(((y-ridge)/H)**2)*48),z2=exp(-(((y-cap)/H)**2)*52);
          const nova=star?exp(-(dx*dx+dy*dy)/(radius*radius*.9)):0;
          const wave=.35+z*(.5+.23*strength)+z1*.24+z2*.22+nova*.28;
          let force=0,tx=0,ty=0;
          for(let n=0;n<trail.length;n++){
            const tip=trail[n],a=x-tip.x,b=y-tip.y,d=a*a+b*b;
            if(d>16000)continue;
            const f=exp(-d/3100)*tip.power;
            force=max(force,f);tx+=a*f*.18;ty+=b*f*.18
          }
          const intensity=clamp((wave-.24-jitter*.69+force*.91)*2.5);
          if(intensity<.03)continue;
          let shade;
          const hue=sin(t+u*5+1.3*h)+.2*cos(t*2-j*.23);
          if((z>.62&&jitter<.58)||(nova>.32&&jitter<.76)||force>.32)shade=7;
          else if(k<0)shade=hue>.64?3:hue>-.2?0:2;
          else shade=hue>.8?5:hue>.08?4:hue>-.69?3:1;
          const a=clamp(.5+.34*sin(t*2-u*8+j*.43)+.22*cos(t*3+jitter*5));
          const glyph=Math.round((alphabet.length-1)*clamp((wave-.36)*.64+.21*a+.35*v-.13+force*.48));
          const xx=x+1.5*sin(y*.025+t*2)+tx,yy=y+2*cos(t+u*7)+ty;
          ctx.globalAlpha=clamp(clear*zone*intensity*(.35+.49*v+force*.6));
          ctx.drawImage(sheet,cell*glyph,cell*shade,cell,cell,xx-sz/2,yy-sz/2,sz,sz)
        }
      }
      ctx.globalAlpha=1
    }
    function spark(x,y,r,ang=0,opacity=1){
      ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.scale(r,r);
      ctx.globalAlpha=opacity;ctx.fillStyle='white';ctx.beginPath();ctx.moveTo(0,-1);
      for(let n=0;n<4;n++){ctx.bezierCurveTo(.12,-.19,.19,-.12,1,0);ctx.rotate(Math.PI/2)}
      ctx.closePath();ctx.fill();ctx.restore()
    }
    function pole(t){
      glow(ctx,cx,cy,radius*1.57,radius*1.4,'#ffffff',.48);
      const a=.12*sin(t);
      glow(ctx,cx,cy,radius*2.23,5,'#ffffff',.83,a);
      glow(ctx,cx,cy,6,radius*1.66,'#ffffff',.77,a);
      for(let i=5;i>0;i--)spark(cx,cy,radius*(.84+i*.095),a+.007*i,.076);
      spark(cx,cy,radius*.87,a,.99);
      spark(cx+radius*.96,cy-radius*.6,9+4*cos(3*t),-.1,.94);
      spark(cx-radius*1.21,cy+radius*.56,7+3*sin(2*t),.09,.95)
    }
    function draw(){
      if(!W||!H)return;
      const t=TAU*time/8;
      cx=W*(W<510?.763:.727)+side*.036*sin(t)+dragX*13;
      cy=H*(.485+.054*cos(t))+dragY*10;
      radius=min(H*.43,W*.183)*(1+.09*sin(2*t-.87));
      ground(t);ribbon(t);letters(t);if(star)pole(t)
    }
    function run(now){
      raf=0;
      if(last&&now-last<30){raf=requestAnimationFrame(run);return}
      const dt=last?min(.085,(now-last)/1000):0;
      last=now;time=(time+dt)%8;
      hover+=((inside?1:0)-hover)*.14;
      dragX+=((inside?px/W-.5:0)-dragX)*.1;
      dragY+=((inside?py/H-.5:0)-dragY)*.1;
      for(const p of trail)p.power-=dt*1.48;
      trail=trail.filter(q=>q.power>.01);draw();
      raf=requestAnimationFrame(run)
    }
    function play(){
      cancelAnimationFrame(raf);last=0;
      if(!visible||document.hidden||canvas.hidden)return;
      if(reduced.matches){time=0;trail=[];hover=dragX=dragY=0;draw();return}
      raf=requestAnimationFrame(run)
    }
    host.addEventListener('pointermove',e=>{
      if(reduced.matches||e.pointerType==='touch')return;
      const b=host.getBoundingClientRect();
      px=e.clientX-b.left;py=e.clientY-b.top;inside=true;
      const prev=trail[trail.length-1];
      if(!prev||Math.hypot(px-prev.x,py-prev.y)>14){trail.push({x:px,y:py,power:1});if(trail.length>10)trail.shift()}
    },{passive:true});
    host.addEventListener('pointerleave',()=>inside=false);
    host.addEventListener('pw:banner',()=>{
      star=host.classList.contains('polaris');
      resize();play()
    });
    new ResizeObserver(resize).observe(host);
    new IntersectionObserver(([e])=>{visible=e.isIntersecting;play()}).observe(host);
    document.addEventListener('visibilitychange',play);
    reduced.addEventListener('change',play);
    resize();
  }

  banner(document.querySelector('#community-home'));
};
