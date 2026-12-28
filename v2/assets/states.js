/* PolaWan · shared, offline-safe feedback components. */
(() => {
 'use strict';
 const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const catalog={
  empty:['暂无内容','有新内容时，会显示在这里。','逛逛社区','#community'],
  search:['没有找到相关内容','试试其他关键词，或减少筛选条件。','重新搜索','search'],
  posts:['还没有发布帖子','分享创作经验，和社区成员交流。','发布帖子','#forum/new'],
  saved:['还没有收藏','收藏感兴趣的帖子，方便下次查看。','浏览论坛','#forum'],
  messages:['暂无消息','收到回复或通知时，会在这里提醒你。','逛逛社区','#community'],
  gift:['暂无兑换记录','在积分商城兑换的商品会显示在这里。','去积分商城','#shop'],
  login:['登录后查看','登录 PolaWan，继续查看个人内容。','立即登录','login'],
  forbidden:['暂无访问权限','请确认当前账号是否有权限查看此内容。','查看身份认证','#account/identity'],
  missing:['页面不存在','链接可能已失效，或内容已被移除。','返回首页','#top'],
  offline:['网络连接已断开','请检查网络连接后重试。','重新连接','connect'],
  failed:['加载失败','暂时无法加载此内容，请稍后重试。','重新加载','retry'],
  maintenance:['服务维护中','服务暂时不可用，请稍后再试。','返回首页','#top'],
  loading:['正在加载','请稍候…']
 };
 const sizes=['panel','inline','mini','page'];
 const preset=kind=>{
  const [title,description,label,to]=catalog[kind];
  return {title,description,action:!to?null:to.startsWith('#')?{label,href:to}:{label,command:to}}
 };
 function button(spec){
  // Rendered strings are for existing, trusted site buttons with delegated handlers.
  if(typeof spec==='string')return spec;
  if(!spec?.label)return '';
  const label=escape(spec.label);
  if(spec.href&&/^#[^\s"'<>]+$/.test(spec.href))return '<a href="'+escape(spec.href)+'">'+label+'</a>';
  if(spec.command)return '<button type="button" data-pws-command="'+escape(spec.command)+'">'+label+'</button>';
  return ''
 }
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const boot=document.getElementById('pw-boot');
 const loadingURL=boot?.querySelector('img')?.getAttribute('src')||'./assets/states/loading.svg';
 const artURL=(kind,download=false)=>{
  if(kind==='loading')return loadingURL+(reduce.matches&&!download?'#still':'');
  return './assets/states/'+kind+'.svg'
 };
 reduce.addEventListener('change',()=>{
  for(const img of document.querySelectorAll('img:is(.pw-state__art,.ps-detail-art)[src*="/loading.svg"]')){
   img.src=artURL('loading')
  }
 });
 if(boot){
  const star=boot.querySelector('img');
  if(reduce.matches)star.src=artURL('loading');
  if(star.complete&&!star.naturalWidth)star.hidden=true;
  document.addEventListener('readystatechange',()=>{
   if(!boot.isConnected||boot.dataset.started)return;
   const offline=isOffline();
   boot.innerHTML=block(offline?'offline':'failed',{
    size:'page',title:offline?'网络连接已断开':'页面加载失败',
    description:offline?'请检查网络连接后重试。':'请重新加载页面，或稍后再试。',
    action:{command:'retry',label:'重新加载'}
   });
   boot.setAttribute('role','alert')
  },{once:true})
 }
 // A missing illustration must not hide the message or the recovery action.
 document.addEventListener('error',e=>{
  if(e.target.matches?.('img.pw-state__art, img.ps-detail-art'))e.target.hidden=true
 },true);
 function block(key,opts={}){
  const kind=Object.hasOwn(catalog,key)?key:'empty';
  const size=sizes.includes(opts.size)?opts.size:'panel';
  const {title,description,action,secondary,slot}=Object.assign({title:catalog[kind][0],description:catalog[kind][1]},opts);
  const actions=button(action)+button(secondary);
  const role=kind==='loading'?' role="status" aria-live="polite"':'';
  const tag=size==='page'?'h1':'h3';
  return `<div class="pw-state pw-state--${size}" data-pw-state="${kind}"${role}>
   <img class="pw-state__art" src="${artURL(kind)}" alt="" width="144" height="96" draggable="false">
   <${tag} class="pw-state__title">${escape(title)}</${tag}>
   ${description?'<p class="pw-state__desc">'+escape(description)+'</p>':''}
   ${slot?'<div class="pw-state__slot">'+slot+'</div>':''}
   ${actions?'<div class="pw-state__actions">'+actions+'</div>':''}
  </div>`
 }
 const glyphs={
  info:'M12 11V16M12 7.5v.2',success:'M7.5 12.1 10.6 15 16.8 9',warning:'M12 7.5v5M12 16v.2',error:'M9 9l6 6m0-6-6 6'
 };
 const symbol=t=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10.5" fill="currentColor"/><path d="'+glyphs[t]+'" stroke="white" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 function feedback(message,type='info'){
  const tone=Object.hasOwn(glyphs,type)?type:'info';
  return '<span class="pw-feedback" data-tone="'+tone+'">'+symbol(tone)+'<span>'+escape(message)+'</span></span>'
 }
 function toneOf(text){
  if(/失败|错误|无法|未成功|未保存|空间不足|暂不可用|出错|已失效/.test(text))return 'error';
  if(/请先|请选择|不能|不支持|请检查|请填写|最多|至少|已关闭/.test(text))return 'warning';
  if(/成功|完成|已发布|已保存|已更新|已复制|已提交|已加入|已删除|已获得|已兑换|已读/.test(text))return 'success';
  return 'info'
 }
 const live=document.createElement('div');
 live.className='pw-toast';
 live.hidden=true;
 live.setAttribute('role','status');live.setAttribute('aria-atomic','true');
 const connection=document.createElement('div');
 connection.className='pw-connect';connection.hidden=true;
 const notices=document.createElement('div');
 notices.className='pw-notices';notices.hidden=true;
 if(notices.showPopover)notices.popover='manual';
 notices.append(connection,live);
 document.body.append(notices);
 function syncNotices(){
  // One top slot. Keep a real connection issue available after a temporary message.
  connection.hidden=!live.hidden||!connection.hasChildNodes();
  const empty=live.hidden&&connection.hidden;
  if(empty&&notices.hidePopover&&notices.matches(':popover-open'))notices.hidePopover();
  notices.hidden=empty;
  if(!empty&&notices.showPopover&&!notices.matches(':popover-open'))notices.showPopover()
 }
 const closeIcon='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
 let timer;
 function closeToast(){
  clearTimeout(timer);
  live.hidden=true;live.replaceChildren();syncNotices()
 }
 function toast(message,type,ms){
  if(!message)return;
  if(connection.dataset.preview==='true')clearIssue();
  closeToast();
  const level=type||toneOf(message);
  live.innerHTML=feedback(message,level)+'<button type="button" aria-label="关闭提示">'+closeIcon+'</button>';
  live.hidden=false;
  syncNotices()
  const dismiss=()=>{clearTimeout(timer);timer=setTimeout(closeToast,ms||(level==='error'?4500:2600))};
  live.querySelector('button').onclick=closeToast;
  live.onmouseenter=live.onfocusin=()=>clearTimeout(timer);
  live.onmouseleave=live.onfocusout=dismiss;
  dismiss()
 }
 const issues={
  offline:['无网络，请检查连接','刷新'],send:['消息发送失败','重试'],service:['服务暂时不可用','重试'],timeout:['请求超时','重试']
 };
 const issueBody=(kind,copy)=>{
  const [title,label]=issues[kind];
  return '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.5" fill="var(--pw-warning)"/><path d="M8 4.2v4.5" stroke="#fff" stroke-linecap="round" stroke-width="1.5"/><circle cx="8" cy="11.3" r=".85" fill="#fff"/></svg>'+
   '<span role="status" aria-atomic="true">'+escape(copy||title)+'</span><button type="button">'+label+'</button>'
 };
 let interrupted=false,pending,transient;
 const isOffline=()=>location.protocol!=='file:'&&(!navigator.onLine||interrupted);
 function clearIssue(){
  clearTimeout(transient);
  connection.hidden=true;connection.replaceChildren();syncNotices()
 }
 function issue(kind,retry,copy,preview=false){
  if(interrupted&&kind!=='offline')return;
  closeToast();clearIssue();
  connection.dataset.preview=String(preview);
  connection.dataset.issue=kind;connection.innerHTML=issueBody(kind,copy);connection.hidden=false;
  syncNotices()
  const action=connection.querySelector('button');
  action.onclick=async()=>{
   action.disabled=true;
   try{
    if(!await retry()&&action.isConnected)action.disabled=false;
    else if(action.isConnected)clearIssue()
   }catch{if(action.isConnected)action.disabled=false}
  };
  if(!interrupted)transient=setTimeout(clearIssue,7500)
 }
 function network(){
  if(location.protocol==='file:')return;
  interrupted=true;
  pending?.abort();pending=null;
  issue('offline',reconnect)
 }
 async function reachable(){
  if(location.protocol==='file:')return true;
  if(!navigator.onLine)return false;
  const check=new AbortController(),timer=setTimeout(()=>check.abort(),5000);
  pending=check;
  try{
   const res=await fetch('./assets/states/offline.svg',{cache:'no-store',signal:check.signal,credentials:'omit'});
   return res.ok&&res.headers.get('content-type')?.includes('svg')
  }catch{return false}finally{clearTimeout(timer);if(pending===check)pending=null}
 }
 async function reconnect(){
  if(pending)return false;
  const button=connection.querySelector('button');
  if(button)button.disabled=true;
  const ok=await reachable();
  if(button&&!button.isConnected)return false;
  if(!ok){
   issue('offline',reconnect,navigator.onLine?'连接未恢复，请稍后刷新':'仍无网络，请检查连接');
   return false
  }
  interrupted=false;clearIssue();
  window.dispatchEvent(new Event('pw:reconnected'));
  toast('网络连接已恢复','success');return true
 }
 window.addEventListener('offline',network);
 window.addEventListener('online',()=>{if(interrupted)reconnect()});
 window.addEventListener('hashchange',()=>{closeToast();if(!interrupted)clearIssue()});

 document.addEventListener('click',e=>{
  const hit=e.target.closest('[data-pws-command]');
  if(!hit)return;
  switch(hit.dataset.pwsCommand){

   case 'connect':
    if(isOffline()){reconnect();break}
    clearIssue();
    if(hit.closest('#pw-exception'))location.hash='top';
    else toast('网络连接正常','success');
    break;
   case 'login':window.PWA.auth(()=>{location.hash='account'});break;
   case 'search':{
    const focus=()=>document.getElementById('query')?.focus();
    if(location.hash==='#community')focus();
    else {window.addEventListener('hashchange',()=>requestAnimationFrame(focus),{once:true});location.hash='community'}
    break
   }
   case 'retry':location.reload();break;
   case 'back':if(history.length>1)history.back();else location.hash='top';break
  }
 });
 window.PWState={block,artURL,toast,feedback,escape,preset,sizes,kinds:Object.keys(catalog),closeIcon,network,isOffline,issue,issueBody,clearIssue,reachable};
 if(isOffline())network()
})();
