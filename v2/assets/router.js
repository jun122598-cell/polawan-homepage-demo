(() => {
  'use strict';
  const {one}=window.PWUI;
  const home=one('#home'), inside=one('#inside'), ecosystem=one('#ecosystem');
  const workStage=one('#pw-stage');
  const exception=one('#pw-exception'),gallery=one('#pw-gallery');
  const errors={'403':'forbidden','404':'missing','500':'failed','503':'maintenance',offline:'offline'};
  function showRoute() {
    const raw=location.hash.slice(1).replace(/^[/]/,'')||'top';
    const aliases={'call-details':'studio','account/personal':'account','account/personal/profile':'account','account/personal/profile/verification':'account/identity/real',
      'account/personal/points':'shop/points','account/points':'shop/points','account/notifications':'messages','account/personal/requests':'requests/mine',
      'account/personal/community':'community/user/7','account/personal/capabilities':'workbench','account/personal/partner':'account/distribution'};
    const route=Object.hasOwn(aliases,raw)?aliases[raw]:raw.replace(/^account\/(?:personal\/)?wallet(?:[/?].*)?$/,'account');
    if(location.hash&&location.hash!=='#'+route)history.replaceState(history.state,'','#'+route);
    // Keep older bookmarks on the developer hub and normalize their URL.
    const legacyBoard=/^workbench-[abc]$/i.test(route);
    const retiredBoard=/^workbench\/(?:packages|analytics|settlement|upload)$/.test(route);
    if(legacyBoard||retiredBoard)history.replaceState(history.state,'','#workbench');
    const destination=legacyBoard||retiredBoard?'workbench':route==='developers'?'ecosystem':route;
    const id=destination;
    const epPage=id==='ecosystem'||(id.startsWith('ep-')&&ecosystem.contains(document.getElementById(id)));
    const board=id==='workbench';
    workStage.hidden=!board;
    window.pwOverview?.route(board,id);
    const html=window.PWInside.renderRoute(id);
    const internal=html!==null;
    inside.hidden=!internal;
    ecosystem.hidden=!epPage;
    if(!epPage)window.PWEcosystem.leave();
    window.PWHome.selectSection(id);
    const mainRoute=board||id==='workbench/briefs'
      ? '#workbench' : epPage ? '#ecosystem' : internal ? '#'+id : '#top';
    const isLibrary=/^states(?:\/|$)/.test(id);
    const account=/^(?:account(?:\/(?:edit|distribution|identity(?:\/(?:real|dev|dis))?))?|messages(?:\/requests)?)$/.test(id);
    const valid=board||internal||epPage||account||id==='compare'||home.contains(document.getElementById(id))
      ||/^(?:community|shop|products|forum|requests)(?:\/|$)|^[pfvdu]\d+$/.test(id);
    const standalone=isLibrary||!valid;
    const {standalone:community,ready}=window.PWShell.select(standalone?'pw-state-view':id,standalone?'':mainRoute);
    exception.hidden=valid||isLibrary;
    gallery.hidden=!isLibrary;
    if(!isLibrary)window.PWGallery?.leave();
    document.querySelector('body>footer').hidden=isLibrary;
    if(standalone){
      home.hidden=true;
      if(isLibrary)window.PWGallery.show(id);
      else{
        const kind=Object.hasOwn(errors,id)?errors[id]:'missing';
        const content=window.PWState.preset(kind);
        if(kind==='failed'||kind==='offline')content.secondary={label:'返回首页',href:'#top'};
        exception.innerHTML='<div class="wrap">'+window.PWState.block(kind,{...content,size:'page'})+'</div>';
        document.title=content.title+' · PolaWan';
      }
      window.scrollTo({top:0,behavior:'instant'});window.PWHome.refresh();
      return ready;
    }
    home.hidden=board||internal||epPage||community;
    if(board) {
      window.scrollTo({top:0,behavior:'instant'});
    } else if(internal) {
      window.PWInside.open(html);
    } else if(epPage) {
      window.PWEcosystem.open(id);
    } else if(!community) {
      document.title='PolaWan 官网 2.0';
      const target=document.getElementById(id);
      if(id==='top'||!target)window.scrollTo(0,0);
      else requestAnimationFrame(()=>{ if(!home.hidden) target.scrollIntoView(); });
    }
    window.PWHome.refresh();
    return ready;
  }
  // 头像菜单、个人设置与社区内容使用同一种详情历史记录。
  function openDetail(hash) {
    if(location.hash!==hash){
      window.PWCommunity.remember();
      history.pushState({pwFrom:location.hash||'#top'},'',hash);
    }else{
      history.replaceState({...history.state,pwFeed:null},'');
    }
    showRoute();
  }
  window.PWRouter={openDetail};
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#community/user/"]');
    if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||link.target==='_blank')return;
    e.preventDefault();
    const hash=link.hash;
    if(hash==='#community/user/7')window.PWA.auth(()=>openDetail(hash));
    else openDetail(hash);
  });
  window.addEventListener('hashchange',showRoute);
  // Only the initial document owns this in-flow placeholder. Never wait for media.
  const firstRender=showRoute();
  const boot=one('#pw-boot');
  if(boot){
    const finish=()=>{
      boot.remove();
      window.removeEventListener('hashchange',finish);
    };
    if(firstRender){
      boot.dataset.started='1';
      window.addEventListener('hashchange',finish);
      firstRender.then(finish,finish);
    }else finish();
  }
})();
