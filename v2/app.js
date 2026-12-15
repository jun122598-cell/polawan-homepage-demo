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
      case 'workbench':return heading('工作台','管理本机保存的项目简报。')+link('#diagnosis','新建项目简报')+(briefList()||panel('默认项目','<p>还没有项目简报。可以从一个近期想解决的业务问题开始。</p>'));
      case 'download':return heading('下载 CallWan','在 CallWan 官方下载页选择适合操作系统的客户端。')+link('https://www.callwan.cn/download','打开官方下载页 ↗');
      case 'model-access':return heading('接入 MaaSWan','在模型平台创建 API Key，通过兼容 OpenAI 的接口调用模型。')+panel('支持的模型','<div>'+one('.hero-logos').innerHTML+'</div>')+panel('接入步骤',list(['在模型平台创建 API Key，并设置额度。','在开发工具中配置平台提供的 base_url 与模型标识。','发起首次请求，在用量明细中核对 Token 和费用。'])+link('https://www.maaswan.cn/','进入 MaaSWan ↗'));
      case 'ecosystem':return heading('开发者生态','为模型接入、业务开发和项目交付寻找合适的入口。')+panel('模型与开发工具','<p>统一模型接口可接入 SDK、LangChain、Dify 与 Cursor。</p>'+link('#model-access','查看模型接入'))+panel('业务合作','<p>梳理业务流程、现有系统和技术要求，形成可讨论的实施范围。</p>'+link('#diagnosis','创建需求简报'));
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
  function enter(el,kind,delay=0) {
    if (reduce.matches || !el.animate) return;
    const animation=el.animate(effects[kind],{duration:kind==='zoom'?700:300,delay,fill:'backwards',easing:'linear'});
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
      for (const letter of chars) last=enter(letter,'focus',40*order++);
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
  function sequence(selector,kind,interval) {
    let next=0;
    all(selector).forEach(el=>once(el,()=>{
      const now=performance.now();
      const start=Math.max(now,next);
      next=start+interval;
      enter(el,kind,start-now);
    }));
  }
  function zoomCards(parent,selector) {
    const cards=all(selector,parent);
    cards.forEach((card,index)=>once(card,()=>{
      // Read the current track count on entry so a resize never mixes rows.
      const cols=getComputedStyle(parent).gridTemplateColumns.trim().split(/\s+/).length;
      const start=index-index%cols;
      const row=cards.slice(start,start+cols);
      const middle=(row.length-1)/2;
      const order=row.map((_,i)=>i).sort((a,b)=>Math.abs(a-middle)-Math.abs(b-middle));
      order.forEach((i,rank)=>{
        const el=row[i];
        if(el!==card && !entries.has(el))return;
        expose(el,true);
        enter(el,'zoom',rank*100);
      });
    }));
  }
  function prepareHome() {
    revealTitle('#cw-title, #industry-title, #pw-cloud-title, #pw-app-title, .closing-copy h2');
    reveal('.cw-lead>p','focus',400);
    reveal('.cw-lead>.cw-actions','focus',700);
    reveal('.cw-cover');
    sequence('[data-studio-item]','up',180);
    zoomCards(one('.industry-grid'),'.industry-card');
    reveal('.pw-cloud-cta','focus',200);
    sequence('.pw-cloud-grid>.pw-cloud-panel, .pw-cloud-features>a','up',100);
    zoomCards(one('.pw-app-grid'),'.appcard');
    reveal('.closing-copy p','focus',400);
    reveal('.closing-copy .cw-actions','focus',600);
    reveal('.closing-sky>img','up',800);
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
    const button=event.target.closest('.cw-actions a:first-child,.pw-cloud-cta,.inside-wrap .action');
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
      video.poster=poster;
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


  const refreshPreviews=installPreviews();
  prepareHome();

  function showRoute() {
    ++switchId;
    const id=location.hash.slice(1)||'top',html=renderRoute(id);
    const internal=html!==null;
    home.hidden=internal;inside.hidden=!internal;
    for (const section of moreSections) section.hidden = id !== section.id;
    all('[data-studio-item]').forEach((b,i) => b.setAttribute('aria-expanded',String(id==='call-details' && one('[data-step="'+i+'"]')?.getAttribute('aria-pressed')==='true')));
    const mainRoute=internal ? '#'+id : '#top';
    all('.navin nav a').forEach(a=>{
      if(a.hash===mainRoute)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    if(internal){content.innerHTML=html;window.scrollTo(0,0);showInside();}
    else{const target=document.getElementById(id);if(id==='top'||!target)window.scrollTo(0,0);else requestAnimationFrame(()=>target.scrollIntoView());}
    refreshCuts();document.title=internal?one('h1',content).textContent+' · PolaWan':'PolaWan 官网 2.0';syncMotion();updateReels();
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
