/* 社区各视图复用一套页面骨架，挂载后不重新创建表单。 */
(() => {
  'use strict';
  const root = document.getElementById('community-root');
  root.innerHTML = `
<main class="page">
<aside class="rail" aria-label="社区导航">
<section class="paper sidebar">
<div id="sections" role="navigation" aria-label="社区栏目"></div>
<button class="score" data-act="points"><span class="inline"><i data-icon="coins"></i>我的积分</span><b>10</b><span class="level">Lv.1</span><i data-icon="chevron-right"></i></button>
</section>
<section class="paper topics" hidden><h3>热门话题</h3><div id="topics"></div></section>
</aside>
<div class="content">
<section class="hero sky-banner aurora" id="community-home"><img class="poster" src="./assets/community/banner.webp" alt="" hidden><canvas class="sky-field" aria-hidden="true"></canvas><div class="intro">
<h1><img class="heroWord" src="./assets/community/polawan-wordmark.svg" width="202" height="37" alt="PolaWan"> 社区<img class="heroMark" src="./assets/community/inspiration.png" width="84" height="75" alt=""></h1>
<p>发现 AI 产品，<span>交流实战经验，</span><span>分享你的作品</span></p>
<button type="button" class="primary" data-act="compose" hidden><i data-icon="pen-line"></i>发布帖子</button>
<button type="button" class="sky-compose" data-act="compose" aria-label="发布帖子"><i data-icon="pen-line"></i><span class="sky-cues" aria-hidden="true"><span>最近用 AI 做了什么？</span><span>分享一个好用的提示词</span><span>聊聊你遇到的难题</span></span><span class="sky-action">发布帖子<i data-icon="arrow-up-right"></i></span></button></div></section>
<section id="productRanking" aria-labelledby="pr-title" hidden>
  <div class="forumTitle"><span class="forumSymbol"><i data-icon="chart-no-axes-column"></i></span>
    <div><h1 id="pr-title">产品排行</h1><p>按社区用户的综合评分排序，满分 10 分</p></div>
  </div>
  <div class="pr-board native-pair" id="pr-list"></div>

  <div class="row hd" id="pr-heading"><h2>最新点评</h2><div class="filters" id="pr-filters" aria-label="按产品筛选点评" role="group"></div></div>
  <div id="pr-comments"></div>
</section>
<section id="market" class="hub" hidden aria-labelledby="m-title"></section>
<section id="mall" class="hub" hidden aria-labelledby="mall-title"></section>
<section id="forumHead" class="row" hidden>
<div class="forumTitle"><span class="forumSymbol"><i data-icon="messages-square"></i></span>
<div><h1>交流论坛</h1><p>分享案例、作品与真实经验，与同好交流互动</p></div></div>
<button type="button" class="primary" data-act="compose" aria-controls="composer" aria-expanded="false"><i data-icon="pen-line"></i>发个帖子</button>
</section>
<div id="composer" hidden>
<form class="paper editor" id="editor"><div class="row"><h3>发布帖子</h3><button data-act="closeEditor" type="button" aria-label="收起编辑器"><i data-icon="x"></i></button></div>
<input name="title" placeholder="输入帖子标题" aria-label="帖子标题" maxlength="70" required>
<textarea placeholder="有什么经验或需求想分享？" name="content" rows="4" maxlength="2000" aria-label="帖子内容" required></textarea><input name="budget" hidden aria-label="需求预算" placeholder="预算（选填），如 3,000 – 8,000 元" maxlength="36" autocomplete="off"><div id="attachments"></div>
<div class="row foot"><select name="kind" aria-label="帖子分类"><option>经验分享</option><option>作品展示</option><option>问题求助</option><option>需求发布</option></select>
<label class="addimg" aria-label="添加图片" title="添加图片" tabindex="0" role="button"><i data-icon="image-plus"></i><input type="file" accept="image/png,image/jpeg,image/webp" hidden></label>
<label class="addimg addvideo" aria-label="添加视频" title="添加视频" tabindex="0" role="button"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="14" height="14" rx="2.5"/><path d="m16 10 5.1-3.2c.4-.25.9.02.9.5v9.4c0 .48-.5.75-.9.5L16 14"/></svg><input type="file" accept="video/*" hidden></label>
<small id="counter">0 / 2000</small><button type="button" class="cancelPost" data-act="closeEditor">取消</button><button class="primary" type="submit">发布</button></div></form></div>
<section class="products" id="community-products">
<div class="row hd"><h2>热门产品</h2><button class="more" data-act="rank" data-id="reputation">查看口碑榜<i data-icon="arrow-right"></i></button></div>
<div class="pair" id="pair"></div></section>
<section class="discussions" id="discussions">
<div class="paper" role="group" aria-label="论坛帖子分类" id="forumTabs" hidden></div>
<div class="row hd" id="feedHeading"><h2 id="listTitle">热门讨论</h2><div class="filters" id="filters"></div></div>
<div id="feed"></div><button id="load" data-act="more" class="moreFeed" aria-controls="feed" hidden>加载更多</button>
</section>
</div>
<aside class="side" aria-label="社区风向">
<section id="rankings" class="paper ranking"><div class="row"><h3>热议榜</h3><span class="light">近 7 天</span></div>
<div id="leaders"></div><button class="wide" data-act="expandRank" aria-controls="leaders" aria-expanded="false"></button></section>
<section id="reputation" class="paper reputation"><h3>口碑榜</h3><div id="reviews"></div></section>
<section class="paper creators"><h3>推荐创作者</h3><div id="people"></div></section>
</aside>
</main>
<div class="floating"><button data-act="top" id="topper" hidden aria-label="回到顶部"><i data-icon="arrow-up"></i></button><button class="assistant" aria-label="社区助手" title="社区助手" data-act="help"><span class="polar-glass" aria-hidden="true"><span class="polar-coral"></span><span class="polar-rose"></span><span class="polar-cyan"></span><span class="polar-blue"></span><span class="polar-violet"></span><svg viewBox="0 0 40 40" focusable="false"><defs><linearGradient id="north-glint" x2=".3" y2="1"><stop stop-color="white" stop-opacity=".94"/><stop offset=".55" stop-color="white" stop-opacity=".68"/><stop offset="1" stop-color="white" stop-opacity=".81"/></linearGradient></defs><path d="M20 1Q24.5 15.5 39 20Q24.5 24.5 20 39Q15.5 24.5 1 20Q15.5 15.5 20 1Z" fill="url(#north-glint)" stroke="white" stroke-opacity=".82" stroke-width=".65" stroke-linejoin="round"/></svg></span></button></div>
<dialog id="dialog"><div class="row"><h3></h3><button aria-label="关闭" data-act="close"><i data-icon="x"></i></button></div><div id="details"></div></dialog>
<div id="toast" role="status" hidden></div>
`;
  const {glyphs} = window.PWCommunity;
  const icon=(n,size=18)=>'<svg data-glyph="'+n+'" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[n]+'</svg>';
  for (const el of root.querySelectorAll('[data-icon]')) el.outerHTML=icon(el.dataset.icon,el.dataset.icon==='polar'?26:18);
  const searchIcon=document.querySelector('.search [data-icon="search"]');
  if(searchIcon)searchIcon.outerHTML=icon('search');

  const modelMarks = {
    DeepSeek: './assets/model-deepseek.svg', Qwen: './assets/model-qwen.svg',
    GLM: './assets/model-glm.svg', Kimi: './assets/model-kimi.svg'
  };
  const models=Object.keys(modelMarks);
  const productArt=[
    {icon:'./assets/community/callwan.webp',scene:'./assets/community/callwan-scene.webp'},
    {icon:'./assets/community/maaswan.webp',scene:'./assets/community/maaswan-scene.webp'}
  ];
  let cardSequence=0;
  const products=[
 {name:'CallWan',title:'AI 营销大师',desc:'海报创作、营销视频、智能获客',score:'9.6',reviews:128,link:'studio'},
 {name:'MaaSWan',title:'一站式大模型服务平台',desc:'多模型接入、调用与用量管理',score:'9.5',reviews:96,link:'models'}
].map((product,i)=>({...product,...productArt[i]}));

function drawNative(pair){
 const uid='pw-community-'+(++cardSequence);
 const marks=["<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"1375 240 96 96\"><defs><linearGradient id=\"cBrand\"><stop stop-color=\"#0042eb\"/><stop offset=\"1\" stop-color=\"#a85efc\"/></linearGradient></defs><path d=\"M 1401.335938 288.289062 C 1401.335938 270.320312 1408.996094 255.121094 1423.863281 250.09375 C 1420.46875 248.945312 1416.867188 248.324219 1413.128906 248.324219 C 1393.023438 248.324219 1376.722656 266.21875 1376.722656 288.289062 C 1376.722656 310.363281 1393.023438 328.253906 1413.128906 328.253906 C 1416.867188 328.253906 1420.46875 327.636719 1423.863281 326.488281 C 1408.996094 321.457031 1401.335938 306.261719 1401.335938 288.289062 \" fill=\"#002059\"/><path d=\"M 1423.863281 250.09375 C 1434.667969 253.75 1440.160156 264.363281 1444.085938 275.925781 L 1468.722656 275.925781 C 1463.566406 260.726562 1450.238281 248.324219 1434.597656 248.324219 C 1430.859375 248.324219 1427.257812 248.945312 1423.863281 250.09375  M 1444.296875 300.046875 C 1440.476562 311.902344 1434.859375 322.765625 1423.863281 326.488281 C 1427.257812 327.636719 1430.859375 328.253906 1434.597656 328.253906 C 1450.445312 328.253906 1463.917969 315.5625 1468.921875 300.046875 Z M 1444.296875 300.046875 \" fill=\"url(#cBrand)\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"34\" height=\"34\" viewBox=\"-1 -21 122 122\"><path fill=\"#002059\" d=\"M48.34 0 L28.97 0 L0 79.88 L14.64 79.88 L38.66 13.66 L49.93 44.73 L57.24 24.55 L48.34 0 M91.26 0 L71.89 0 L42.92 79.88 L57.55 79.88 L81.57 13.66 L105.6 79.88 L120.23 79.88 L91.26 0\"/><path fill=\"#a461ff\" d=\"M68.16 79.87 L94.99 79.87 L81.57 44.34 Z\"/></svg>"].map(s=>s.replaceAll('cBrand',uid));
 const lines=[
  '<i>from</i> openai <i>import</i> <em>OpenAI</em>',
  'ask = {<s>"role"</s>:<s>"user"</s>,<s>"content"</s>:<s>"你好"</s>}',
  'reply = <em>OpenAI</em>().chat.completions.<b>create</b>(',
  '    model=<s>"qwen3.7-plus"</s>,',
  '    messages=[ask]',
  ')'
 ];
 const creative=`<span class="np-view np-creative">
  <span class="np-sheet">
   <span class="np-bar"><span class="np-mini">${marks[0].replaceAll(uid,uid+'-mini')}</span><b>海报视觉</b><span class="np-menu"></span></span>
   <span class="np-art"><img src="./assets/community/winter.webp" alt=""><span class="np-art-copy"><small>SNOW SERIES</small><b>逐雪而行</b></span></span>
  </span>
  <span class="np-prompt"><span><span class="np-subject">为这款雪镜</span>设计一张冬季新品海报</span><span class="np-prompt-bottom">${icon('image',16)}<span>16:9</span><span>写实</span><i>${icon('arrow-up',16)}</i></span></span>
 </span>`;
 const gateway=`<span class="np-view np-console">
  <span class="np-bar"><span class="np-leds"><i></i><i></i><i></i></span><b>模型调用</b><span class="np-python">Python ${icon('chevron-down',12)}</span></span>
  <span class="np-models">${models.map(name=>'<span><img src="'+modelMarks[name]+'" alt="">'+name+'</span>').join('')}</span>
  <span class="np-code">${lines.map((l,i)=>'<span><u>'+(i+1)+'</u>'+l+'</span>').join('')}</span>
 </span>`;

 pair.classList.add('native-pair');
 pair.querySelectorAll('a').forEach((a,i)=>{
  const p=products[i];
  a.className='native-card '+(i?'np-maas':'np-call');
  a.setAttribute('aria-label',p.name+'，'+p.title+'，评分 '+p.score+'，'+p.reviews+' 条评价');
  a.innerHTML=`<span class="np-cover" aria-hidden="true">
   <span class="np-field"></span>
   <span class="np-mark">${marks[i]}</span>
   <span class="np-title">${p.name}${icon('arrow-up-right',16)}</span><span class="np-desc">${p.title.replace("服务平台","<span>服务平台</span>")}</span>
   <span class="rating">${icon('star',15)}<strong>${p.score}</strong><span>${p.reviews} 条评价</span></span>
   ${i?gateway:creative}
  </span>`;
 });
}

function drawSquare(pair){
  const image='./assets/community/winter.webp';
  const mark = name => '<img src="'+modelMarks[name]+'" alt="">';
  const photos = [2,1,0].map(i => '<span class="xp-photo xp-photo-'+i+'"><img src="'+image+'" alt=""></span>').join('');
  const copy = ['为雪镜设计一张冬季新品海报','为滑雪新品写一句广告语'];
  const tiles = models.map(m => '<span class="xp-model"><span>'+mark(m)+'</span>'+m+'</span>').join('');
  const poster = '<span class="xp-print"><img src="'+image+'" alt=""><span class="xp-copy"><small>SNOW SERIES</small><b>逐雪而行</b><span>冬季滑雪装备上新</span></span></span>';
  const answers = '<span class="xp-replies">'+['向雪而生，向光而行。','第一道雪痕，留给你。'].map((s,i)=>'<span class="xp-answer">'+mark(models[i])+'<span><small>'+models[i]+'</small><b>'+s+'</b></span></span>').join('')+'</span>';

  pair.classList.add('xp-pair');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  pair.querySelectorAll('a').forEach((link,i)=>{
    const p=products[i], card=document.createElement('div'), scene=document.createElement('button');
    card.className='xp-card '+(i?'xp-maas':'xp-call');
    scene.className='xp-scene';
    scene.type='button';
    scene.setAttribute('aria-label','播放 '+p.name+(i?' 多模型文案对比':' 海报创作')+'动效');
    scene.innerHTML='<span class="xp-field" aria-hidden="true"></span><span class="xp-deck" aria-hidden="true">'+(i?tiles:photos)+'</span>'+
      '<span class="xp-entry" aria-hidden="true"><span>'+copy[i]+'</span><i>'+icon('arrow-up',16)+'</i></span>'+
      '<span class="xp-result" aria-hidden="true">'+(i?answers:poster)+'</span>';
    link.replaceWith(card);
    const score=link.querySelector('.rating');
    link.className='xp-link';
    link.setAttribute('aria-label','立即体验 '+p.name+'，'+p.title+'，评分 '+p.score+'，'+p.reviews+' 条评价');
    link.innerHTML='<span class="xp-info"><span class="xp-name">'+p.name+'</span><span class="xp-desc">'+p.title+'</span></span><span class="xp-go">立即体验'+icon('arrow-right',15)+'</span>';
    link.querySelector('.xp-info').append(score);
    card.append(scene,link);

    // Only the image previews the workflow. The product link always opens directly.
    let hover=false,clicked=false,timer;
    function stop(){
      clearTimeout(timer);clicked=false;
      scene.classList.remove('xp-playing');
    }
    function play(){
      scene.classList.add('xp-playing');
      if(clicked){
        clearTimeout(timer);
        timer=setTimeout(()=>{clicked=false;if(!hover||motion.matches)stop()},3100);
      }
    }
    scene.addEventListener('pointerenter',e=>{
      if(e.pointerType!=='mouse'||motion.matches)return;
      hover=true;play();
    });
    scene.addEventListener('pointerleave',()=>{hover=false;if(!clicked)stop()});
    scene.addEventListener('click',()=>{
      clicked=true;play();
      // A click replays the sequence, even while the pointer is still over it.
      for(const anim of scene.getAnimations({subtree:true}))if(anim.animationName)anim.currentTime=0;
    });
    scene.addEventListener('keydown',e=>{if(e.key==='Escape')stop()});
    scene.addEventListener('pw:stop',()=>{hover=false;stop()});
  });
}

function drawProducts(pair, variant='classic', light=false){
 pair.classList.remove('native-pair','xp-pair');
 pair.classList.toggle('gradient-cards',light);
 pair.innerHTML=products.map((p,i)=>'<a class="product '+(i?'violet':'sky')+'" href="#'+p.link+'" aria-label="了解 '+p.name+'"><img alt="" src="'+p.scene+'"><div><div class="productName">'+p.name+icon('arrow-up-right',19)+'</div><p>'+p.title+'</p><div class="rating">'+icon('star',16)+'<strong>'+p.score+'</strong><span>'+p.reviews+' 条评价</span></div></div></a>').join('')
 if(variant==='native')drawNative(pair);
 if(variant==='square')drawSquare(pair);
}

  // 极光和北极星共用画布与动效。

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

  let renderedSkin='';
  function applySkin(){
    const css=getComputedStyle(root);
    const cover=css.getPropertyValue('--community-banner').trim()||'aurora';
    const cards=css.getPropertyValue('--community-cards').trim()||'native';
    const light=css.getPropertyValue('--community-palette').trim()!=='original';
    const key=[cover,cards,light].join('/');
    if(renderedSkin===key)return;
    renderedSkin=key;
    root.dataset.skin=new URLSearchParams(location.search).get('skin')||'default';
    const hero=root.querySelector('#community-home');
    const photo=cover==='photo';
    hero.className=photo?'hero':'hero sky-banner '+cover;
    hero.querySelector('.poster').hidden=!photo;
    hero.querySelector('canvas').hidden=photo;
    hero.querySelector('.intro .primary').hidden=cover==='aurora';
    hero.querySelector('.sky-compose').hidden=cover!=='aurora';
    if(!photo)banner(hero);
    hero.dispatchEvent(new Event('pw:banner'));
    root.classList.toggle('gradient-cards',light);
    drawProducts(root.querySelector('#pair'),cards,light);
  }
  Object.assign(window.PWCommunity,{applySkin,drawProducts,banner,icon,products,modelMarks});
})();
