(() => {
  'use strict';
  const {one}=window.PWUI;
  const home=one('#home'), inside=one('#inside'), ecosystem=one('#ecosystem');
  const workStage=one('#pw-stage');
  const kit=one('#kit-dialog');
  function showRoute() {
    const raw=location.hash.slice(1).replace(/^[/]/,'')||'top';
    const aliases={'account/personal':'account','account/personal/profile':'account','account/personal/profile/verification':'account/identity/real',
      'account/personal/points':'shop/points','account/points':'shop/points','account/notifications':'messages','account/personal/requests':'requests/mine',
      'account/personal/community':'community/user/7','account/personal/capabilities':'workbench/packages','account/personal/partner':'account/distribution'};
    const route=Object.hasOwn(aliases,raw)?aliases[raw]:raw.replace(/^account\/personal\/wallet\b/,'account/wallet');
    if(location.hash&&location.hash!=='#'+route)history.replaceState(history.state,'','#'+route);
    // Keep older bookmarks on the same page and normalize their URL.
    const legacyBoard=/^workbench-[abc]$/i.test(route);
    if(legacyBoard)history.replaceState(history.state,'','#workbench');
    const upload=route==='workbench/upload';
    if(kit.open)kit.close();
    const destination=legacyBoard||upload?'workbench':route==='developers'?'ecosystem':route;
    // The links page is public. Saved dashboard and upload links still need a developer account.
    const gated=(upload||/^workbench\/(?:packages|analytics|settlement)$/.test(destination))&&!window.PWA.hasRole('dev');
    const id=gated?'account/identity':destination;
    const epPage=id==='ecosystem'||(id.startsWith('ep-')&&ecosystem.contains(document.getElementById(id)));
    const board=/^workbench(?:\/(?:packages|analytics|settlement))?$/.test(id);
    workStage.hidden=!board;
    const directory=id==='workbench';
    one('#pw-developer').hidden=!directory;
    one('#pw-board').hidden=!board||directory;
    window.pwOverview?.route(board&&!directory,id);
    const html=window.PWInside.renderRoute(id);
    const internal=html!==null;
    inside.hidden=!internal;
    ecosystem.hidden=!epPage;
    if(!epPage)window.PWEcosystem.leave();
    window.PWHome.selectSection(id);
    const mainRoute=board||id==='workbench/briefs'
      ? '#workbench' : epPage ? '#ecosystem' : internal ? '#'+id : '#top';
    const community=window.PWShell.select(id,mainRoute);
    home.hidden=board||internal||epPage||community;
    if(gated){
      history.replaceState(history.state,'','#account/identity');
      window.PWA.requireRole('dev',()=>{location.hash=upload?'#workbench/upload':'#'+destination});
    }else if(board) {
      if(directory)document.title='开发者中心 · PolaWan';
      if(upload)window.pwOverview.upload();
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
    const link=e.target.closest('a[href^="#community/user/"],a[href="#workbench/upload"]');
    if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||link.target==='_blank')return;
    e.preventDefault();
    const hash=link.hash;
    if(hash==='#workbench/upload')return window.pwOverview.upload();
    if(hash==='#community/user/7')window.PWA.auth(()=>openDetail(hash));
    else openDetail(hash);
  });
  window.addEventListener('hashchange',showRoute);
  showRoute();
})();
