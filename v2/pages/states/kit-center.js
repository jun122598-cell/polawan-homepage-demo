/* Developer centre · keep the portal's own text and inline arrows as live elements. */
window.PWKitCenter = function(sample, id) {
  const sky=id==='dev-snow', entry=id==='dev-enter', mobile=id==='dev-mobile';
  const art={
    'dev-insights':'.dev-analytics { --illustration:url("./assets/dev-analytics.jpg") }',
    'dev-plugins':'.dev-plugins { --illustration:url("./assets/dev-plugins.jpg") }',
    'dev-docs':'.dev-docs { --illustration:url("./assets/dev-docs.jpg") }'
  };
  if (!sky && !entry && !mobile && !art[id]) return sample;
  const destinations={
    'dev-enter':'https://dev-developer.callwan.cn/',
    'dev-analytics':'https://dev-developer.callwan.cn/dashboard',
    'dev-plugins':'https://dev-developer.callwan.cn/my/plugins',
    'dev-docs':'https://dev-developer.callwan.cn/docs'
  };
  const html=sample.html.replace(/ data-part="\d+"/g,'')
    .replace(/(<a class="(?:dev-tile )?(dev-\w+)" )href="#"/g,
      (_,prefix,key)=>prefix+'href="'+destinations[key]+'" target="_blank"');
  let css=`
body { grid-template-columns:minmax(0,1fr) }
.stage {
  --pw-brand:#2450ff;
  color:#171b25;
  font:400 16px/1.5 "PingFang SC","Helvetica Neue",Arial,"Microsoft YaHei",sans-serif;
}
`;
  if (sky || entry) css+=`
.dev-enter {
  display:inline-flex; justify-content:center; align-items:center; gap:10px;
  min-width:132px; height:46px; border-radius:999px;
  font-size:16px; font-weight:500; color:var(--pw-brand); background:white;
  box-shadow:0 5px 18px #163c9f29;
  transition:box-shadow .25s,color .25s;
}
.dev-enter svg { width:16px; height:16px; transition:transform .28s }
.dev-enter:is(:hover,:focus-visible) { box-shadow:0 6px 22px #0e20605c }
.dev-enter:is(:hover,:focus-visible) svg { transform:translate(2px,-2px) }
.dev-enter:focus-visible { outline:2px solid white; outline-offset:2px; box-shadow:0 0 0 5px #2450ff8a }
@media(prefers-reduced-motion:reduce) { .dev-enter,.dev-enter svg { transition:none } }
`;
  if (sky) css+=`
.stage { --dev-fog:#f7f8fc; container-type:inline-size }
.dev-sky .wrap { width:calc(100% - 32px); margin-inline:auto }
@media(min-width:1056px) { .dev-sky .wrap { width:calc(100% - 160px) } }
.dev-sky{
  position:relative;
  isolation:isolate;
  display:grid;
  align-items:center;
  text-align:center;
  height:clamp(382px,29cqw,690px);
  color:#fff;
  background:linear-gradient(#1346b5 0%,#3366da 44%,#8cb6fa 71%,var(--dev-fog) 97%);
}
.dev-horizon{
  position:absolute;inset:0;
  z-index:-1;overflow:hidden;
  background:url('./assets/dev-hero.jpg') center / max(100%,1030px) 100% no-repeat;
  mask-image:linear-gradient(black 88%,transparent 100%);
}
.dev-horizon canvas{
  position:absolute;top:0;left:50%;transform:translateX(-50%);
  width:max(100%,1030px);height:100%;pointer-events:none;
  mix-blend-mode:screen;
}
.dev-horizon:before,.dev-horizon:after{
  content:'';position:absolute;inset:0;
  pointer-events:none
}
.dev-horizon:before{
  background:radial-gradient(ellipse 25% 16% at 50% 8%,#a7d6ff82,transparent),
    radial-gradient(ellipse 18% 34% at 65% 14%,#dbaaff52,transparent);
  mix-blend-mode:screen;
  animation:dev-light 8s ease-in-out infinite alternate;
}
.dev-horizon:after{
  background:radial-gradient(circle at 50.3% 3.2%,white 1px,#bfeaffaa 2px,transparent 12px),
    radial-gradient(circle at 6% 49%,white 1px,transparent 2px),
    radial-gradient(circle at 14% 56%,#fff 1px,transparent 2px),
    radial-gradient(circle at 85% 53%,#e9f5ff 1px,transparent 2px),
    radial-gradient(circle at 91% 49%,#fff 1px,transparent 2px);
  animation:dev-spark 3.6s ease-in-out infinite alternate;
}
.dev-sky .wrap{padding-bottom:clamp(40px,4cqw,94px)}
.dev-sky h1{font-size:clamp(44px,3.1cqw,60px);font-weight:500;line-height:1.23;letter-spacing:.01em}
.dev-sky p{margin:15px auto 28px;font-size:clamp(17px,1.05cqw,20px);color:#f9fcff}
@keyframes dev-light{from{opacity:.2;transform:translateX(-12%)}to{opacity:.87;transform:translateX(9%)}}
@keyframes dev-spark{0%,100%{opacity:.16}46%{opacity:1}}
@keyframes dev-appear{from{opacity:0;transform:translateY(54px)}to{opacity:1;transform:none}}
.dev-horizon::before,.dev-horizon::after { animation-play-state:paused }
.dev-horizon.running::before,.dev-horizon.running::after { animation-play-state:running }
@media(prefers-reduced-motion:no-preference) { .dev-sky .wrap { animation:dev-appear .7s ease-out both } }
@media(prefers-reduced-motion:reduce) {
  .dev-horizon::before,.dev-horizon::after { animation:none }
  .dev-horizon canvas { display:none }
}
@media(max-width:760px) {
  .dev-sky { height:355px }
  .dev-sky .wrap { padding-bottom:36px }
  .dev-sky h1 { font-size:38px }
  .dev-sky p { font-size:15px; margin:12px 0 22px; text-wrap:balance }
  .dev-enter { min-width:114px; height:42px; font-size:15px }
}
`;
  if (entry) css+='\n.stage { display:grid; place-items:center }';
  if (mobile || art[id]) {
    css+='\n'+(mobile?Object.values(art).join('\n'):art[id])+`
.stage { max-width:calc(100% - 28px) }
.dev-tile {
  --tint:#e8effe;
  position:relative; isolation:isolate; display:block;
  border-radius:17px; padding:30px 27px; min-height:368px;
  background:var(--tint); transition:box-shadow .3s ease;
}
.dev-tile.dev-plugins { --tint:#f0f1fc }
.dev-tile::before {
  content:""; position:absolute; inset:auto 0 0; z-index:-1;
  height:84%; border-radius:inherit;
  background:var(--illustration) center bottom / 100% 100% no-repeat;
  mask-image:linear-gradient(transparent,#000 22%);
}
.dev-plugins::before { height:min(71%,calc(100% - 122px)); mask-image:linear-gradient(transparent,#000 5%) }
.dev-tile h3 {
  display:flex; align-items:center; justify-content:space-between; gap:12px;
  font-size:20px; line-height:1.4; font-weight:500;
}
.dev-tile h3 svg { flex:none; color:#374765 }
.dev-tile p { margin-top:10px; font-size:15px; line-height:1.6; color:#404b61 }
.dev-tile:is(:hover,:focus-visible) { box-shadow:0 2px 12px #192a561a }
@media(prefers-reduced-motion:reduce) { .dev-tile { transition:none } }
@media(prefers-reduced-motion:no-preference) {
  @keyframes dev-fade { from { opacity:0 } to { opacity:1 } }
  .dev-tile { animation:dev-fade .8s ease-out both }
  .dev-tile:nth-child(2) { animation-delay:.15s }
  .dev-tile:nth-child(3) { animation-delay:.3s }
}
`;
    const compact=`
  .dev-tile {
    min-height:155px; padding:24px 42% 24px 20px; border-radius:16px;
    display:flex; flex-direction:column; justify-content:center;
  }
  .dev-tile h3 { font-size:18px; justify-content:flex-start; gap:7px }
  .dev-tile h3 svg { width:15px; height:15px }
  .dev-tile p { margin-top:7px; font-size:14px }
  .dev-tile::before {
    height:100%; width:min(47%,220px); left:auto;
    background-size:100% auto; background-position:bottom right;
    mask-image:linear-gradient(90deg,transparent,#000 15%);
  }
  .dev-plugins::before { background-position:center right }
`;
    css+=mobile?'.dev-entries { display:grid; grid-template-columns:minmax(0,1fr); gap:14px }\n'+compact:
      '@media(max-width:420px) {'+compact+'}';
  }
  function snowScene() {
    // Coordinates follow the existing snow illustration, including its mobile crop.
    const horizon=document.querySelector('.dev-horizon');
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
      const active=inView&&!document.hidden&&!reduce.matches;
      horizon.classList.toggle('running',active);
      if(active&&!sky)sky=createSky();
      sky?.(active);
    }
    new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting;
      syncSky();
    }).observe(horizon);
    reduce.addEventListener('change',syncSky);
    document.addEventListener('visibilitychange',syncSky);
  }
  const hint=sky?'雪粒与光轨在可见时播放。悬停或聚焦「进入」，箭头向右上移动。':
    entry?'悬停或按 Tab 聚焦可查看箭头动效。点击在新标签页打开 CallWan 开发者中心。':
    '悬停或按 Tab 聚焦查看卡片阴影，点击整张卡片可在新标签页打开对应页面。';
  return {...sample, flow:true, html, css, js:sky?'('+snowScene.toString()+')();':'', hint};
};
