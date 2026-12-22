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
  document.body.insertAdjacentHTML('beforeend',`<footer hidden><div class="footgrid wrap"><div class="footbrand"><a class="brand" href="#top"><img src="./assets/fig-imgPolaWan.svg" alt="PolaWan"></a><p>加速每一家企业的 AI 进化</p></div><div><h3>产品</h3><a href="#studio">CallWan</a><a href="#models">MaaSWan</a><a href="#applications">更多企业应用</a></div><div><h3>生态与支持</h3><a href="#ecosystem">开发者生态</a><a href="#community">社区</a><a href="#compare">社区方案对比</a><a href="#faq">常见问题</a></div><div><h3>关于</h3><a href="#about">公司介绍</a><a href="#diagnosis">需求诊断</a><a href="#workbench/briefs">项目简报</a></div></div><div class="legal wrap">© PolaWan</div></footer>`);
  const communityRoot = document.getElementById('community-root');
  const comparison = document.getElementById('compare-root');
  const communityStyles = [...document.querySelectorAll('link[data-section="community"]')];
  const portalStyles = [...document.querySelectorAll('link[data-section="portal"]')];
  const theme = new URLSearchParams(location.search).get('skin');
  const skin = [...document.querySelectorAll('link[data-skin]')].find(link=>link.dataset.skin===theme);
  if (skin) communityStyles.push(skin);
  const search = header.querySelector('.search');
  let revision = 0;
  const ready = link => new Promise(resolve=>{
    if(link.sheet) { resolve(); return; }
    link.addEventListener('load',resolve,{once:true});
    link.addEventListener('error',resolve,{once:true});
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
      Promise.all(communityStyles.map(ready)).then(()=>{
        if(ticket!==revision)return;
        if(compare) window.showComparison();
        else window.PWCommunity.route();
      });
    }
    return standalone;
  }
  window.PWShell = {select};
})();
