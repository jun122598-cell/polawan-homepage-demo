/* One shared header, account link and footer. */
(() => {
  const header = document.createElement('header');
  header.className = 'nav';
  header.innerHTML = `<div class="navin">
    <a class="brand" href="#top" aria-label="PolaWan 首页"><img src="./assets/fig-imgPolaWan.svg" alt="PolaWan"></a>
    <nav aria-label="主导航"><a href="#top">首页</a><a href="#ecosystem">开发者生态</a><a href="#community">社区</a></nav>
    <div class="userlinks"><div class="search" role="search" hidden><button class="qs-submit" type="button" aria-label="搜索"><i data-icon="search"></i></button>
    <input type="search" role="combobox" aria-autocomplete="list" aria-controls="pw-suggestions" aria-expanded="false" enterkeyhint="search" placeholder="搜索帖子、用户、产品、需求、商品" aria-label="搜索帖子、用户、产品、需求、商品" id="query" autocomplete="off" maxlength="50">
    <button class="qs-clear" type="button" aria-label="清空搜索"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <div id="pw-suggestions" role="listbox" aria-label="搜索建议" hidden></div></div><a href="#workbench">工作台</a><div id="pw-account"></div></div>
  </div>`;
  document.body.prepend(header);
  document.body.insertAdjacentHTML('beforeend',`
    <footer hidden>
      <div class="footgrid wrap">
        <div class="footbrand">
          <a class="brand" href="#top"><img src="./assets/fig-imgPolaWan.svg" alt="PolaWan"></a>
          <p>加速每一家企业的 AI 进化</p>
        </div>
        <div>
          <h3>关于我们</h3>
          <a href="https://www.wanlianyida.com/" target="_blank" rel="noopener" aria-label="公司介绍（新标签页）">公司介绍 <span aria-hidden="true">↗</span></a>
        </div>
        <div>
          <h3>产品与服务</h3>
          <a href="#studio">CallWan AI 营销大师</a>
          <a href="#models">MaaSWan 模型服务平台</a>
          <a href="https://www.callwan.cn/demo">更多企业 AI 场景</a>
        </div>
        <div>
          <h3>生态与支持</h3>
          <a href="#ecosystem">开发者生态</a>
          <a href="#community">社区</a>
        </div>
        <div class="foot-faq"><h3>常见问题</h3></div>
      </div>
      <div class="legal wrap">© PolaWan</div>
    </footer>`);
  const communityRoot = document.getElementById('community-root');
  const comparison = document.getElementById('compare-root');
  const communityStyles = [...document.querySelectorAll('link[data-section="community"]')];
  const portalStyles = [...document.querySelectorAll('link[data-section="portal"]')];
  const theme = new URLSearchParams(location.search).get('skin');
  const skin = [...document.querySelectorAll('link[data-skin]')].find(link=>link.dataset.skin===theme);
  if (skin) communityStyles.push(skin);
  const search = header.querySelector('.search');
  let revision = 0;
  // A failed core script can finish before a later listener is installed.
  if(!window.PWState){
    const boot=document.getElementById('pw-boot');
    boot.innerHTML='<div class="pw-state pw-state--page" role="alert"><h1 class="pw-state__title">页面加载失败</h1><p class="pw-state__desc">请检查网络连接后重试。</p><div class="pw-state__actions"><button type="button">重新加载</button></div></div>';
    boot.querySelector('button').onclick=()=>location.reload();
    return
  }
  const ready = link => new Promise((resolve,reject)=>{
    if(link.sheet) { resolve(); return; }
    const cleanup=()=>{
      clearTimeout(deadline);
      link.removeEventListener('load',loaded);
      link.removeEventListener('error',failed);
    };
    const loaded=()=>{cleanup();resolve()};
    const failed=()=>{cleanup();reject(new Error('Stylesheet unavailable'))};
    const deadline=setTimeout(failed,15000);
    link.addEventListener('load',loaded);
    link.addEventListener('error',failed);
  });
  function select(id,navHash) {
    const ticket = ++revision;
    const isCommunity = /^(?:community|shop|products|forum|requests)(?:\/|$)|^[pfvdu]\d+$/.test(id);
    const compare = id==='compare';
    const personal = window.PWA.isPage(id);
    const standalone = isCommunity || compare || personal;
    if (!isCommunity) window.PWCommunity.leave();
    communityRoot.hidden=!isCommunity;
    comparison.hidden=!compare;
    search.hidden=!isCommunity;
    document.body.querySelector(':scope > footer').hidden=standalone||!document.getElementById('pw-stage').hidden;
    portalStyles.forEach(link=>link.media=standalone?'not all':'all');
    communityStyles.forEach(link=>link.media=standalone?'all':'not all');
    const current=personal?'#account':standalone?'#community':navHash;
    header.querySelectorAll('nav a, .userlinks > a').forEach(a=>{
      if(a.hash===current) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    window.PWA.route(id);
    if(standalone&&!personal){
      const target=compare?comparison:communityRoot;
      const waiting=setTimeout(()=>{
        if(ticket===revision&&!target.hasChildNodes())target.innerHTML=window.PWState.block('loading',{size:'inline',description:''})
      },200);
      Promise.all(communityStyles.map(ready)).then(()=>{
        if(ticket!==revision)return;
        if(compare) window.showComparison();
        else window.PWCommunity.route();
      }).catch(error=>{
        if(ticket!==revision)return;
        console.error(error);
        target.innerHTML=window.PWState.block('failed',{...window.PWState.preset('failed'),size:'page',secondary:{label:'返回首页',href:'#top'}})
      }).finally(()=>clearTimeout(waiting));
    }
    return standalone;
  }
  window.PWShell = {select};
})();
