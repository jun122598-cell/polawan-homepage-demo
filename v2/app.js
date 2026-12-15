(() => {
  'use strict';
  const one = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const asset = name => window.embeddedArt?.[name] || 'assets/' + name;
  const home = one('#home'), inside = one('#inside'), content = one('#inside-content');
  const scenes = all('.hero-scene'), switches = all('.hero-tab');
  const film = one('#film'), pause = one('.pause'), reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = one('.hero');
  const indicators = switches.map(btn => one('i', btn));
  let progressFrame;
  function paintProgress() {
    const left = timer ? due - performance.now() : remaining;
    indicators[selected].style.setProperty('--fill', Math.min(1, Math.max(0, 1 - left / 9000)));
    if (timer) progressFrame = requestAnimationFrame(paintProgress);
  }
  let selected = 0, stopped = reduce.matches, visible = true, timer, due = 0, remaining = 9000;
  function play(video) { if (video.paused) video.play().catch(() => {}); }
  function syncMotion() {
    if (timer) { clearTimeout(timer); timer = null; remaining = Math.max(50, due - performance.now()); }
    const running = visible && !stopped && !document.hidden && !home.hidden && !film.open;
    hero.classList.toggle('is-running', running);
    scenes.forEach((scene, i) => {
      for (const video of all('video', scene)) {
        if (running && i === selected) play(video);
        else video.pause();
      }
    });
    if (running) { due = performance.now() + remaining; timer = setTimeout(() => slide(1 - selected), remaining); }
    cancelAnimationFrame(progressFrame);
    paintProgress();
    pause.textContent = stopped ? '▶' : 'Ⅱ'; pause.setAttribute('aria-label', stopped ? '继续轮播' : '暂停轮播');
  }
  function slide(index) {
    clearTimeout(timer); timer = null; remaining = 9000; selected = index;
    scenes.forEach((scene, i) => {
      const active = i === index; scene.classList.toggle('active', active); scene.inert = !active;
      scene.setAttribute('aria-hidden',String(!active)); switches[i].classList.toggle('active',active);
      switches[i].setAttribute('aria-pressed',String(active));
    });
    syncMotion();
  }
  switches.forEach((btn, i) => {
    btn.onclick = () => slide(i);
    btn.onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - i;
      slide(next);
      switches[next].focus();
    };
  });
  pause.onclick=()=>{stopped=!stopped;syncMotion();};
  // Re-select the art-directed movie after rotating a phone or resizing the window.
  matchMedia('(max-width: 680px)').addEventListener('change', () => {
    for (const movie of all('video.sky', hero)) movie.load();
    syncMotion();
  });
  let touchX, touchY;
  hero.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;touchY=e.touches[0].clientY;},{passive:true});
  hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)slide(1-selected);},{passive:true});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncMotion();}).observe(hero);
  all('[data-film]').forEach(btn=>btn.onclick=()=>{film.showModal();syncMotion();play(one('video',film));});
  one('#close').onclick=()=>film.close(); film.onclick=e=>{if(e.target===film)film.close();};
  film.addEventListener('close',()=>{one('video',film).pause();syncMotion();});
  const gallery = one('.gallery'), tracks = all('.rtrack');
  let manualGroup=0;
  let reelsStopped=reduce.matches,reelsVisible=false,focusWithin=false;
  function updateReels(){
    const running=!reelsStopped&&reelsVisible&&!document.hidden&&!home.hidden&&!focusWithin&&!gallery.inert&&!film.open;
    for (const track of tracks) track.style.animationPlayState=running?'running':'paused';
    const btn=one('#reel-pause');btn.textContent=reelsStopped?'▶':'Ⅱ';btn.setAttribute('aria-label',reelsStopped?'继续场景滚动':'暂停场景滚动');
  }
  new IntersectionObserver(([e])=>{reelsVisible=e.isIntersecting;updateReels();}).observe(gallery);
  one('#reel-pause').onclick=()=>{reelsStopped=!reelsStopped;updateReels();};
  function seekGallery(dir){
    reelsStopped=true;updateReels();
    if(reduce.matches){
      manualGroup=(manualGroup+dir+4)%4;
      tracks.forEach((track,i)=>{const width=track.querySelector('.rgroup').getBoundingClientRect().width / 4;track.style.animation='none';track.style.transform='translateX('+(-width*((i?3-manualGroup:manualGroup)))+'px)';});
      return;
    }
    tracks.forEach((track,i)=>{const animation=track.getAnimations()[0];if(!animation)return;const duration=i?72000:68000;let time=Number(animation.currentTime)||0;animation.currentTime=(time+duration+(i?-1:1)*dir*duration/4)%duration;});
  }
  one('#reel-next').onclick=()=>seekGallery(1); one('#reel-prev').onclick=()=>seekGallery(-1);
  gallery.addEventListener('focusin',e=>{focusWithin=Boolean(e.target.closest('.rtile'));updateReels();});
  gallery.addEventListener('focusout',e=>{focusWithin=Boolean(e.relatedTarget?.closest('.rtile'));updateReels();});
  document.addEventListener('visibilitychange',()=>{syncMotion();updateReels();});
  reduce.addEventListener('change',e=>{stopped=e.matches;reelsStopped=e.matches;tracks.forEach(track=>{track.style.removeProperty("animation");track.style.removeProperty("transform");});syncMotion();updateReels();});
  const steps = [["内容创作", "为新品备齐发布素材", "从一份产品资料生成图文、海报与短视频脚本，统一安排多账号发布时间。", "智能选题 · 内容创作 · 多账号排期", "maker", "radio", "上新海报", "素材与排期", ["图文笔记", "品牌海报", "短视频脚本"]], ["寻找客户", "找到有购买意向的人", "从公开评论识别问价与采购需求，通过达人合作、AI 搜索和广告触达潜在客户。", "评论找客 · 达人合作 · GEO / DSP", "tourism", "export", "目标市场", "线索渠道", ["公开评论", "达人合作", "搜索意向"]], ["接待咨询", "让客户问到具体答案", "基于产品知识库答复咨询，把需求和原始对话一起交给销售。", "知识库客服 · 需求归纳 · 销售交接", "interview", "radio", "产品资料", "接待流程", ["识别问题", "查询资料", "转交销售"]], ["持续经营", "约好下一次客户跟进", "记录每个商机的阶段和下一步动作，按客户分群安排回访和复购沟通。", "私域跟进 · 分群触达 · 复购经营", "workshop", "maker", "回访计划", "跟进计划", ["初次接洽", "方案确认", "复购回访"]]];
  function step(i){
    const s=steps[i];if(!s)return;
    all('[data-studio-item]').forEach((b,j)=>b.setAttribute('aria-expanded',String(j===i && location.hash==='#call-details')));
    all('[data-step]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
    one('#s-title').textContent=s[1];one('#s-desc').textContent=s[2];one('#s-meta').textContent=s[3];
    setStudioCut(i);
    one('#s-caption').textContent=s[7];all('#s-items span').forEach((n,j)=>n.textContent=s[8][j]);

  }
  all('[data-step]').forEach((b,i)=>b.onclick=()=>switchDetail(i));
  all('[data-gallery-step]').forEach(a=>a.onclick=()=>{if(a.dataset.galleryStep!=='')step(Number(a.dataset.galleryStep));});
  const catalog = new Map(all('[data-cut]', one('#scene-assets').content).map(item => [item.dataset.cut, item]));
  const holders = all('#home [data-cut]');
  const inView = new Map();
  const preferences = new WeakMap();
  const focusTile = new Map();
  const studioPlayer = one('.stage-photo');
  const stepCuts=['create','prospect','reply','follow'];
  const studioMedia=new Map(all('.cw-thumb img').map((img,i)=>[
    stepCuts[i],{movie:img.dataset.movie,cover:img.src,label:img.alt}
  ]));
  function setStudioCut(index) {
    const key=stepCuts[index];
    if (studioPlayer.dataset.cut !== key) {
      const video = one('video', studioPlayer);
      video.pause();
      video.removeAttribute('src');
      video.load();
      studioPlayer.classList.remove('playing');
      studioPlayer.dataset.cut = key;
      const item = studioMedia.get(key);
      const img = one('img', studioPlayer);
      img.src = item.cover;
      img.alt = item.label;
    }
    refreshCuts();
  }
  function syncCut(holder, running) {
    const video = one('video', holder);
    const item = catalog.get(holder.dataset.cut);
    const feature=holder===studioPlayer ? studioMedia.get(holder.dataset.cut) : null;
    if (!running) {
      if (!video.paused) video.pause();
    } else {
      if (!video.hasAttribute('src')) video.src = feature ? feature.movie : item.dataset.movie;
      if (video.paused) video.play().catch(() => {});
    }
    const btn = one('.cut-toggle', holder);
    if (btn) {
      btn.classList.toggle('is-active',running);
      btn.textContent = running ? 'Ⅱ' : '▷';
      btn.setAttribute('aria-label', (running ? '暂停' : '播放') + (feature ? feature.label : item.textContent));
    }
  }
  function refreshCuts() {
    const onPage = !document.hidden && !home.hidden && !film.open;
    const best = new Map();
    for (const holder of holders) {
      const ratio = inView.get(holder) || 0, rail = holder.closest('.rail');
      if (!rail || ratio < .42) continue;
      const priority = ratio + (focusTile.get(rail) === holder ? 2 : 0);
      if (!best.has(rail) || priority > best.get(rail).priority) best.set(rail,{holder,priority});
    }
    for (const holder of holders) {
      const rail = holder.closest('.rail');
      const wanted = preferences.get(holder) ?? (rail ? !reelsStopped : !reduce.matches);
      const running = onPage && wanted && (inView.get(holder) || 0) >= .3
        && (!rail || (best.get(rail)?.holder === holder && !reelsStopped && !gallery.inert));
      syncCut(holder, running);
    }
  }
  const watchCuts = new IntersectionObserver(entries => {
    for (const e of entries) inView.set(e.target, e.intersectionRatio);
    refreshCuts();
  }, {threshold:[0,.3,.42,.6,.85,1]});
  holders.forEach(holder => {
    const video = one('video', holder);
    const rail = holder.closest('.rail');
    video.addEventListener('playing', () => holder.classList.add('playing'));
    video.addEventListener('error', () => holder.classList.remove('playing'));
    const btn = one('.cut-toggle', holder);
    if (btn) btn.onclick = () => {
      preferences.set(holder, video.paused);
      if (holder.matches('.industry-card')) {
        manualCases.add(holder);
        clearTimeout(caseTimers.get(holder));
        holder.classList.add('watching');
      }
      refreshCuts();
    };
    if (rail) {
      const select = () => { focusTile.set(rail, holder); refreshCuts(); };
      const clear = () => { if (focusTile.get(rail)===holder) focusTile.delete(rail); refreshCuts(); };
      holder.addEventListener('pointerenter',select);
      holder.addEventListener('focus',select);
      holder.addEventListener('pointerleave',clear);
      holder.addEventListener('blur',clear);
    }
    watchCuts.observe(holder);
  });
  // The wide scene strips share the same space as the workbench cover.
  const moreSections=all('#call-details,#model-platform,#faq');
  const frame=one('.cw-cover'), workbench=one('.cw-workbench');
  const closeReels=one('#reel-close');
  function displayReels(open) {
    gallery.inert=!open;
    workbench.inert=open;
    workbench.setAttribute('aria-expanded',String(open));
    frame.classList.toggle('show-reels',open);
    refreshPreviews();
    updateReels();
    refreshCuts();
  }
  workbench.onclick=()=>{
    if(reduce.matches)reelsStopped=false;
    displayReels(true);
    closeReels.focus({preventScroll:true});
  };
  closeReels.onclick=()=>{
    displayReels(false);
    workbench.focus({preventScroll:true});
  };
  frame.addEventListener('keydown',event=>{
    if(event.key==='Escape' && !gallery.inert)closeReels.click();
  });
  film.addEventListener('toggle',updateReels);
  all('[data-studio-item]').forEach((button,i)=>{
    button.onclick=()=>{
      step(i);
      if(location.hash==='#call-details') one('#call-details').scrollIntoView();
      else location.hash='call-details';
    };
  });
  const manualCases=new WeakSet(), caseTimers=new Map();
  const pointer=matchMedia('(hover:hover) and (pointer:fine)');
  const cases=all('.industry-card[data-cut]');
  const caseObserver=new IntersectionObserver(entries=>{
    for (const e of entries) {
      const holder=e.target;
      if(manualCases.has(holder) || reduce.matches)continue;
      clearTimeout(caseTimers.get(holder));
      if (e.intersectionRatio>=.4 && !holder.classList.contains('watching')) {
        caseTimers.set(holder,setTimeout(()=>{
          holder.classList.add('watching');
          preferences.set(holder,true);
          refreshCuts();
        },2400));
      }else if(!e.isIntersecting){
        holder.classList.remove('watching');
        preferences.set(holder,false);
        refreshCuts();
      }
    }
  },{threshold:[0,.4]});
  function setCaseMotion(){
    caseObserver.disconnect();
    for(const holder of cases){
      clearTimeout(caseTimers.get(holder));
      manualCases.delete(holder);
      holder.classList.remove('watching');
      preferences.set(holder,false);
      if (!pointer.matches && ['travel','abroad'].includes(holder.dataset.cut))caseObserver.observe(holder);
    }
    refreshCuts();
  }
  setCaseMotion();
  pointer.addEventListener('change',setCaseMotion);
  reduce.addEventListener('change',()=>{
    holders.forEach(holder=>preferences.delete(holder));
    setCaseMotion();
  });
  document.addEventListener('visibilitychange', refreshCuts);
  one('#reel-pause').addEventListener('click', refreshCuts);
  film.addEventListener('close',refreshCuts);
  film.addEventListener('toggle',refreshCuts);
  reduce.addEventListener('change', refreshCuts);
  window.addEventListener('hashchange', () => requestAnimationFrame(refreshCuts));

  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let fallback = {};
  function get(key,def) { try {const s=localStorage.getItem('pw2-'+key);return s===null ? (fallback[key]??def) : JSON.parse(s);}catch{return fallback[key]??def;} }
  function set(key,value) {fallback[key]=value;try{localStorage.setItem('pw2-'+key,JSON.stringify(value));}catch{/* Storage can be unavailable in private windows. */} }
  const link=(href,label)=>'<a class="action black" href="'+href+'">'+label+'</a>';
  const panel=(title,body)=>'<article class="panel"><h2>'+title+'</h2>'+body+'</article>';
  const heading=(title,desc)=>'<h1>'+title+'</h1><p>'+desc+'</p>';
  const list=items=>'<ul>'+items.map(i=>'<li>'+escape(i)+'</li>').join('')+'</ul>';
  const briefList=()=>get('briefs',[]).map(b=>panel(escape(b.name),'<p>'+escape(b.goal)+'</p><p>'+escape(b.advice)+'</p>')).join('');
  function renderRoute(id) {
    switch(id) {
      case 'diagnosis': case 'trial': return heading(id==='trial'?'试用 AI 产品':'业务需求诊断','填写一个具体业务目标，生成可以继续完善的项目简报。')+'<form id="brief" class="panel"><label>项目名称<input name="name" required maxlength="80"></label><label>业务方向<select name="kind"><option>内容营销与获客</option><option>模型接入与开发</option><option>行业定制</option></select></label><label>希望解决什么问题？<textarea name="goal" required maxlength="1500"></textarea></label><button class="action black">生成项目简报</button></form>';
      case 'workbench':return heading('工作台','管理本机保存的项目简报。') +link('#diagnosis','新建项目简报')+link('#workbench/upload','提交能力包')+(briefList()||panel('默认项目','<p>还没有项目简报。可以从一个近期想解决的业务问题开始。</p>'));
      case 'download':return heading('下载 CallWan','在 CallWan 官方下载页选择适合操作系统的客户端。')+link('https://www.callwan.cn/download','打开官方下载页 ↗');
      case 'model-access':return heading('接入 MaaSWan','在模型平台创建 API Key，通过兼容 OpenAI 的接口调用模型。')+panel('支持的模型','<div>'+one('.hero-logos').innerHTML+'</div>')+panel('接入步骤',list(['在模型平台创建 API Key，并设置额度。','在开发工具中配置平台提供的 base_url 与模型标识。','发起首次请求，在用量明细中核对 Token 和费用。'])+link('https://www.maaswan.cn/','进入 MaaSWan ↗'));
      case 'workbench/upload':return uploadKit();
      case 'community':return heading('社区','分享企业 AI 的使用经验与业务问题。')+'<form id="post" class="panel"><label>写下你的想法<textarea name="message" maxlength="2000" required></textarea></label><button class="action black">保存帖子草稿</button></form>'+get('posts',[]).map(msg=>panel('我的草稿','<p>'+escape(msg)+'</p>')).join('');
      case 'account':return heading('登录 / 注册','选择你要使用的产品账户。')+panel('CallWan','<p>使用营销工作台、管理客户和内容项目。</p>'+link('https://www.callwan.cn/','打开 CallWan ↗'))+panel('MaaSWan','<p>使用模型账户管理 API Key、额度与费用。</p>'+link('https://www.maaswan.cn/','打开 MaaSWan ↗'));
      case 'feedback':return heading('问题反馈','记录问题和复现步骤，可将内容复制给产品支持。')+'<form id="feedback-form" class="panel"><label>问题描述<textarea name="note" required maxlength="3000">'+escape(get('feedback',''))+'</textarea></label><button class="action black">保存反馈草稿</button><p role="status"></p></form>';
      case 'tourism':case 'export':{const travel=id==='tourism';return heading(travel?'CallWan 文旅版':'CallWan 出海版',travel?'为目的地和旅行产品设计内容与导览。':'围绕目标市场组织多语种营销与采购线索。')+'<img style="width:100%;height:290px;object-fit:cover;border-radius:8px;margin-top:22px" src="'+(travel?asset('tourism.webp'):asset('export.webp'))+'" alt="">'+panel(travel?'目的地营销':'海外获客',list(travel?['行程规划与内容创作','3D 场景导览','景点内容分发与咨询接待']:['研究目标国家与客户群体','生成面向当地市场的营销内容','管理询盘、客户与跟进计划'])+link('#diagnosis','梳理行业需求'));}
      case 'about':return heading('关于 PolaWan','PolaWan 面向企业与开发者，提供 AI 产品、模型接入和业务场景服务。')+panel('产品与服务','<p>CallWan 服务企业营销，MaaSWan 提供统一模型调用与用量管理。</p>'+link('#studio','查看 CallWan')+link('#model-platform','查看 MaaSWan'));
      default:return null;
    }
  }
  // Each section plays on first exposure. A direct link can skip any number of sections.
  const effects = {
    focus: [{opacity:0,filter:'blur(20px)'}, {opacity:1,filter:'blur(0px)'}],
    up: [{opacity:0,transform:'translateY(48px)'}, {opacity:1,transform:'translateY(0)'}],
    zoom: [
      {offset:0,opacity:0,transform:'scale(.5)'},
      {offset:.43,opacity:1,transform:'scale(1.04)'},
      {offset:.71,opacity:1,transform:'scale(.97)'},
      {offset:1,opacity:1,transform:'scale(1)'}
    ]
  };
  const activeEntries=new Set();
  function enter(el,kind,delay=0,duration=kind==='zoom'?700:300) {
    if (reduce.matches || !el.animate) return;
    const animation=el.animate(effects[kind],{duration,delay,fill:'backwards',easing:'linear'});
    activeEntries.add(animation);
    const clear=()=>activeEntries.delete(animation);
    animation.onfinish=animation.oncancel=clear;
    return animation;
  }

  // Preserve original line breaks, nested spans, Chinese punctuation and accessible names.
  function titleIn(heading) {
    if (reduce.matches || !heading.animate) return;
    const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
    const parts=[];
    while (walker.nextNode()) parts.push(walker.currentNode);
    const [duration,stagger] = ({
      'cw-title':[89,56.25], 'industry-title':[89,56.25],
      'pw-cloud-title':[72,52], 'pw-app-title':[85,55.4]
    })[heading.id] || (heading.closest('.closing-copy') ? [98,58.4] : [300,40]);
    let order=0;
    for (const original of parts) {
      if (!original.data) continue;
      const run=document.createElement('span');
      run.className='letter-run';
      const chars=Array.from(original.data,c=>{
        const letter=document.createElement('i');
        letter.textContent=c;
        run.append(letter);
        return letter;
      });
      original.replaceWith(run);
      let last;
      for (const letter of chars) last=enter(letter,'focus',stagger*order++,duration);
      const finish=()=>run.replaceWith(original);
      last.finished.then(finish,finish);
    }
  }

  const entries = new Map();
  const observer=new IntersectionObserver(events=>{
    for (const entry of events) if(entry.isIntersecting) expose(entry.target);
  },{rootMargin:'0px 0px -96px 0px'});
  function expose(el,immediate=false) {
    const show=entries.get(el);
    if(!show)return;
    entries.delete(el);
    observer.unobserve(el);
    el.classList.remove('await-entry');
    if(!immediate && !reduce.matches) show();
  }
  function once(el,show) {
    if(!el || reduce.matches || !el.animate)return;
    entries.set(el,show);
    el.classList.add('await-entry');
    observer.observe(el);
  }
  function reveal(selector,kind='up',delay=0) {
    all(selector).forEach(el=>once(el,()=>enter(el,kind,delay)));
  }
  function revealTitle(selector) {
    all(selector).forEach(el=>once(el,()=>titleIn(el)));
  }
  // A slow scroll reveals each row as it arrives. A fast scroll preserves the sequence.
  function sequence(selector,kind,interval,delay=0) {
    let next=0;
    all(selector).forEach(el=>once(el,()=>{
      const now=performance.now();
      const start=Math.max(now+delay,next);
      next=start+interval;
      enter(el,kind,start-now);
    }));
  }
  // Start each section’s timeline on entry. A direct link never waits for earlier sections.
  function prepareHome() {
    revealTitle('#cw-title, #industry-title, #pw-cloud-title, #pw-app-title, .closing-copy h2');
    reveal('.cw-lead>p','focus',360);
    reveal('.cw-lead>.cw-actions','focus',700);
    reveal('.cw-cover','up',560);
    sequence('[data-studio-item]','up',400,400);
    sequence('.industry-grid>.industry-card','zoom',100,400);
    reveal('.pw-cloud-cta','focus',600);
    reveal('.pw-cloud-grid>.pw-cloud-panel, .pw-cloud-features>a','up',400);
    sequence('.pw-app-grid>.appcard','zoom',100,350);
    reveal('.closing-copy p','focus',400);
    reveal('.closing-copy .cw-actions','focus',700);
    reveal('.closing-sky>.valley','up',600);
    reveal('.footgrid');
    revealTitle('#call-details h2, #faq h2');
    reveal('#call-details .showcase, #model-platform, #faq details');
  }
  function showInside(){
    const title=one('h1',content);
    if(title)titleIn(title);
    const caption=one(':scope>p',content);
    if(caption)enter(caption,'focus',200);
    all(':scope>.panel,:scope>.action',content).forEach((el,i)=>enter(el,'up',Math.min(i+1,5)*100));
  }
  document.addEventListener('focusin',e=>{
    const pending=e.target.closest('.await-entry');
    if(pending)expose(pending,true);
  });
  reduce.addEventListener('change',()=>{
    if(!reduce.matches)return;
    for(const el of entries.keys())expose(el,true);
    for(const animation of activeEntries)animation.finish();
  });

  document.addEventListener('pointermove',event=>{
    if(!pointer.matches||reduce.matches)return;
    const button=event.target.closest('.cw-actions a:first-child,.pw-cloud-cta,.inside-wrap .action,.ep-primary');
    if(!button)return;
    const rect=button.getBoundingClientRect();
    button.style.setProperty('--mx',event.clientX-rect.left+'px');
    button.style.setProperty('--my',event.clientY-rect.top+'px');
  },{passive:true});


  // In a two-column view the workbench and the four feature films share one screen.
  function installPreviews() {
    const rows=all('[data-studio-item]');
    const inline=matchMedia('(max-width:1000px)');
    const previews=new Map(), ratios=new Map();
    let current=null, hovered=null, focused=null;

    function preview(trigger,src,poster) {
      const video=document.createElement('video');
      video.className='cw-preview';
      video.setAttribute('aria-hidden','true');
      video.preload='none';
      video.muted=video.defaultMuted=video.playsInline=video.loop=true;
      video.dataset.previewPoster=poster;
      video.src=src;
      video.addEventListener('error',refresh);
      previews.set(trigger,video);
    }
    function select(target) {
      if(current===target)return;
      if(current) {
        current.classList.remove('previewing');
        const old=previews.get(current);
        old.classList.remove('is-playing');
        old.pause();
      }
      current=target;
      if(!target)return;
      target.classList.add('previewing');
      const clip=previews.get(target);
      if(!clip.hasAttribute('poster'))clip.poster=clip.dataset.previewPoster;
      clip.classList.add('is-playing');
      // Return to the point where the poster was interrupted. Each feature starts fresh.
      if(target!==frame && clip.readyState>=1)clip.currentTime=0;
      if(!reduce.matches)play(clip);
    }
    function refresh() {
      if(document.hidden || home.hidden || film.open || !gallery.inert)return select(null);
      const explicit=hovered||focused;
      if(explicit && ratios.get(explicit)>0 && (inline.matches || ratios.get(frame)>0) && !previews.get(explicit).error)
        return select(explicit);
      if(reduce.matches)return select(null);
      if(ratios.get(frame)>=.2 && !previews.get(frame).error)return select(frame);
      // On touch phones, follow the nearest visible thumbnail once the big card leaves.
      let best=null;
      if(inline.matches && !pointer.matches) {
        let nearest=Infinity;
        for(const row of rows) {
          if(!(ratios.get(row)>=.6) || previews.get(row).error)continue;
          const rect=row.getBoundingClientRect();
          const distance=Math.abs(rect.top+rect.height/2-innerHeight/2);
          if(distance<nearest){best=row;nearest=distance}
        }
      }
      select(best);
    }
    preview(frame,asset('poster-hover.mp4'),one('.cw-workbench img',frame).src);
    rows.forEach((row,i)=>{
      const media=studioMedia.get(stepCuts[i]);
      preview(row,media.movie,media.cover);
      row.addEventListener('pointerenter',event=>{
        if(!pointer.matches || event.pointerType==='touch')return;
        hovered=row;
        if(!inline.matches && !gallery.inert)displayReels(false);
        refresh();
      });
      row.addEventListener('pointerleave',()=>{
        if(hovered===row){hovered=null;refresh();}
      });
      row.addEventListener('focus',()=>{
        if(!row.matches(':focus-visible'))return;
        focused=row;
        if(!inline.matches && !gallery.inert)displayReels(false);
        refresh();
      });
      row.addEventListener('blur',()=>{
        if(focused===row){focused=null;refresh();}
      });
    });
    function place() {
      select(null);
      for(const [trigger,video] of previews) {
        if(inline.matches && trigger!==frame)one('.cw-thumb',trigger).append(video);
        else frame.insertBefore(video,gallery);
      }
      refresh();
    }
    place();
    inline.addEventListener('change',place);
    const visibility=new IntersectionObserver(changes=>{
      for(const entry of changes) {
        ratios.set(entry.target,entry.intersectionRatio);
        if(!entry.isIntersecting && hovered===entry.target)hovered=null;
      }
      refresh();
    },{threshold:[0,.2,.4,.6,.72,.85,.94,1]});
    for(const trigger of previews.keys())visibility.observe(trigger);
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('pageshow',refresh);
    window.addEventListener('hashchange',()=>{hovered=null;refresh();});
    film.addEventListener('toggle',refresh);
    pointer.addEventListener('change',()=>{hovered=null;refresh();});
    reduce.addEventListener('change',()=>{select(null);refresh();});
    return refresh;
  }

  // Keep track of the latest selection if the user switches tabs during the crossfade.
  let switchId=0, tabMotion;
  const detailPane=one('#call-details .showcase');
  function switchDetail(i) {
    const turn=++switchId;
    const startOpacity=getComputedStyle(detailPane).opacity;
    tabMotion?.cancel();
    const pressed=one('[data-step][aria-pressed="true"]');
    if(reduce.matches||!detailPane.animate||one('#call-details').hidden) {
      step(i);return;
    }
    if(pressed?.dataset.step===String(i)) {step(i);return}
    all('[data-step]').forEach((button,j)=>button.setAttribute('aria-pressed',String(j===i)));
    tabMotion=detailPane.animate([{opacity:startOpacity},{opacity:0}],{duration:300,easing:'ease-out'});
    tabMotion.onfinish=()=>{
      if(turn!==switchId || one('#call-details').hidden)return;
      step(i);
      if(!reduce.matches)tabMotion=detailPane.animate([
        {opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}
      ],{duration:300,easing:'ease-in-out'});
    };
  }

  // Native disclosure semantics stay intact, including keyboard toggling.
  for(const box of all('#faq details, #model-platform details')){
    const label=one('summary',box);
    let run,expanding=false;
    label.addEventListener('click',event=>{
      if(reduce.matches||!box.animate)return;
      event.preventDefault();
      const h=box.getBoundingClientRect().height;
      expanding=run?!expanding:!box.open;
      if(run)run.cancel();
      box.open=false;
      const small=box.offsetHeight;
      box.open=true;
      const large=box.offsetHeight;
      box.style.overflow='hidden';
      run=box.animate([{height:h+'px'},{height:(expanding?large:small)+'px'}],{duration:300,easing:'ease'});
      if(expanding)enter(one('p',box),'focus');
      run.onfinish=()=>{
        box.open=expanding;box.style.removeProperty('overflow');run=null;
      };
    });
  }


  // Developer ecosystem. Hash aliases keep prototype links and browser history usable.
  const ecosystem=one('#ecosystem');
  const epHero=one('.ep-film video',ecosystem);
  let heroVisible=false;
  function epMotion(){
    if(!ecosystem.hidden && !document.hidden && !reduce.matches && heroVisible){
      if(!epHero.hasAttribute('src'))epHero.src=epHero.dataset.epFilm;
      play(epHero);
    }else if(!epHero.paused)epHero.pause();
  }
  epHero.addEventListener('playing',()=>epHero.classList.add('ep-playing'));
  epHero.addEventListener('error',()=>epHero.classList.remove('ep-playing'));
  const epObserver=new IntersectionObserver(entries=>{
    heroVisible=entries[entries.length-1].isIntersecting;
    epMotion();
  },{threshold:.01});
  epObserver.observe(one('.ep-film',ecosystem));
  document.addEventListener('visibilitychange',epMotion);
  reduce.addEventListener('change',epMotion);
  const panorama=one('.ep-hero',ecosystem);
  panorama.classList.toggle('cinema',new URLSearchParams(location.search).get('style')==='cinema'||location.pathname.endsWith('/cinema.html'));
  // Echo only the colours behind the product sequence, so its own type can stay legible.
  const ambient=document.createElement('canvas');
  ambient.width=72;ambient.height=30;
  const paint=ambient.getContext('2d');
  const wideHero=matchMedia('(min-width:731px)');
  one('.ep-film',ecosystem).prepend(ambient);
  function frameFilm(){
    const t=epHero.currentTime;
    const ui=t<20.04;
    panorama.classList.toggle('framed',ui);
    if(ui&&wideHero.matches&&paint&&epHero.readyState>=2){
      paint.drawImage(epHero,0,0,ambient.width,ambient.height);
    }
  }
  // Match the soft background to the cover while the video buffers.
  const epPoster=one('.ep-scene img',ecosystem);
  function paintCover(){
    if(paint && epPoster.naturalWidth && epHero.readyState<2)
      paint.drawImage(epPoster,0,0,ambient.width,ambient.height);
  }
  if(epPoster.complete)paintCover();
  else epPoster.addEventListener('load',paintCover,{once:true});
  epHero.addEventListener('loadeddata',frameFilm);
  epHero.addEventListener('timeupdate',frameFilm);
  epHero.addEventListener('seeked',frameFilm);
  wideHero.addEventListener('change',frameFilm);
  // One continuous film, with the four cue points just above the feature strip.
  const epChapters=all('.ep-chapters button',ecosystem);
  const epCuts=epChapters.map(button=>Number(button.dataset.start));
  let currentCut=0;
  function markChapter(index){
    if(currentCut===index)return;
    currentCut=index;
    epChapters.forEach((btn,i)=>{
      if(i===index)btn.setAttribute('aria-current','true');
      else btn.removeAttribute('aria-current');
    });
  }
  epHero.addEventListener('timeupdate',()=>{
    const next=epCuts.reduce((active,when,i)=>epHero.currentTime+.03>=when?i:active,0);
    markChapter(next);
  });
  epChapters.forEach((btn,i)=>btn.addEventListener('click',()=>{
    if(reduce.matches)return;
    if(!epHero.hasAttribute('src'))epHero.src=epHero.dataset.epFilm;
    markChapter(i);
    epHero.currentTime=epCuts[i];
    epMotion();
  }));
  epHero.addEventListener('error',()=>{one('.ep-chapters',ecosystem).hidden=true});

  let inviteCode='';
  all('[data-ep-invite]').forEach(button=>button.onclick=()=>{
    if(!inviteCode)inviteCode='CW-'+Array.from(crypto.getRandomValues(new Uint8Array(4)),b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
    const box=one('.ep-code',button.closest('article'));
    box.hidden=false;one('output',box).textContent=inviteCode;
    box.scrollIntoView({block:'nearest'});
  });
  all('[data-ep-copy]').forEach(btn=>btn.onclick=async()=>{
    const range=document.createRange(),sel=getSelection();
    range.selectNodeContents(one('output',btn.parentElement));
    sel.removeAllRanges();sel.addRange(range);
    try{
      if(navigator.clipboard)await navigator.clipboard.writeText(inviteCode);
      else if(!document.execCommand('copy'))throw Error('manual copy');
      btn.textContent='已复制';sel.removeAllRanges();
    }catch{btn.textContent='已选中，请复制'}
    setTimeout(()=>{btn.textContent='复制'},2500);
  });
  revealTitle('.ep-center h2');
  reveal('.ep-intro h1','focus');
  reveal('.ep-intro p','up',100);
  reveal('.ep-intro .ep-actions','up',200);
  sequence('.ep-shot','up',100);
  reveal('[data-ep-row]','up');
  reveal('.ep-plans, .ep-road, .ep-help','up');
  let clearRule;
  {
    const cards=all('.ep-rule',ecosystem);
    let selected=null;
    const show=active=>cards.forEach(card=>{
      card.classList.toggle('on',card===active);
      one('.ep-activate',card).setAttribute('aria-pressed', String(card===selected));
    });
    const reset=()=>{selected=null;show(null)};
    clearRule=reset;
    cards.forEach(card=>{
      const trigger=one('.ep-activate',card);
      card.addEventListener('pointerenter',e=>{
        if(e.pointerType!=='mouse')return;
        if(selected!==card)selected=null;
        show(card);
      });
      card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')reset()});
      trigger.addEventListener('focus',()=>{if(trigger.matches(':focus-visible'))show(card)});
      trigger.addEventListener('blur',()=>{if(!card.matches(':hover'))reset()});
      card.addEventListener('click',()=>{
        selected=selected===card?null:card;
        show(selected);
      });
    });
    document.addEventListener('pointerdown',e=>{if(selected&&!e.target.closest('.ep-rule'))reset()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')reset()});
    window.addEventListener('hashchange',reset);
  }

  // Let the two rule links open the correct group, including direct bookmarks.
  const partnerTabs=one('.ep-partner-tabs',ecosystem);
  const partnerChoices=all('[role="tab"]',partnerTabs);
  const partnerPanels=partnerChoices.map(tab=>document.getElementById(tab.getAttribute('aria-controls')));
  const billing=one('#ep-rights',ecosystem);
  function selectPartner(role,fromTab=false){
    if(partnerTabs.dataset.active===role)return;
    clearRule();
    partnerTabs.dataset.active=role;
    partnerChoices.forEach((tab,i)=>{
      const active=tab.dataset.partner===role;
      tab.setAttribute('aria-selected',String(active));
      tab.tabIndex=active?0:-1;
      const panel=partnerPanels[i];
      panel.setAttribute('aria-hidden',String(!active));
      panel.toggleAttribute('inert',!active);
    });
    if(fromTab&&/^#ep-(dev|dis|rights)$/.test(location.hash)){
      history.replaceState(history.state,'','#ep-'+role);
    }
  }
  partnerChoices.forEach((tab,i)=>{
    tab.addEventListener('click',()=>selectPartner(tab.dataset.partner,true));
    tab.addEventListener('keydown',e=>{
      if(e.altKey||e.metaKey||e.ctrlKey)return;
      const j={ArrowLeft:(i+partnerChoices.length-1)%partnerChoices.length,ArrowRight:(i+1)%partnerChoices.length,Home:0,End:partnerChoices.length-1}[e.key];
      if(j===undefined)return;
      e.preventDefault();
      selectPartner(partnerChoices[j].dataset.partner,true);
      partnerChoices[j].focus({preventScroll:true});
    });
  });
  function scrollToBilling(id){
    selectPartner(id==='ep-dis'?'dis':'dev');
    billing.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'start'});
  }
  all('[data-ep-rule],.ep-shot[href="#ep-rights"]',ecosystem).forEach(link=>{
    link.addEventListener('click',e=>{
      if(e.ctrlKey||e.altKey||e.shiftKey||e.metaKey||e.defaultPrevented)return;
      if(link.hash===location.hash){
        e.preventDefault();
        scrollToBilling(link.hash.slice(1));
      }
    });
  });

  function uploadKit(){
    const draft=get('capability',{}),options=['Skill','Agent','连接器','API','代码包'];
    return '<div class="ep-upload"><a class="back" href="#ep-types">← 开发者生态</a><h1>提交能力包</h1><p>填写能力说明，选择需要接入的文件。提交审核前，请先完成身份认证。</p>'+
      '<form id="ep-upload"><label>能力名称<input name="name" required maxlength="60" value="'+escape(draft.name||'')+'" placeholder="例如，门店智能客服"></label>'+
      '<label>能力类型<select name="type">'+options.map(t=>'<option'+(draft.type===t?' selected':'')+'>'+t+'</option>').join('')+'</select></label>'+
      '<label>使用场景<textarea name="description" required maxlength="1000" rows="4" placeholder="说明解决的问题、输入条件和预期结果">'+escape(draft.description||'')+'</textarea></label>'+
      '<label>能力包文件<input type="file" name="kit" accept=".zip,.json,.yaml,.yml,.md"></label>'+
      '<button class="ep-primary" type="submit">保存草稿</button><output role="status"></output></form></div>';
  }
  content.addEventListener('submit',e=>{
    if(e.target.id!=='ep-upload')return;
    e.preventDefault();
    const d=new FormData(e.target);
    set('capability',{name:d.get('name'),type:d.get('type'),description:d.get('description')});
    one('output',e.target).textContent='已保存能力说明。文件尚未上传，重新打开时需再次选择。';
  });

;(() => {
  const help = document.querySelector('#ecosystem #ep-help');
  if (!help) return;
  const field = help.querySelector('#epQ');
  const output = help.querySelector('#epQOut');
  const directory = [
    ['@知行智能', '开发者伙伴', '智能客服', '私有化部署 AI 接待 Agent AI 互动游戏工坊 园区企业服务台'],
    ['@声智', '开发者伙伴', '语音转写 · 会议纪要', '方言 AI 漫剧工场 门店营销工作台'],
    ['@法务精灵', '开发者伙伴', '合同审查', '合同风险审查 园区企业服务台 AI 漫剧工场'],
    ['林一', '开发者伙伴', '独立开发者 · 文案生成', '卖点提炼 海报文案 门店营销工作台'],
    ['周衡', '开发者伙伴', '软件服务商 · 门店接待', '门店预约接待 AI 接待 Agent'],
    ['阿哲', '开发者伙伴', 'AI 产品团队 · 票据识别', '发票识别 报销录入 企业直连 API 调用'],
    ['林蔚', '开发者伙伴', '行业顾问 · 资质初审', '企业资质初审 园区企业服务台'],
    ['某产业园区运营方', '分销伙伴', '园区服务商', '园区服务台 CallWan 服务入口 推荐企业客户'],
    ['李雯', '分销伙伴', '营销顾问', 'CallWan AI 营销需求 企业'],
    ['某企业服务渠道商', '分销伙伴', '渠道商', '企业客户 CallWan 新购 续费']
  ];
  const normalize = str => str.normalize('NFKC').toLowerCase().replace(/[@\s·]/g, '');
  function lookup() {
    const query = normalize(field.value);
    if (!query) {
      output.textContent = '请输入伙伴名称或服务内容。';
      field.focus();
      return;
    }
    const matches = directory.filter(row => row.some(value => normalize(value).includes(query)));
    output.textContent = matches.length ? '找到 ' + matches.length + ' 位合作伙伴' : '未找到匹配的伙伴，请换个关键词再试。';
    if (matches.length) {
      const list = document.createElement('ul');
      for (const [name, type, service] of matches) {
        const item = document.createElement('li');
        const title = document.createElement('strong');
        title.textContent = name;
        item.append(title, type + ' · ' + service);
        list.append(item);
      }
      output.append(list);
    }
    const note = document.createElement('small');
    note.textContent = '伙伴信息及在售服务以平台正式发布为准。';
    output.append(note);
  }
  help.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    lookup();
  });
  field.addEventListener('input', () => output.replaceChildren());
  help.querySelectorAll('[data-ep-q]').forEach(button => {
    button.addEventListener('click', () => {
      field.value = button.dataset.epQ;
      lookup();
    });
  });
})();

  const refreshPreviews=installPreviews();
  prepareHome();

  function showRoute() {
    ++switchId;
    const route=location.hash.slice(1).replace(/^[/]/,'')||'top';
    const id=route==='developers'?'ecosystem':route;
    const epPage=id==='ecosystem'||(id.startsWith('ep-')&&ecosystem.contains(document.getElementById(id)));
    const html=renderRoute(id);
    const internal=html!==null;
    home.hidden=internal||epPage;inside.hidden=!internal;ecosystem.hidden=!epPage;
    one('#inside>.inside-wrap>.back').hidden=id==='workbench/upload';
    if(!epPage)epMotion();
    for (const section of moreSections) section.hidden = id !== section.id;
    all('[data-studio-item]').forEach((b,i) => b.setAttribute('aria-expanded',String(id==='call-details' && one('[data-step="'+i+'"]')?.getAttribute('aria-pressed')==='true')));
    const mainRoute=epPage||id==='workbench/upload'?'#ecosystem':internal ? '#'+id : '#top';
    all('.navin nav a').forEach(a=>{
      if(a.hash===mainRoute)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    if(internal){content.innerHTML=html;window.scrollTo(0,0);showInside();}
    else if(epPage){
      document.title='开发者生态 · PolaWan';
      if(id==='ecosystem')window.scrollTo(0,0);
      else if(id==='ep-dev'||id==='ep-dis'||id==='ep-rights')scrollToBilling(id);
      else document.getElementById(id).scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
      epMotion();
    }
    else{const target=document.getElementById(id);if(id==='top'||!target)window.scrollTo(0,0);else requestAnimationFrame(()=>target.scrollIntoView());}
    refreshCuts();if(!epPage)document.title=internal?one('h1',content).textContent+' · PolaWan':'PolaWan 官网 2.0';syncMotion();updateReels();
  }
  content.addEventListener('submit',e=>{
    e.preventDefault();const form=e.target,d=new FormData(form);
    if(form.id==='brief'){
      const name=String(d.get('name')).trim(),goal=String(d.get('goal')).trim();if(!name||!goal)return;
      const advice={'内容营销与获客':'下一步：整理目标客群、产品资料和现有获客渠道。','模型接入与开发':'下一步：确定模型系列、预计调用量与接入方式。','行业定制':'下一步：确认现有系统、业务流程与验收条件。'}[d.get('kind')];
      set('briefs',[{name,goal,advice},...get('briefs',[])]);location.hash='workbench';
    }else if(form.id==='post'){const msg=String(d.get('message')).trim();if(msg){set('posts',[msg,...get('posts',[])]);showRoute();}}
    else if(form.id==='feedback-form'){set('feedback',String(d.get('note')).trim());one('[role=status]',form).textContent='反馈草稿已保存在本机。';}
  });
  window.addEventListener('hashchange',showRoute);showRoute();
})();
