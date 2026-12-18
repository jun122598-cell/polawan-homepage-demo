(() => {
  'use strict';
  const {one}=window.PWUI;
  const home=one('#home'), inside=one('#inside'), ecosystem=one('#ecosystem');
  const workStage=one('#pw-stage');
  let lastBoard='';
  function showRoute() {
    const route=location.hash.slice(1).replace(/^[/]/,'')||'top';
    // Keep older bookmarks on the same page and normalize their URL.
    const legacyBoard=/^workbench-[abc]$/i.test(route);
    if(legacyBoard)history.replaceState(history.state,'','#workbench');
    const id=legacyBoard?'workbench':route==='developers'?'ecosystem':route;
    const epPage=id==='ecosystem'||(id.startsWith('ep-')&&ecosystem.contains(document.getElementById(id)));
    const board=/^workbench(?:\/(?:packages|analytics|settlement))?$/.test(id);
    workStage.hidden=!board;
    window.pwOverview?.route(board,id);
    const html=window.PWInside.renderRoute(id);
    const internal=html!==null;
    inside.hidden=!internal;
    ecosystem.hidden=!epPage;
    if(!epPage)window.PWEcosystem.leave();
    window.PWHome.selectSection(id);
    const mainRoute=board||id==='workbench/briefs'||(lastBoard&&id==='workbench/upload')
      ? '#workbench' : epPage||id==='workbench/upload' ? '#ecosystem' : internal ? '#'+id : '#top';
    const community=window.PWShell.select(id,mainRoute);
    home.hidden=board||internal||epPage||community;
    if(board) {
      lastBoard='#'+id;
      window.scrollTo({top:0,behavior:'instant'});
    } else if(internal) {
      window.PWInside.open(id,html,lastBoard);
    } else if(epPage) {
      window.PWEcosystem.open(id);
    } else if(!community) {
      document.title='PolaWan 官网 2.0';
      const target=document.getElementById(id);
      if(id==='top'||!target)window.scrollTo(0,0);
      else requestAnimationFrame(()=>{ if(!home.hidden) target.scrollIntoView(); });
    }
    if(!board && id!=='workbench/upload')lastBoard='';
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
    const link=e.target.closest('a[href^="#community/user/"]');
    if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||link.target==='_blank')return;
    e.preventDefault();
    const hash=link.hash;
    if(hash==='#community/user/7')window.PWA.auth(()=>openDetail(hash));
    else openDetail(hash);
  });
  window.addEventListener('hashchange',showRoute);
  showRoute();
})();
