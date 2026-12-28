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

// Keep the homepage's DOM and individual media sources. Rebuild the moving
// tracks at runtime so the exported snippet includes just one set of scenes.
window.PWKitStudio = (sample,id) => {
  const studio=id==='banner-studio', feature=/^media-feature-[0-3]$/.test(id);
  if(!studio && !feature && id!=='media-cover')return sample;
  const tpl=document.createElement('template');
  tpl.innerHTML=sample.html;
  const dom=tpl.content;
  dom.querySelectorAll('[data-part]').forEach(el=>el.removeAttribute('data-part'));
  dom.querySelectorAll('.cw-preview,.cw-campaign-stills,.rgroup~.rgroup,video').forEach(el=>el.remove());
  dom.querySelectorAll('[data-studio-item],.rtile').forEach(el=>{
    const btn=document.createElement('button');
    btn.type='button';
    if(el.classList.contains('rtile')){
      btn.className='rtile';
      btn.dataset.cut=el.dataset.cut;
      el.querySelector('img').dataset.movie='./assets/cut-'+el.dataset.cut+'.mp4';
    }else{
      btn.dataset.studioItem=el.dataset.studioItem;
      btn.setAttribute('aria-pressed','false');
    }
    btn.append(...el.childNodes);
    el.replaceWith(btn);
  });
  const poster=dom.querySelector('.cw-workbench');
  if(poster){
    const tools=[
      ['数据中心','M2 14 8 8l4 4 10-10M4 21v-4m4 4v-7m4 7v-4m4 4v-8m4 8V9'],
      ['营销PPT','M2 3h20M3 3v13h18V3M7 21l5-5 5 5'],
      ['独立站 · 建站','M3 3h18v18H3zM3 9h18M9 9v12'],
      ['海报视觉','M3 3h18v18H3zM6 20l10-10 5 5M11 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0'],
      ['营销视频','M3 10h18v11H3zM3 10 2 6l17-5 1 4zM7 5l3 3m3-5 3 3'],
      ['视频剪辑','M10 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0m0 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 8l12 12M9 16 21 4'],
      ['GEO获客','M21 10a9 9 0 1 1-7-7M17 12a5 5 0 1 1-5-5M12 12 22 2']
    ];
    const choices=[['画面比例',['1:1','3:4','16:9'],2],['清晰度',['1K','2K','4K'],1],['风格',['写实','插画','3D'],0]];
    const panel=document.createElement('div');
    panel.className='cw-workbench';
    panel.innerHTML=`
      <header class="cw-toolbar"><span aria-hidden="true"></span><b>Call<em>Wan</em></b>AI营销大师</header>
      <div class="cw-desk">
        <div class="cw-tools" role="group" aria-label="营销工具">
          ${tools.map(([name,path],n)=>`<button type="button" aria-pressed="${n===3}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>${name}</button>`).join('\n          ')}
        </div>
        <div class="cw-editor">
          <label for="cw-prompt">海报描述</label>
          <div class="cw-field">
            <textarea id="cw-prompt" maxlength="500" placeholder="输入海报描述">为滑雪装备设计一张蓝白色海报，突出雪镜中的雪山倒影。左侧标题用「逐雪而行」。</textarea>
            <output for="cw-prompt"></output>
          </div>
          ${choices.map(([heading,options,current])=>`<div class="cw-choices">${heading}
            <div role="group" aria-label="${heading}">${options.map((label,n)=>`<button type="button" aria-pressed="${current===n}">${label}</button>`).join('')}</div></div>`).join('\n          ')}
          <button type="button" class="cw-generate"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m11 2 2 8 8 2-8 2-2 8-2-8-8-2 8-2zM19 1v6m-3-3h6"/></svg><span>生成图片</span></button>
        </div>
        <button type="button" class="cw-open" aria-expanded="false" aria-label="查看场景短片" aria-controls="scene-strip">
          <span class="cw-cat"></span><span class="cw-travel"></span>
          <span class="cw-snow"><span class="cw-copy"><small>SNOW SERIES</small><strong>逐雪而行</strong><span>冬季滑雪装备上新</span></span></span>
          <span class="cw-see">查看场景短片 →</span>
        </button>
      </div>
      <span class="cw-live" role="status"></span>`;
    poster.replaceWith(panel);
  }
  dom.querySelectorAll('.rgroup').forEach(group=>group.removeAttribute('aria-hidden'));
  const common=`
.cw-studio,.cw-cover,[data-studio-item] {font-family:"PingFang SC","Helvetica Neue",Arial,"Microsoft YaHei",sans-serif;color:#191c21}
.cw-studio *,.cw-cover *,[data-studio-item] * {box-sizing:border-box}
.cw-crop {position:relative;display:block;overflow:hidden}
.cw-crop img {display:block;position:absolute;max-width:none}
.cw-cover button,[data-studio-item] {padding:0;margin:0;border:0;background:transparent;color:inherit;cursor:pointer}
.cw-cover button:focus-visible,[data-studio-item]:focus-visible {outline:2px solid #2450ff;outline-offset:-3px}
.cw-preview,.cw-still {position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
.cw-preview {opacity:0;transition:opacity .24s}
.cw-preview.is-playing {opacity:1}
@media(prefers-reduced-motion:no-preference) {
 .previewing .cw-thumb>img,.rtile.playing>img {transform:scale(1.055)}
 .cw-thumb>img,.rtile>img {transition:transform .55s}
 .cw-still {animation:expand .36s cubic-bezier(.21,.76,.28,1)}
 @keyframes expand {from {transform:translate(2.5%,1%) scale(.93);border-radius:24px}}
}
@media(prefers-reduced-motion:reduce) {
 .cw-cover *,.cw-studio *,[data-studio-item] * {transition:none!important}
}`;
  const intro=`
.cw-studio {isolation:isolate;position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:54px;width:100%;height:100%;padding:66px 80px 80px;background:white;overflow:clip}
.cw-back {position:absolute;inset:0;z-index:-1}
.cw-back img {width:329.8%;height:1080%;left:-185.41%;top:0}
.cw-back:after {content:"";position:absolute;inset:0;background:linear-gradient(white 72.4%,rgba(255,255,255,.62))}
.cw-lead {display:flex;flex-direction:column;min-width:0}
.cw-lead h2 {font-size:64px;font-weight:500;line-height:64px;margin:0;white-space:nowrap}
.cw-lead p {font-size:18px;line-height:30px;color:#555a61;margin:18px 0 0}
.cw-actions {display:flex;gap:14px;margin-top:31.5px}
.cw-actions a {isolation:isolate;position:relative;display:flex;align-items:center;justify-content:center;gap:5px;color:#2450ff;font-size:14px;font-weight:700;text-decoration:none;border:1px solid;border-radius:999px;width:154px;height:44px;transition:box-shadow .3s}
.cw-actions a:first-child {color:white;border:none;background:linear-gradient(24deg,#7250ff 30.6%,#2865ff 73.9%,#0c95f8 105.2%);box-shadow:0 12px 12px #304fd11f}
.cw-actions a:first-child:after {content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(100px at var(--mx,50%) var(--my,50%),white,transparent 70%);mix-blend-mode:overlay;opacity:0;pointer-events:none;transition:opacity .3s}
.cw-actions a:is(:hover,:focus-visible):after {opacity:.5}
.cw-actions a:is(:hover,:focus-visible),.cw-cover:is(:hover,:focus-within) {box-shadow:0 10px 40px -6px #0001,0 24px 80px -16px #1366ec45}
.cw-actions img {transition:transform .3s}
.cw-actions a:is(:hover,:focus-visible) img {transform:translate(2px,-2px)}
.cw-lead .cw-cover {margin-top:auto;height:auto;aspect-ratio:844/475}
.cw-features {position:relative;display:grid;grid-template-rows:133fr 151fr 151fr 132fr}
.cw-features:after {content:"";height:1px;background:#d8dee8;position:absolute;inset-inline:0;top:calc(100% + 18px)}`;
  const rows=`
[data-studio-item] {box-sizing:border-box;display:grid;width:100%;height:100%;min-height:0;padding-block:18px;grid-template-columns:22px minmax(0,1fr) 33%;grid-template-rows:repeat(2,minmax(0,1fr));grid-template-areas:"icon heading art" "copy copy art";column-gap:9px;align-items:start;text-align:left;border-bottom:1px solid #d8dee8}
[data-studio-item="0"] {padding-top:0}
[data-studio-item="3"] {padding-bottom:0;border-bottom:0}
.cw-icon {grid-area:icon;width:22px;height:22px;margin:2px 0}
.cw-icon img {width:6400%;height:6400%;top:-4921.88%;left:-712.5%}
[data-studio-item="1"] .cw-icon img {left:-831.25%}
[data-studio-item="2"] .cw-icon img {left:-950%}
[data-studio-item="3"] .cw-icon img {left:-1068.75%}
.cw-heading {grid-area:heading;display:flex;align-items:center;gap:6px 8px;flex-wrap:wrap}
.cw-heading strong {font-size:16px;line-height:26px;font-weight:600;transition:color .3s}
.cw-heading span {font-size:12px;line-height:20px;font-weight:500;color:#444d59;padding-inline:8px;border-radius:20px;background:linear-gradient(90deg,#f1ecff,#e3f2ff)}
.cw-description {grid-area:copy;margin-top:10px;font-size:13px;line-height:21px;font-weight:500;color:#606b7d}
.cw-thumb {grid-area:art;align-self:center;width:100%;aspect-ratio:16/9;border-radius:20px;background:#edf5ff;transition:box-shadow .25s}
.cw-thumb>img {inset:0;width:100%;height:100%;object-fit:cover}
.previewing strong {color:#2450ff}
.previewing .cw-thumb {box-shadow:0 0 0 2px #427bfb50}`;
  const scenes=`
.cw-cover {isolation:isolate;container-type:inline-size;width:100%;height:100%;margin:0;border-radius:20px;background:#edf5ff;transition:box-shadow .3s}
.cw-workbench,.gallery {position:absolute;inset:0;width:100%;height:100%}
.cw-workbench {padding:0 2.13cqw 2.13cqw;font-size:1.52cqw;color:#23395a;background:radial-gradient(ellipse at 10% 115%,#8faaff,transparent 56%),linear-gradient(110deg,#f0f5ff,#def3ff)}
.cw-toolbar {height:6.04cqw;display:flex;align-items:center;justify-content:center;gap:1.3cqw;font-size:1.82cqw;position:relative}
.cw-toolbar>span {position:absolute;left:1.18cqw;width:1.3cqw;height:1.3cqw;background:#8db9ff;border-radius:50%;box-shadow:2.45cqw 0 #8db9ff,4.9cqw 0 #8db9ff}
.cw-toolbar b {font:700 2.4cqw/1 Arial;color:#081e5d;letter-spacing:-.12cqw}
.cw-toolbar em {font-style:normal;background:#4323cd;color:white;padding:0 .25cqw}
.cw-desk {display:grid;grid-template-columns:16.2% 29% 1fr;height:calc(100% - 6.04cqw);border:1px solid white;border-radius:1.9cqw;overflow:hidden;background:#ffffffa8}
.cw-workbench button {font:inherit;color:inherit}
.cw-workbench button:focus-visible {outline-offset:-1px}
.cw-workbench svg {width:1.8cqw;height:1.8cqw;flex-shrink:0}
.cw-tools {display:flex;flex-direction:column;justify-content:center;background:#ffffff6e;padding:0 .8cqw;gap:1cqw}
.cw-tools button {display:flex;align-items:center;gap:1.1cqw;color:#445c81;text-align:left;padding-left:1.2cqw;height:4.6cqw;border-radius:1cqw;white-space:nowrap}
.cw-tools button:hover,.cw-tools button[aria-pressed=true] {background:#deeaff;color:#2450ff;font-weight:600}
.cw-editor {display:flex;flex-direction:column;min-width:0;padding:2.1cqw 1.8cqw;border-inline:1px solid #d6e2f9;background:#e6f0ff38;line-height:1.4}
.cw-field {position:relative;display:flex;flex-direction:column;background:white;border:1px solid #cfe0ff;border-radius:1.2cqw;padding:.9cqw 1.1cqw;margin-top:.8cqw;flex:none}
.cw-field:focus-within {border-color:#2450ff;box-shadow:0 0 0 .35cqw #2450ff12}
.cw-field textarea {width:100%;height:9.2cqw;height:4.2lh;flex:none;padding:0;border:0;background:none;resize:none;outline:none;font:400 1.41cqw/1.56 "PingFang SC",sans-serif;color:#445c81}
.cw-field output {text-align:right;color:#718bb1;font-size:1.2cqw}
.cw-choices {font-size:1.43cqw;margin-top:1.1cqw}
.cw-choices div {display:flex;background:#ddeaff;border-radius:.8cqw;margin-top:.6cqw;height:3.45cqw;padding:.3cqw}
.cw-choices button {flex:1;color:#486083;border-radius:.6cqw}
.cw-choices button:hover,.cw-choices button[aria-pressed=true] {color:#2450ff;background:white;box-shadow:0 .25cqw .45cqw #2749840e}
.cw-editor .cw-generate {margin-top:auto;display:flex;align-items:center;justify-content:center;gap:.7cqw;color:white;border-radius:1cqw;height:4.5cqw;font-size:1.63cqw;background:linear-gradient(110deg,#377cff,#5052f6);box-shadow:0 .5cqw 1.25cqw #365bd537}
.cw-generate:hover {filter:brightness(1.08)}
.cw-generate:disabled {opacity:.65}
.cw-desk .cw-open {--photos:url('./assets/callwan-poster-studio.png');position:relative;display:grid;min-width:0;grid-template-columns:33% 1fr;grid-template-rows:16.12cqw 1fr;gap:.95cqw;margin:1.8cqw;border-radius:1cqw;overflow:hidden}
.cw-open>span:not(.cw-see) {border-radius:1cqw;background-image:var(--photos);background-repeat:no-repeat;overflow:hidden}
.cw-cat {background-size:620.59% 349.26%;background-position:56.36% 19.76%}
.cw-travel {background-size:316.1% 349.26%;background-position:94.1% 19.76%}
.cw-snow {grid-column:1/-1;isolation:isolate;position:relative;background-size:205.35% 205.63%;background-position:92.15% 86.48%;transition:width .3s;justify-self:center;width:100%}
.cw-copy {display:flex;flex-direction:column;justify-content:center;align-items:start;gap:.9cqw;color:white;text-align:left;padding-left:2.35cqw;width:51%;height:100%;font-size:1.41cqw;background:linear-gradient(0deg,#89b4ea 0%,#4388d9 46%,#2359ab 100%);mask-image:linear-gradient(90deg,#000 84%,transparent)}
.cw-copy small {font:600 1.12cqw/1.3 Arial;letter-spacing:.2cqw}
.cw-copy strong {font-size:4cqw;line-height:1.33;font-weight:600;max-width:19cqw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cw-open[data-ratio="1:1"] .cw-snow {width:27cqw;background-position:93.2% 86.48%;background-size:98.65cqw 205.63%}
.cw-open[data-ratio="3:4"] .cw-snow {width:20.25cqw;background-position:91% 86.48%;background-size:98.65cqw 205.63%}
.cw-open:not([data-ratio="16:9"])[data-ratio] .cw-copy {width:100%;height:42%;position:absolute;inset:auto 0 0;gap:.25cqw;background:linear-gradient(transparent,#0b2657dc);mask:none}
.cw-open:not([data-ratio="16:9"])[data-ratio] strong {font-size:2.6cqw}
.cw-open[data-style="插画"] .cw-snow {filter:saturate(1.65) contrast(1.16)}
.cw-open[data-style="3D"] .cw-snow {filter:hue-rotate(15deg) saturate(1.2)}
.cw-see,.cw-live:not(:empty) {position:absolute;right:1.2cqw;bottom:1.2cqw;background:#152b5ad9;color:white;border-radius:3cqw;padding:.65cqw 1.3cqw;font-size:1.45cqw}
.cw-see {opacity:0;transition:opacity .2s}
.cw-open:is(:hover,:focus-visible) .cw-see {opacity:1}
.cw-live:not(:empty) {right:auto;bottom:auto;top:1.2cqw;left:50%;transform:translateX(-50%);z-index:2;white-space:nowrap;pointer-events:none}
.cw-preview-layer {position:absolute;inset:0;pointer-events:none}
.cw-preview-layer.pinned {pointer-events:auto}
.cw-still,.cw-preview-layer video {background:#edf5ff}
.gallery {background:#edf5ff;padding-top:1.4cqw;visibility:hidden;opacity:0;transition:opacity .3s,visibility 0s .3s}
.show-reels .gallery {visibility:visible;opacity:1;transition-delay:0s}
.reels {display:grid;gap:1cqw;overflow:clip}
.rail {min-width:0;overflow:clip}
.rtrack,.rgroup {display:flex;width:max-content}
.rgroup {gap:1cqw;padding-right:1cqw}
.cw-cover .rtile {position:relative;isolation:isolate;width:36.2cqw;height:22.625cqw;border-radius:1.45cqw;overflow:hidden;background:#dbe6f7}
.rtile img {inset:0;width:100%;height:100%;object-fit:cover}
.rtile span {position:absolute;inset:auto 0 0;padding:5cqw 2cqw 1.5cqw;background:linear-gradient(transparent,#132441b8);color:white;font-size:1.95cqw;line-height:1.5;font-weight:600;text-align:left}
.reelbuttons {display:flex;align-items:center;gap:1.15cqw;padding:0 2cqw;height:8.4cqw}
.reelbuttons .circle {display:grid;place-items:center;width:5.45cqw;height:5.45cqw;border-radius:50%;background:white;font:500 3.1cqw/1 Arial,sans-serif;color:#243254;transition:background .2s,color .2s}
.reelbuttons .circle:first-child {margin-right:auto}
.reelbuttons .circle:is(:hover,:focus-visible) {background:#2450ff;color:white}
#reel-pause {font-size:2.1cqw}`;


  function playPreview(box,image){
    let clip=box.querySelector('video');
    if(!clip){
      clip=document.createElement('video');
      clip.muted=clip.defaultMuted=clip.loop=clip.playsInline=true;
      clip.className='cw-preview';
      clip.setAttribute('aria-hidden','true');
      clip.addEventListener('playing',()=>{if(!clip.paused)clip.classList.add('is-playing')});
      clip.addEventListener('error',()=>clip.classList.remove('is-playing'));
      box.append(clip);
    }
    if(clip.getAttribute('src')!==image.dataset.movie)clip.src=image.dataset.movie;
    if(!clip.error && clip.paused)clip.play().catch(()=>{});
  }
  function stopPreview(box){
    const clip=box.querySelector('video');
    if(!clip)return;
    clip.pause();
    clip.classList.remove('is-playing');
  }
  function workbench(panel){
    const text=panel.querySelector('textarea');
    const count=panel.querySelector('output');
    const send=panel.querySelector('.cw-generate');
    const status=panel.querySelector('.cw-live');
    const result=panel.querySelector('.cw-open');
    const options=[...panel.querySelectorAll('.cw-choices')];
    const tools=[...panel.querySelectorAll('.cw-tools button')];
    const names=['数据报表','营销PPT','网站首页','海报','营销视频','剪辑方案','获客方案'];
    const actions=['生成报表','生成PPT','生成网站','生成图片','生成视频','生成方案','生成方案'];
    const prompts=['汇总冬季滑雪装备上新的访客量和成交表现。','为冬季滑雪装备上新撰写一份营销演示文稿。','以蓝白色搭建户外用品新品发布页面。',text.value,'用雪镜里的雪山倒影作为开场，展示冬季滑雪装备。','将滑雪装备的雪地实拍剪成三段短片。','为滑雪装备整理消费者常搜索的问题和获客要点。'];
    let tool=3,timer;
    function value(group){return group.querySelector('[aria-pressed=true]').textContent}
    function state(){
      count.textContent=text.value.length+' / 500';
      send.disabled=!text.value.trim();
      prompts[tool]=text.value;
    }
    function notice(message){
      clearTimeout(timer);
      status.textContent=message;
      timer=setTimeout(()=>status.textContent='',2600);
    }
    function preview(){
      result.dataset.ratio=value(options[0]);
      result.dataset.style=value(options[2]);
    }
    panel.querySelectorAll('[role=group]').forEach(group=>{
      group.addEventListener('click',event=>{
        const btn=event.target.closest('button');
        if(!btn)return;
        group.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
        if(group.classList.contains('cw-tools')){
          tool=tools.indexOf(btn);
          panel.querySelector('label').textContent=names[tool]+'描述';
          send.querySelector('span').textContent=actions[tool];
          text.value=prompts[tool];
          state();
        }else preview();
      });
    });
    text.addEventListener('input',state);
    send.addEventListener('click',()=>{
      if(!text.value.trim())return;
      const title=text.value.match(/[「“"]([^」”"]+)[」”"]/u)?.[1] || text.value.trim();
      result.querySelector('strong').textContent=title;
      result.querySelector('strong').title=title;
      preview();
      if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
        result.querySelector('.cw-snow').animate([{opacity:.25,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:520});
      notice('本地预览 · '+names[tool]+' · '+options.map(value).join(' · '));
    });
    state();
    preview();
  }
  function studioDemo(){
    const frame=document.querySelector('.cw-cover');
    const panel=document.querySelector('.cw-workbench');
    const opener=document.querySelector('.cw-open');
    const poster=panel && document.createElement('button');
    if(panel){
      workbench(panel);
      poster.className='cw-preview-layer';
      poster.type='button';
      poster.tabIndex=-1;
      poster.setAttribute('aria-label','返回海报工作台');
      poster.addEventListener('click',()=>{hover=focus=pin=null;refresh()});
      panel.after(poster);
    }
    const gallery=document.querySelector('.gallery');
    const items=[...document.querySelectorAll('[data-studio-item]')];
    const reduced=matchMedia('(prefers-reduced-motion:reduce)');
    const intro=document.querySelector('.cw-actions a');
    intro?.addEventListener('pointermove',event=>{
      const rect=intro.getBoundingClientRect();
      intro.style.setProperty('--mx',(event.clientX-rect.left)+'px');
      intro.style.setProperty('--my',(event.clientY-rect.top)+'px');
    });
    let hover=null,focus=null,pin=null,visible=false,active=null;
    const reel=gallery && scenePlayer(gallery,reduced);
    function refresh(){
      const enabled=visible && !document.hidden;
      const open=gallery && !gallery.inert;
      reel?.setVisible(enabled && open);
      const item=open ? null : hover||focus||pin;
      if(active!==item){
        if(active){
          active.classList.remove('previewing');
          if(!frame)stopPreview(active.querySelector('.cw-thumb'));
        }
        if(poster){
          const clip=poster.querySelector('video');
          stopPreview(poster);
          poster.querySelector('.cw-still')?.remove();
          if(item){
            const still=new Image();
            still.className='cw-still';
            still.alt='';
            still.src=item.querySelector('.cw-thumb img').getAttribute('src');
            poster.insertBefore(still,clip);
          }
        }
        item?.classList.add('previewing');
        active=item;
      }
      items.forEach(row=>row.setAttribute('aria-pressed',String(row===pin)));
      if(poster){
        poster.inert=!pin;
        poster.classList.toggle('pinned',!!pin);
      }
      const box=poster || item?.querySelector('.cw-thumb');
      if(!box)return;
      if(!enabled || open || reduced.matches)return stopPreview(box);
      if(item)playPreview(box,item.querySelector('.cw-thumb img'));
      else stopPreview(box);
    }
    function show(open,focusControl=false){
      if(!gallery)return;
      gallery.inert=!open;
      panel.inert=open;
      opener.setAttribute('aria-expanded',String(open));
      frame.classList.toggle('show-reels',open);
      if(open)hover=focus=pin=null;
      if(focusControl)(open?gallery.querySelector('#reel-close'):opener).focus({preventScroll:true});
      refresh();
    }
    items.forEach(row=>{
      const reveal=()=>gallery && !gallery.inert ? show(false) : refresh();
      row.addEventListener('pointerenter',event=>{
        if(event.pointerType==='touch')return;
        hover=row;
        reveal();
      });
      row.addEventListener('pointerleave',()=>{if(hover===row){hover=null;refresh()}});
      row.addEventListener('focus',()=>{if(row.matches(':focus-visible')){focus=row;reveal()}});
      row.addEventListener('blur',()=>{
        if(focus===row)focus=null;
        if(pin===row)pin=null;
        refresh();
      });
      row.addEventListener('click',()=>{
        pin=pin===row?null:row;
        if(!pin)hover=focus=null;
        reveal();
      });
    });
    document.addEventListener('keydown',event=>{
      if(event.key!=='Escape')return;
      hover=focus=pin=null;
      if(gallery && !gallery.inert)show(false,true);
      else refresh();
    });
    if(gallery){
      opener.addEventListener('click',()=>show(true,true));
      gallery.querySelector('#reel-close').addEventListener('click',()=>show(false,true));
      show(frame.classList.contains('show-reels'));
    }
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(frame||items[0]);
    document.addEventListener('visibilitychange',refresh);
    reduced.addEventListener('change',refresh);
  }
  function scenePlayer(gallery,reduced){
    const toggle=gallery.querySelector('#reel-pause');
    let locked=reduced.matches,visible=false,selected=null;
    const tracks=[...gallery.querySelectorAll('.rtrack')].map((track,index)=>{
      const group=track.firstElementChild;
      for(let i=0;i<2;i++){
        const copy=group.cloneNode(true);
        copy.setAttribute('aria-hidden','true');
        copy.querySelectorAll('button').forEach(button=>button.tabIndex=-1);
        track.append(copy);
      }
      const duration=index?72000:68000;
      const motion=track.animate([{transform:'translateX(0)'},{transform:'translateX(-33.333333%)'}],
        {duration,iterations:Infinity,direction:index?'reverse':'normal'});
      motion.pause();
      const tiles=[...track.querySelectorAll('.rtile')];
      tiles.forEach((tile,i)=>{
        tile.addEventListener('pointerenter',event=>{
          if(event.pointerType!=='touch'){selected=tile;update()}
        });
        tile.addEventListener('pointerleave',()=>{if(selected===tile){selected=null;update()}});
        tile.addEventListener('focus',()=>{
          if(!tile.matches(':focus-visible'))return;
          motion.currentTime=duration*(index?(4-i)%4:i)/4;
          selected=tile;
          update();
        });
        tile.addEventListener('blur',()=>{if(selected===tile){selected=null;update()}});
        tile.addEventListener('click',()=>{selected=tile;update()});
      });
      return {motion,duration,tiles,rail:track.parentElement};
    });
    function update(){
      toggle.textContent=locked?'▶':'Ⅱ';
      toggle.setAttribute('aria-label',locked?'继续场景滚动':'暂停场景滚动');
      tracks.forEach(({motion,tiles,rail})=>{
        if(visible && !locked && !selected)motion.play();
        else motion.pause();
        const bounds=rail.getBoundingClientRect();
        const target=visible && (selected || tiles.find(tile=>{
          const rect=tile.getBoundingClientRect();
          return rect.left>=bounds.left-2 && rect.right<=bounds.right+2;
        }));
        for(const tile of tiles){
          tile.classList.toggle('playing',tile===target);
          if(tile===target && !reduced.matches)playPreview(tile,tile.querySelector('img'));
          else stopPreview(tile);
        }
      });
    }
    function step(direction){
      locked=true;
      selected=null;
      tracks.forEach(({motion,duration})=>{
        motion.currentTime=(motion.currentTime+duration*(1+direction/4))%duration;
      });
      update();
    }
    gallery.querySelector('#reel-prev').addEventListener('click',()=>step(-1));
    gallery.querySelector('#reel-next').addEventListener('click',()=>step(1));
    toggle.addEventListener('click',()=>{selected=null;locked=!locked;update()});
    reduced.addEventListener('change',()=>{locked=reduced.matches;update()});
    let timer;
    window.addEventListener('pagehide',()=>clearInterval(timer),{once:true});
    return {setVisible(value){
      if(value!==visible){
        visible=value;
        clearInterval(timer);
        if(visible)timer=setInterval(()=>{if(!locked && !selected)update()},1600);
        else selected=null;
      }
      update();
    }};
  }
  const hint=feature?'悬停、聚焦或轻触缩略图播放对应功能短片。再次点按或按 Esc 结束预览。':
    (studio?'悬停或点按右侧功能，左侧同步预览。':'')+
    '修改描述中「逐雪而行」的文字，选择比例后点击「生成图片」预览排版。点击海报展开场景短片，用箭头换组，按 Esc 返回。';
  const js=[playPreview,stopPreview,...(feature?[]:[workbench,scenePlayer]),studioDemo]
    .map(fn=>fn.toString()).join('\n\n')+'\n\nstudioDemo();';
  return {...sample,hint,html:tpl.innerHTML,css:common+(studio?intro:'')+(studio||feature?rows:'')+(feature?'':scenes),js};
};
