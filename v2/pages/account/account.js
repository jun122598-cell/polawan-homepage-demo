/* Shared identity, notifications and private pages for the browser-only prototype. */
(() => {
'use strict';
const box=document.getElementById('pw-account'), root=document.getElementById('pw-personal');
const icon=window.PWCommunity.icon;
const paths={
  camera:'<path d="M5 6h2l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
  swap:'<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
  bell:'<path d="M18 9a6 6 0 0 0-12 0c0 5-2.5 6-2.5 8h17c0-2-2.5-3-2.5-8ZM10 20a2.5 2.5 0 0 0 4 0"/>',
  shield:'<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5Z"/><path d="m9 11 2 2 4-4"/>',
  out:'<path d="M10 4H4v16h6M9 12h12m-5-5 5 5-5 5"/>',
  code:'<path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"/>',
  checks:'<path d="m2 12 4 4 8-9m-4 8 2 2 10-11"/>'
};
const i=(name,w=18)=>paths[name]?'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>':icon(name,w);
const esc=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
// The first-time account has its own state, leaving the existing partner and records untouched.
const newAccount=new URLSearchParams(location.search).get('account')==='new';
const accountKey=fresh=>'pw-portal-id-v2'+(fresh?'-new':'');
const key=accountKey(newAccount);
const defaultAvatar='./assets/community/avatar-aurora.jpg';
// Older sessions stored the previous default as if it were a user upload.
function photoOf(profile){
 const src=profile?.avatar;
 return !src||src.endsWith('assets/community/lin.svg')?defaultAvatar:src;
}
function accountData(fresh){
 try{return JSON.parse(localStorage.getItem(accountKey(fresh))||'null')}catch{return null}
}
const groups=['全部','系统','互动','需求','积分'];
const state={signedIn:false,profile:{name:'极光',bio:'社区创作者',avatar:defaultAvatar},
  messages:[
    {id:'initial1',type:'互动',title:'阿青设计 评论了你的帖子',text:'先确认海报要放在哪里，这个问题很实用。',hash:'#forum/post/u1734567890012/comments',read:false,time:Date.now()-49*60000},
    {id:'initial5',type:'系统',title:'欢迎来到 PolaWan',text:'你可以在社区分享创作经验、发布需求，也可以在消息中心查看大家的回应。',hash:'',read:!newAccount,time:newAccount?Date.now():Date.now()-3100*60000}
  ],
  dis:{stage:'未开通',history:[]}
};
state.real=!newAccount;
state.dev={stage:'已通过',history:[['认证通过','开发者伙伴身份已开通。',Date.now()-2800*60000],['提交申请','开发者伙伴 · 个人',Date.now()-86400000*3]]};
if(newAccount){
 state.profile={...state.profile,name:'星云',bio:''};
 state.dev={stage:'未开通',history:[]};
 state.messages=state.messages.filter(m=>m.type==='系统');
}
// Only the explicit, newly-created account starts with the registration completed.
const storedAccount=accountData(newAccount);
if(storedAccount)Object.assign(state,storedAccount);
else if(newAccount){state.signedIn=true;state.registeredAt=Date.now()}
// Retire only the old sample rejection. Preserve submitted applications and decisions.
const sampleRejection=state.dis.stage==='需补充'&&state.dis.network==='本地零售与文创行业'&&
 state.dis.history?.length===2&&state.dis.history[0][1]==='请补充主要服务的客户类型和推广渠道，并说明如何触达客户。';
if(sampleRejection)state.dis={stage:'未开通',history:[]};
state.profile.avatar=photoOf(state.profile);
const verified=()=>logged()&&state.real;
const hasRole=role=>verified()&&state[role].stage==='已通过';
const accountLabel=newAccount?'新注册账号':'常用账号';
const roleLabels={dev:'开发者伙伴',dis:'分销伙伴'};
const logged=()=>!!state.signedIn, isPage=id=>/^(?:messages|account)(?:\/|$)/.test(id);
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));return true}catch{return false}};
if(sampleRejection||(newAccount&&!storedAccount?.profile))save();
const date=t=>new Date(t).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
const since=t=>{const n=Math.round((Date.now()-t)/60000);return n<1?'刚刚':n<60?n+' 分钟前':n<1440?Math.floor(n/60)+' 小时前':date(t)};
// Retain previous account records without counting retired fixtures or self-replies in the inbox.
const inbox=()=>state.messages.filter(m=>groups.includes(m.type)&&m.type!=='全部'&&
 !['initial2','initial4'].includes(m.id)&&!(m.type==='需求'&&m.text?.includes('可在「我应答的」中查看')));
const unread=()=>inbox().filter(m=>!m.read);
const inboxPage=()=>current==='messages'||current==='messages/requests';
const pcard=(profile=state.profile)=>'<img class="pa-face" src="'+esc(photoOf(profile))+'" alt="">';
const points=()=>window.PWCommunity.points?.();
const link=(url,txt,cl='pa-link')=>'<a class="'+cl+'" href="'+url+'"'+(/^https?:/i.test(url)?' target="_blank" rel="noopener"':'')+'>'+txt+'</a>';
const btn=(act,txt,cl='pa-link',args='')=>'<button type="button" class="'+cl+'" data-pa="'+act+'" '+args+'>'+txt+'</button>';
const arrow=i('chevron-right',16);
const modal=document.createElement('dialog');
modal.className='pa-modal';modal.setAttribute('aria-labelledby','pa-title');
document.body.append(modal);
let popTimer,afterLogin,preview='',pinned='',current='',category='全部',onlyUnread=false;
function tip(message,ms=2300){window.PWState.toast(message,undefined,ms)}
function waiting(text){
 return '<span class="pa-wait" role="status"><img class="pw-state__art" src="'+window.PWState.artURL('loading')+'" alt="" draggable="false">'+text+'</span>'
}
function show(title,body,extra='',masthead=''){
  hide();
  modal.className='pa-modal '+extra;
  modal.innerHTML=masthead+'<div class="pa-modal-head"><h2 tabindex="-1" autofocus id="pa-title">'+title+'</h2>'+btn('close',i('x',17),'pa-icon','aria-label="关闭"')+'</div>'+body;
  if(!modal.open)modal.showModal();
  else {modal.scrollTop=0;modal.querySelector('#pa-title').focus({preventScroll:true})}
}
function auth(fn){
  if(logged()){fn?.();return true}
  afterLogin=fn;
  const other=accountData(!newAccount);
  const fresh=!newAccount&&!other;
  const alternate=fresh?'新用户注册':'切换至 '+esc(other?.profile?.name||(newAccount?'极光':'星云'));
  const logos='<div class="pa-lockup"><img src="./assets/fig-imgPolaWan.svg" alt="PolaWan">'+i('swap',20)+
    '<img src="./assets/wds-platform-logo.svg" alt="万大圣"></div>';
  const terms='https://dev.polawan.com/pola/settings/agreement/page/';
  show('登录 PolaWan',
   '<div class="pa-login-id">'+pcard()+'<div><strong>'+esc(state.profile.name)+'</strong><small>万大圣账号 · '+accountLabel+'</small></div>'+i('circle-check',20)+'</div>'+
   btn('login','使用万大圣登录','pa-main pa-full')+
   '<div class="pa-login-alt">'+btn(fresh?'register':'login-other',alternate,'pa-alternate')+
     (fresh?'<span>注册可领 1,000 积分</span>':'')+'</div>'+
   '<div class="pa-legal"><input type="checkbox" id="pa-consent" aria-describedby="pa-consent-note"><div><label for="pa-consent">我已阅读并同意</label>'+
   '<a target="_blank" rel="noopener" href="'+terms+'user-agreement">《用户协议》</a>和<a target="_blank" rel="noopener" href="'+terms+'privacy-policy">《隐私政策》</a></div></div>'+
   '<p class="pa-note pa-error" role="alert" id="pa-consent-note"></p>','pa-login',logos);
  modal.querySelector('#pa-consent').onchange=()=>{modal.querySelector('.pa-note').textContent=''};
  return false
}
function loginOther(){
  // Each account has a separate portal profile, points ledger and conversation store.
  const params=new URLSearchParams(location.search);
  if(newAccount)params.delete('account');else params.set('account','new');
  const other=accountData(!newAccount)||{};
  if(!newAccount&&!other.profile&&!other.registeredAt)other.registeredAt=Date.now();
  other.signedIn=true;
  try{localStorage.setItem(accountKey(!newAccount),JSON.stringify(other))}
  catch{modal.querySelector('.pa-note').textContent='请允许浏览器保存登录状态后重试';return}
  // Alternate sign-in reloads the page. Restore just the original invite button once.
  const index=modal.querySelector('.pa-login-alt')?.dataset.invite;
  if(index)try{sessionStorage.setItem('pw-resume-invite',index)}catch{}
  const action=modal.querySelector('.pa-alternate');
  action.innerHTML=waiting(action.dataset.pa==='register'?'正在注册':'正在登录');
  action.disabled=modal.querySelector('[data-pa=login]').disabled=true;
  location.replace(location.pathname+(params.size?'?'+params:'')+location.hash);
}
function hide(){
  clearTimeout(popTimer);preview=pinned='';
  box.querySelectorAll('.pa-pop').forEach(el=>{el.hidden=true});
  box.querySelectorAll('[aria-expanded]').forEach(el=>el.setAttribute('aria-expanded','false'))
}
function open(kind){
  if(!logged())return;
  clearTimeout(popTimer);
  preview=kind;
  if(pinned!==kind)pinned='';
  box.querySelectorAll('.pa-pop').forEach(el=>el.hidden=el.id!=='pa-pop-'+kind);
  box.querySelectorAll('[aria-expanded]').forEach(el=>el.setAttribute('aria-expanded',String(el.dataset.pa===kind)))
}
function badge(count){
  return count ? '<em aria-label="'+count+' 条未读">'+(count>99?'99+':count)+'</em>' : '';
}
function markCurrent(){
  const selected=current.split('/')[0]==='shop'?'shop/points':current.startsWith('account/identity')?'account/identity':
    current.startsWith('account/')?'account':current;
  box.querySelectorAll('.pa-menu[href],.pa-credit a,.pa-settings,.pa-bell').forEach(node=>{
    const id=node.hash?node.hash.slice(1):'messages';
    if(id===selected||(id==='messages'&&inboxPage()))node.setAttribute('aria-current','page');
    else node.removeAttribute('aria-current')
  })
}
const pages={real:{route:'#account/identity/real'},points:{route:'#shop/points'}};
function brief({balance,signed,reward,giftClaimed}){
  const units=n=>n.toLocaleString('zh-CN');
  const daily=btn('sign',signed?'<small class="pa-checked">'+i('check',15)+'已签到</small>':'签到 +'+reward,
    signed?'pa-link':'pa-sign','aria-haspopup="dialog"');
  const balanceInfo='<div class="pa-points"><span>可用积分 <strong>'+units(balance)+'</strong></span><span>我的积分'+arrow+'</span></div>';
  const who=hasRole('dev')?'开发者伙伴':hasRole('dis')?'分销伙伴':verified()?'已实名认证':'未实名认证';
  return '<div class="pa-peek-id">'+pcard()+'<div><strong>'+esc(state.profile.name)+'</strong><small>'+i(verified()?'badge-check':'shield',15)+who+'</small></div>'+daily+'</div>'+
    '<div class="pa-credit">'+link(pages.points.route,balanceInfo,'pa-balance')+'</div>'+
    (newAccount&&!giftClaimed?btn('gift',i('gift')+'新人礼包<small>领取积分</small>'+arrow,'pa-menu','aria-haspopup="dialog"'):'')+
    link('#community/user/7',i('user-round')+'我的主页'+arrow,'pa-menu')+
    (verified()?link('#account/identity',i('shield')+'身份认证'+(['需补充','审核中'].includes(state.dis.stage)?'<small>'+esc(state.dis.stage)+'</small>':'')+arrow,'pa-menu'):btn('verify',i('shield')+'完成实名认证'+arrow,'pa-menu'))+
    '<div class="pa-menu-foot">'+link('#account',i('circle-user-round',17)+'个人设置','pa-settings')+btn('logout',i('out',17)+'退出登录','pa-logout')+'</div>'
}
function bell(){
  const list=unread();
  return '<div class="pa-mini-head"><strong>未读消息</strong>'+(list.length?btn('all','全部已读'):'')+'</div>'+
    (list.length?list.slice(0,5).map(m=>btn('read-'+esc(m.id),'<b>'+esc(m.title)+'</b><small>'+m.type+' · '+since(m.time)+'</small>','pa-brief')).join(''):window.PWState.block('messages',{size:'mini',title:'没有未读消息',description:'收到新消息时会在这里提醒你。'}))+
    link('#messages','进入消息中心 '+i('arrow-right',15),'pa-mini-bottom')
}
function header(){
  document.dispatchEvent(new Event('pw:inbox'));
  const count=unread().length,was=preview,pts=points();
  box.innerHTML=logged()?'<div class="pa-host" data-panel="bell">'+btn('bell',i('bell',22)+badge(count),'pa-icon pa-bell','aria-label="消息中心，'+count+' 条未读" aria-controls="pa-pop-bell" aria-expanded="false"')+'<section id="pa-pop-bell" class="pa-pop" hidden>'+bell()+'</section></div>'+
  '<div class="pa-host" data-panel="me">'+btn('me',pcard()+'<span>'+esc(state.profile.name)+'</span>'+i('chevron-down',14),'pa-head-user','aria-label="账号菜单" aria-controls="pa-pop-me" aria-expanded="false"')+'<section id="pa-pop-me" class="pa-pop" hidden>'+(pts?brief(pts):'')+'</section></div>':btn('enter','登录 / 注册','account');
  markCurrent();
  if(was)open(was);
  for(const host of box.querySelectorAll('.pa-host')){
    host.onpointerenter=e=>{if(e.pointerType==='mouse')open(host.dataset.panel)};
    host.onpointerleave=e=>{if(e.pointerType==='mouse')popTimer=setTimeout(hide,220)};
  }
}
function updateInbox(){
 save();header();if(inboxPage()&&logged())messages()
}
function notify(type,title,text,hash,id=Date.now().toString(36)){
 if(!logged()||!groups.slice(1).includes(type)||state.messages.some(m=>m.id===id))return;
 state.messages.unshift({type,title,text,hash,id,read:false,time:Date.now()});
 updateInbox()
}
function answerEvents(){return state.messages.filter(m=>m.kind==='response')}
function pendingCards(){return answerEvents().filter(m=>!m.read&&!m.muted)}
// Dismissing the current batch is independent of marking an answer as read.
function suppressCards(){
 const pending=pendingCards();
 if(!pending.length)return;
 for(const m of pending)m.muted=true;
 save();document.dispatchEvent(new Event('pw:inbox'))
}
function markSeen(ids){
 if(!logged())return;
 const visible=answerEvents().filter(m=>!m.read&&ids.includes(m.id));
 if(!visible.length)return;
 for(const m of visible)m.read=true;
 updateInbox()
}
function receive(rows,initial=false){
 if(!logged()||!rows.length||(initial&&(newAccount||state.replySeeded)))return;
 const known=new Set(state.messages.map(m=>m.id)),incoming=[];
 for(const {need,title,bid} of rows){
   if(!need||!bid?.id||known.has(bid.id))continue;
   known.add(bid.id);
   incoming.push({id:bid.id,kind:'response',need,subject:title,bid,type:'需求',
     title:bid.name+' 应答了「'+title+'」',text:bid.note,hash:'#requests/detail/'+encodeURIComponent(need),
     read:false,muted:inboxPage(),time:Date.now()});
 }
 if(!incoming.length)return;
 if(initial)state.replySeeded=true;
 state.messages.unshift(...incoming);
 updateInbox()
}
// Keep the account's read and dismissal states consistent across tabs.
window.addEventListener('storage',e=>{
 if(e.key!==key||!e.newValue)return;
 const other=accountData(newAccount);
 if(!other||!Array.isArray(other.messages))return;
 const previous=logged(),oldProfile=state.profile;
 Object.assign(state,other);
 state.profile.avatar=photoOf(state.profile);
 const profileChanged=['name','avatar','bio'].some(k=>oldProfile[k]!==state.profile[k]);
 if(!logged())hide();
 header();
 if(previous!==logged()){
   window.PWCommunity.repaint?.();
   if(isPage(current))route(current);
   window.dispatchEvent(new Event('pw:authchange'));
 }else if(logged()&&inboxPage())messages();
 else if(profileChanged){
   window.PWCommunity.repaint?.();
   if(logged()&&current==='account'&&!modal.open)route(current);
 }
});
function rail(active){
 const items=[['#account','circle-user-round','基本资料'],['#account/identity','shield','身份认证']];
 const nav=items.map(([href,glyph,label],idx)=>{
   const attrs=idx===active?'class="pa-nav is-on" aria-current="page"':'class="pa-nav"';
   const dot=idx===1&&logged()&&state.dis.stage==='需补充'?'<span class="pa-dot"></span>':'';
   return '<a href="'+href+'" '+attrs+'>'+i(glyph,20)+label+dot+'</a>';
 }).join('');
 return '<aside class="pa-rail pa-account-rail" aria-label="个人设置"><h2>个人设置</h2>'+nav+'</aside>';
}
function avatarHero(){
 return '<div class="pa-hero"><a class="pa-photo-link" href="#account/edit" aria-label="更换头像" title="更换头像">'+pcard()+'<span>'+i('camera',16)+'</span></a><div><h1>'+esc(state.profile.name)+(verified()?i('badge-check',22):'')+'</h1><p>'+esc(state.profile.bio||'社区成员')+'</p></div></div>'
}
function row(title,detail,url,act){
 return '<div class="pa-row"><div><strong>'+title+'</strong><p>'+detail+'</p></div>'+(url?link(url,act+arrow):'')+'</div>'
}
function profile(){
 const roleRow=k=>row(roleLabels[k],esc(state[k].stage),'#account/identity/'+k,roleAction(k));
 return avatarHero()+'<div class="pa-cols"><section class="pa-sheet"><div class="pa-between"><h2>基本资料</h2>'+link('#account/edit',i('pen-line',16)+'编辑资料','pa-soft')+'</div>'+
 row('社区昵称',esc(state.profile.name))+row('个人简介',esc(state.profile.bio||'暂未填写'))+
 '<div class="pa-row"><div><strong>万大圣账号</strong><p>'+accountLabel+'</p></div>'+btn('switch','切换账号'+arrow)+'</div></section>'+
 '<section class="pa-sheet"><div class="pa-between"><h2>身份认证</h2>'+link('#account/identity','查看全部 '+arrow)+'</div>'+
 row('实名认证',verified()?'个人 · 已通过':'未认证',pages.real.route,verified()?'查看记录':'去认证')+roleRow('dev')+roleRow('dis')+'</section></div>'+
 '<section class="pa-sheet pa-quick"><h2>常用服务</h2><div>'+
 [['https://dev-developer.callwan.cn/my/plugins','code','我的插件'],['#requests/mine','clipboard-list','我发布的需求'],['#account/distribution','users','我的分销记录'],[pages.points.route,'coins','我的积分']]
 .map(([url,glyph,label])=>link(url,i(glyph,21)+label+arrow,'pa-shortcut')).join('')+'</div></section>'
}
function edit(){
 const u=state.profile;
 show('编辑资料','<form id="pa-edit">'+
  '<div class="pa-editor-face"><button type="button" class="pa-portrait" aria-label="选择头像图片">'+pcard()+'</button>'+
  '<div class="pa-upload"><div>'+btn('pick-image','上传头像','pa-soft')+btn('reset-image','恢复默认','pa-reset')+'</div>'+
  '<small id="pa-formats">支持 JPG、PNG、WebP，最大 5 MB</small>'+
  '<input type="file" hidden accept="image/png,image/webp,image/jpeg" id="pa-img" aria-label="头像文件"></div></div>'+
  '<div class="pa-adjust" hidden><span>缩放</span><input type="range" min="1" max="3" step="0.01" value="1" aria-label="头像缩放"><small>拖动头像调整位置</small></div>'+
  '<label>社区昵称<input required maxlength="16" name="nickname" value="'+esc(u.name)+'" autocomplete="off"></label>'+
  '<label>个人简介<textarea name="bio" maxlength="88" rows="3" placeholder="写下你感兴趣的话题">'+esc(u.bio)+'</textarea></label>'+
  '<p class="pa-error" role="status"></p><div class="pa-end">'+btn('close','取消','pa-soft')+'<button class="pa-main">保存资料</button></div></form>','pa-edit-modal');
 setupAvatar(modal.querySelector('#pa-edit'));
}
function setupAvatar(form){
 const select=s=>form.querySelector(s),input=select('#pa-img'),preview=select('.pa-portrait'),img=select('.pa-face');
 const adjust=select('.pa-adjust'),zoom=select('input[type=range]'),reset=select('.pa-reset'),submit=select('.pa-main'),err=select('.pa-error');
 const hint=select('#pa-formats'),formats=hint.textContent;
 function reading(busy){
  submit.disabled=busy;
  if(busy)hint.innerHTML=waiting('正在读取图片');
  else hint.textContent=formats;
 }
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=384;
 canvas.setAttribute('aria-label','拖动或使用方向键调整头像');
 canvas.tabIndex=0;
 const ctx=canvas.getContext('2d');
 let lastEdge,photo=null,version=0,x=0,y=0,drag=null;
 const clamp=(v,min,max)=>Math.max(min,Math.min(v,max));
 function extent(){return Math.min(photo.naturalWidth,photo.naturalHeight)/Number(zoom.value)}
 function paint(){
  const edge=extent();lastEdge=edge;
  x=clamp(x,0,photo.naturalWidth-edge);
  y=clamp(y,0,photo.naturalHeight-edge);
  ctx.clearRect(0,0,384,384);
  ctx.drawImage(photo,x,y,edge,edge,0,0,384,384);
 }
 function setImage(next){
  photo=next;drag=null;
  form.classList.toggle('pa-cropping',!!photo);
  preview.hidden=!!photo;adjust.hidden=!photo;
  reset.hidden=!photo&&img.getAttribute('src')===defaultAvatar;
  if(!photo){canvas.remove();return}
  preview.after(canvas);
  zoom.value='1';
  x=(photo.naturalWidth-extent())/2;
  y=(photo.naturalHeight-extent())/2;
  paint();
 }
 setImage(null);
 preview.onclick=select('[data-pa=pick-image]').onclick=()=>input.click();
 reset.onclick=()=>{
  version++;reading(false);err.textContent='';
  img.src=defaultAvatar;setImage(null);
 };
 input.onchange=async()=>{
  const f=input.files[0];if(!f)return;
  input.value='';
  const id=++version;
  err.textContent='';
  if(!['image/png','image/webp','image/jpeg'].includes(f.type)||f.size>5*1024*1024){
   reading(false);
   err.textContent='请选择不超过 5 MB 的 JPG、PNG 或 WebP 图片。';return
  }
  reading(true);
  let url;
  try{
   const next=new Image();
   url=URL.createObjectURL(f);
   next.src=url;await next.decode();
   if(form.isConnected&&id===version)setImage(next);
  }catch{if(id===version)err.textContent='图片无法读取，请换一张重试。'}
  finally{if(url)URL.revokeObjectURL(url);if(id===version)reading(false)}
 };
 zoom.oninput=()=>{
  const edge=extent(),delta=(lastEdge-edge)/2;
  x+=delta;y+=delta;paint();
 };
 canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);
  drag={x,y,startX:e.clientX,startY:e.clientY};
 };
 canvas.onpointermove=e=>{
  if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
  const factor=extent()/canvas.clientWidth;
  x=drag.x-(e.clientX-drag.startX)*factor;y=drag.y-(e.clientY-drag.startY)*factor;paint();
 };
 canvas.onlostpointercapture=()=>{drag=null};
 canvas.onkeydown=e=>{
  const d={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[e.key];
  if(!d)return;
  e.preventDefault();x+=d[0]*extent()/40;y+=d[1]*extent()/40;paint();
 };
 form.readAvatar=()=>photo?canvas.toDataURL('image/webp',.93):img.getAttribute('src');
}
function roleAction(k){
 const stage=state[k].stage;
 if(k==='dis'&&stage==='未开通')return '去申请';
 if(k==='dis'&&stage==='需补充')return '重新提交';
 return ({'未开通':'去开通','需补充':'补充资料','审核中':'查看进度'})[stage]||'认证记录'
}
function statusTag(status){
 if(status==='已通过'||status==='已结算')return 'pa-tag pa-success';
 if(['需补充','审核中','待结算'].includes(status))return 'pa-tag pa-amber';
 return status==='未开通'?'pa-tag pa-inactive':'pa-tag'
}
function identity(){
 function role(k){
  const dev=k==='dev', {stage,history}=state[k], inactive=stage==='未开通';
  const note=!inactive?history[0][1]:dev?
   (verified()?'已实名认证，确认协议即可开通。':'首次开通时需验证个人信息。'):
   (verified()?'已实名认证，可直接提交申请。':'完成实名认证后，向 PolaWan 提交申请。');
  return '<article class="pa-role"><div class="pa-between"><span class="pa-symbol">'+i(dev?'code':'users',26)+'</span><span class="'+statusTag(stage)+'">'+stage+'</span></div>'+
   '<h3>'+roleLabels[k]+'</h3><p>'+(dev?'提交插件，查看调用情况。':'推荐企业客户，查看推广及佣金记录。')+'</p>'+
   '<div class="pa-reason">'+esc(note)+'</div>'+
   '<div class="pa-between"><small>'+(inactive?'':date(history[0][2])+' 更新')+'</small>'+link('#account/identity/'+k,roleAction(k),inactive||stage==='需补充'?'pa-main':'pa-soft')+'</div></article>'
 }
 return '<section class="pa-sheet"><h1>身份认证</h1><div class="pa-row"><span class="pa-symbol">'+i('shield',25)+'</span><div><strong>实名认证</strong><p>万大圣账号 · '+accountLabel+'</p></div>'+
 (verified()?link(pages.real.route,i('check',15)+'已通过'+arrow,statusTag('已通过')):link(pages.real.route,'去认证','pa-main'))+'</div></section><div class="pa-cols">'+role('dev')+role('dis')+'</div>'+
 '<section class="pa-sheet"><h2>相关服务</h2>'+row('开发者工作台','管理已提交的插件，查看调用情况。','https://dev-developer.callwan.cn/','进入工作台')+row('分销合作',hasRole('dis')?'可生成专属邀请码。':'认证通过后，可使用专属邀请码推荐客户。','#ep-partner-dis','了解合作方式')+'</section>'
}
function switchAccount(){
 const accountLink=(fresh,title,kind)=>{
  const params=new URLSearchParams(location.search);
  if(fresh)params.set('account','new');else params.delete('account');
  const profile=fresh===newAccount?state.profile:accountData(fresh)?.profile;
  const label=pcard(profile||{})+'<div><strong>'+esc(profile?.name||title)+'</strong><p>万大圣账号 · '+kind+'</p></div>';
  if(fresh===newAccount)return '<div class="pa-row pa-choose">'+label+'<span class="pa-tag">当前账号</span></div>';
  return link('?'+esc(params.toString())+'#account',label+arrow,'pa-row pa-choose')
 };
 show('切换账号',accountLink(false,'极光','常用账号')+accountLink(true,'星云','新注册账号'))
}
function realInfo(){
 return '<div class="pa-verified">'+i('shield',25)+'<div><strong>'+accountLabel+'</strong><p>已通过万大圣实名认证</p></div></div>'
}
function realRecord(){
 show('实名认证',realInfo()+row('账号类型',accountLabel)+row('认证方式','万大圣个人实名认证')+'<div class="pa-end">'+btn('close','知道了','pa-main')+'</div>')
}
function verification(role,next){
 const dis=role==='dis',needs=!verified(),name=roleLabels[role];
 const title=dis?'分销伙伴认证':role?'开通'+name:'验证个人信息';
 const text=dis?'请填写与身份证一致的姓名和证件号码。':role?'提交插件，查看调用情况。':'完成万大圣实名认证后，发布需求和开通伙伴身份无需重复验证。';
 const action=dis?'下一步':role?(needs?'验证并开通':'确认开通'):'验证并完成';
 const agreement=role==='dev'?name:'实名认证服务';
 const input=(key,label,placeholder,length,attrs='')=>`<div class="pa-field">
   <label for="pa-${key}">${label}</label>
   <div class="pa-inline"><input id="pa-${key}" name="${key}" maxlength="${length}" autocomplete="off" placeholder="${placeholder}" aria-describedby="err-${key}" ${attrs} required>
   ${key==='otp'?btn('code','获取验证码'):''}</div><p class="pa-error" role="alert" id="err-${key}"></p></div>`;
 show(title,(dis?disSteps(false):'')+`<p class="pa-intro">${text}</p>
  <form id="pa-verify" method="dialog" autocomplete="off" novalidate>
   ${needs?`${input('realName','真实姓名','请输入姓名',50)}
    ${input('documentNo','身份证号','请输入 18 位身份证号',18,'spellcheck="false" autocapitalize="characters"')}
    ${dis?'':input('otp','短信验证码 <small>'+accountLabel+'</small>','点击获取后自动填入',6,'readonly')}`:realInfo()}
   <div><div class="pa-consent"><input type="checkbox" name="agree" aria-describedby="err-agree" id="pa-agree" required>
    <div><label for="pa-agree">我已阅读并同意</label>${btn('terms','《'+agreement+'协议》','pa-link','aria-expanded="false" aria-controls="pa-terms"')}</div></div>
    <p class="pa-error" role="alert" id="err-agree"></p>
    <p id="pa-terms" hidden>${role==='dev'?'仅提交有权发布的插件，确保接口和定价信息真实、准确。':''}实名认证用于核验账号持有人身份。</p></div>
   <div class="pa-end">${btn('close','取消','pa-soft')}<button type="submit" class="pa-main">${action}</button></div>
  </form>`,'pa-verification');
 const form=modal.querySelector('#pa-verify'),f=form.elements;
 const error=(field,message='')=>{
  field.setAttribute('aria-invalid',String(!!message));
  form.querySelector('#err-'+field.name).textContent=message
 };
 form.oninput=e=>{
  if(e.target===f.otp)f.otp.value=f.otp.value.replace(/\D/g,'');
  if(e.target===f.documentNo)f.documentNo.value=f.documentNo.value.replace(/x/g,'X');
  error(e.target)
 };
 let code='',until=0;
 function send(){
  const button=form.querySelector('[data-pa=code]');
  if(!button||button.disabled)return;
  code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
  f.otp.value=code;error(f.otp);
  until=Date.now()+60000;
  function tick(){
   if(!form.isConnected||!modal.open)return;
   const seconds=Math.max(0,Math.ceil((until-Date.now())/1000));
   button.disabled=seconds>0;
   button.textContent=seconds?seconds+' 秒后重发':'重新获取';
   if(seconds)setTimeout(tick,1000)
  }
  tick()
 }
 form.onclick=e=>{
  const button=e.target.closest('[data-pa]'),act=button?.dataset.pa;
  if(act==='code')send();
  else if(act==='terms'){
   const terms=form.querySelector('#pa-terms');
   terms.hidden=!terms.hidden;button.setAttribute('aria-expanded',String(!terms.hidden))
  }
 };
 form.onsubmit=e=>{
  e.preventDefault();
  if(needs){
   const person=f.realName.value.trim();
   error(f.realName,/^\p{L}[\p{L} ·.‧'-]*\p{L}$/u.test(person)?'':'请输入正确的姓名');
   error(f.documentNo,/^\d{17}[\dX]$/.test(f.documentNo.value)?'':'请输入 18 位身份证号，末位可以是 X');
   if(f.otp)error(f.otp,!code?'请先获取验证码':code!==f.otp.value?'验证码不正确，请重新输入':'');
  }
  error(f.agree,f.agree.checked?'':'请先阅读并同意协议');
  const invalid=form.querySelector('[aria-invalid="true"]');
  if(invalid){invalid.focus();return}
  if(!logged()){closeView();return}
  state.real=true;
  if(dis){
   if(!save()){state.real=false;error(f.agree,'无法保存实名状态，请检查浏览器存储后重试。');return}
   form.reset();refreshIdentity();distributionApplication();return
  }
  const msg=role?name+'已开通':'实名认证已完成';
  if(role==='dev')state.dev={stage:'已通过',history:[['确认开通',name+'身份已开通。',Date.now()]]};
  // Never save the form fields or verification code.
  save();header();
  closeView();
  if(isPage(current))route(current);
  tip(msg);
  next?.();
 }
}
function disSteps(ready){
 return '<div class="pa-dis-steps" aria-label="分销伙伴认证步骤">'+
  '<span '+(ready?'':'aria-current="step"')+'><b>'+(ready?i('check',15):'1')+'</b>实名认证</span>'+
  '<span '+(ready?'aria-current="step"':'')+'><b>2</b>提交申请</span></div>'
}
function refreshIdentity(){
 header();
 const panel=root.querySelector('.pa-content');
 if(panel&&current.startsWith('account'))panel.innerHTML=current.startsWith('account/identity')?identity():profile()
}
function distributionApplication(){
 const previous=state.dis;
 if(!verified())return verification('dis');
 if(previous.stage==='审核中'||previous.stage==='已通过')return record(false);
 const returned=previous.stage==='需补充';
 show('分销伙伴认证',disSteps(true)+`
  <form id="pa-dis-apply">
   <div class="pa-dis-user">${pcard()}<div><strong>${esc(state.profile.name)}</strong><small>万大圣账号</small></div>
    <span>${i('shield',16)}已实名认证</span></div>
   ${returned?'<p class="pa-dis-return">退回原因　'+esc(previous.history[0]?.[1])+'</p>':''}
   <p>使用当前账号的实名信息申请分销伙伴。PolaWan 审核通过后，即可生成专属邀请码。</p>
   <div class="pa-dis-agreement">提交即表示同意${btn('terms','《分销伙伴协议》','pa-link','aria-expanded="false" aria-controls="pa-terms"')}
    <p id="pa-terms" hidden>实名信息用于核验分销伙伴身份。通过本人专属邀请码推荐客户，按实际成交记录结算佣金。</p>
   </div>
   <p class="pa-error" role="alert"></p>
   <div class="pa-end">${btn('close','取消','pa-soft')}<button class="pa-main" type="submit">${returned?'重新提交':'提交申请'}</button></div>
  </form>`,'pa-verification');
 const form=modal.querySelector('#pa-dis-apply');
 form.querySelector('[data-pa=terms]').onclick=e=>{
  const terms=form.querySelector('#pa-terms');
  terms.hidden=!terms.hidden;e.currentTarget.setAttribute('aria-expanded',String(!terms.hidden))
 };
 form.onsubmit=e=>{
  e.preventDefault();
  if(!form.isConnected)return;
  if(!logged()){closeView();return}
  if(!verified()||state.dis.stage!==previous.stage)return distributionApplication();
  const entry=[returned?'重新提交':'提交申请','已使用实名信息提交，等待 PolaWan 审核。',Date.now()];
  state.dis={...previous,stage:'审核中',subject:'个人',history:[entry,...previous.history]};
  if(!save()){
   state.dis=previous;
   form.querySelector('.pa-error').textContent='未能保存申请，请检查浏览器存储后重试。';return
  }
  refreshIdentity();record(false)
 }
}
function record(dev){
 const role=dev?state.dev:state.dis;
 const pending=!dev&&role.stage==='审核中';
 const status=pending?'<div class="pa-verified pa-dis-status">'+i('shield',26)+'<div><strong>审核中</strong><p>审核通过后，即可生成专属邀请码。</p></div></div>':'';
 show(dev?'开发者伙伴认证':'分销伙伴认证',status+'<ol class="pa-record">'+role.history.map(([title,desc,time])=>'<li><strong>'+esc(title)+'</strong><small>'+date(time)+'</small><p>'+esc(desc)+'</p></li>').join('')+'</ol>'+
 '<div class="pa-end">'+(dev?link('https://dev-developer.callwan.cn/','进入工作台','pa-main'):btn('close','知道了','pa-main'))+'</div>')
}
function distribution(){
 const orders=Array.isArray(state.dis.orders)?state.dis.orders:[];
 return '<section class="pa-sheet"><div class="pa-between"><h1>我的分销记录</h1>'+link('#account','返回基本资料'+arrow)+'</div>'+
  (orders.length?'<p class="pa-fund-note">客户使用你的邀请码注册后，成交记录会显示在这里。推广佣金按月结算。</p>'+
   '<table class="pa-fund-orders"><thead><tr><th>客户</th><th>成交金额</th><th>结算状态</th></tr></thead><tbody>'+
    orders.map(([name,amount,status])=>'<tr><th scope="row">'+esc(name)+'</th><td>'+esc(amount)+'</td><td><span class="'+statusTag(status)+'">'+esc(status)+'</span></td></tr>').join('')+
   '</tbody></table>':window.PWState.block('empty',{
    size:'inline',title:'暂无分销记录',description:'受邀客户成交后，你可以在这里查看成交金额和结算状态。',
    action:{label:'去邀请客户',href:'#ep-partner-dis'}
   }))+'</section>';
}
function emptyInbox(hasRead){
 const hints={
  全部:'你会在这里收到系统通知、互动提醒和积分变动消息。',
  系统:'账号和服务的重要通知会显示在这里。',
  互动:'有人回复或点赞你的帖子时，你会收到提醒。',
  需求:'开发者应答你发布的需求后，你会收到提醒。',
  积分:'获得或使用积分后，你可以在这里查看变动通知。'
 };
 const readOnly=onlyUnread&&hasRead;
 return window.PWState.block('messages',{
  size:'inline',
  title:readOnly?'没有未读消息':'暂无'+(category==='全部'?'':category)+'消息',
  description:readOnly?'当前消息都已读完，可以回看之前的通知。':hints[category],
  action:readOnly?btn('show-read','查看已读消息','pa-main'):inbox().length?btn('show-all','查看全部消息','pa-main'):undefined
 })
}
function selectInbox(next,unreadOnly){
 category=next;onlyUnread=unreadOnly;
 current=category==='需求'?'messages/requests':'messages';
 history.replaceState({...history.state,pwInbox:{category,onlyUnread}},'','#'+current);
 messages()
}
function messages(){
 const all=inbox().filter(m=>category==='全部'||category===m.type);
 const list=onlyUnread?all.filter(m=>!m.read):all;
 const glyph={'互动':'message-circle','需求':'clipboard-list','积分':'coins','系统':'bell'};
 root.innerHTML='<div class="wrap pa-grid"><aside class="pa-rail"><h2>消息中心</h2>'+groups.map((g,k)=>{
 const cnt=unread().filter(m=>!k||m.type===g).length;
 return btn('category'+k,i(glyph[g]||'rows-3',20)+'<span>'+g+'<span class="pn-msg-word">消息</span></span>'+(cnt?'<em>'+cnt+'</em>':''),'pa-nav'+(g===category?' is-on':''))
 }).join('')+'</aside><div class="pa-sheet pa-inbox"><div class="pa-between"><h1>'+category+'消息</h1><div class="pa-inbox-ops"><label><input type="checkbox" '+(onlyUnread?'checked':'')+' id="pa-unread">只看未读</label>'+btn('all',i('checks')+(category==='全部'?'全部已读':'本类全部已读'),'pa-soft',all.some(m=>!m.read)?'':'disabled')+'</div></div>'+
 (list.length?list.map(m=>'<article class="pa-msg '+(m.read?'is-read':'')+'"><span class="pa-symbol">'+i(glyph[m.type]||'bell',21)+'</span><button data-pa="read-'+esc(m.id)+'" class="pa-msg-content"><strong>'+esc(m.title)+'</strong><p>'+esc(m.text)+'</p><small>'+date(m.time)+'</small></button>'+(m.read?'<small>已读</small>':btn('mark-'+esc(m.id),'标为已读'))+'</article>').join(''):emptyInbox(all.length>0))+'</div></div>'
}
function route(id){
 hide();if(modal.open){modal.close();modal.replaceChildren()}
 current=id;
 markCurrent();
 if(!isPage(id)){root.hidden=true;root.replaceChildren();return}
 root.hidden=false;
 window.scrollTo({top:0,behavior:'instant'});
 if(!logged()){
   root.innerHTML='<div class="wrap">'+window.PWState.block('login',{
    size:'page',title:inboxPage()?'登录后查看消息':'登录后查看个人设置',
    description:inboxPage()?'查看与你有关的通知和互动。':'管理个人资料和身份认证。',
    action:btn('enter','登录 / 注册','pa-main')
   })+'</div>';
   auth();return;
 }
 if(inboxPage()){
   const previous=history.state?.pwInbox;
   category=id==='messages/requests'?'需求':previous?.category||'全部';
   onlyUnread=!!previous?.onlyUnread;
   suppressCards();
   document.title='消息中心 · PolaWan';messages();
   if(previous?.y)window.scrollTo({top:previous.y,behavior:'instant'});
   return
 }
 const sales=id==='account/distribution';
 const active=id.startsWith('account/identity')?1:0;
 const showSales=sales&&hasRole('dis');
 document.title=(showSales?'我的分销记录':active?'身份认证':'个人设置')+' · PolaWan';
 const panel=showSales?distribution:active?identity:profile;
 root.innerHTML='<div class="wrap pa-grid">'+rail(active)+'<div class="pa-content">'+panel()+'</div></div>';
 if(id==='account/edit')edit();
 if('#'+id===pages.real.route)verified()?realRecord():verify();
 if(/^account\/identity\/(dev|dis)$/.test(id)){
  const role=id.split('/').pop();
  if(role==='dis')distributionApplication();
  else if(state.dev.stage==='未开通')verification('dev');
  else record(true);
 }
 if(sales&&!showSales)requireRole('dis',()=>{location.hash='#account/distribution'});
}
function closeView(){
 modal.close();modal.replaceChildren();afterLogin=null;
 if(current==='account/edit'||current.startsWith('account/identity/')||(current==='account/distribution'&&!hasRole('dis'))){
  current=current.startsWith('account/identity/')?'account/identity':'account';
  history.replaceState(history.state,'','#'+current);
 }else if(!logged()&&isPage(current))location.hash='#community';
}
function read(id,follow){
 const item=inbox().find(m=>m.id===id);if(!item)return;
 if(follow&&item.type==='需求'){
   const need=item.need||item.hash?.match(/^#requests\/(?:view|detail)\/([^/]+)/)?.[1];
   if(need){
     if(inboxPage())history.replaceState({...history.state,pwInbox:{category,onlyUnread,y:scrollY}},'');
     hide();suppressCards();
     if(item.kind!=='response'){item.read=true;updateInbox()}
     window.PWCommunity.openRequest(need,item.kind==='response'?item.id:'');
     return
   }
 }
 item.read=true;updateInbox();
 if(follow){
   hide();
   if(!item.hash||item.id==='initial5'){
     show(esc(item.title),'<p class="pn-article">'+esc(item.text)+'</p>'+btn('close','知道了','pa-main pa-full'));
     return
   }
   if(item.hash===location.hash){if(isPage(current))route(current);else window.PWCommunity.route()}
   else if(item.hash.startsWith('#forum/post/'))window.PWRouter.openDetail(item.hash);
   else location.hash=item.hash;
 }
}
function login(){
 const fn=afterLogin;afterLogin=null;state.signedIn=true;modal.close();
 save();header();
 window.PWCommunity.repaint?.();
 if(isPage(current))route(current);else if(!fn&&!document.getElementById('community-root').hidden)window.PWCommunity.route();
 if(fn)fn();
 window.dispatchEvent(new Event('pw:authchange'));
}
function logout(){
 suppressCards();state.signedIn=false;save();hide();header();window.PWCommunity.repaint();
 if(current==='community'||current==='shop')window.PWCommunity.route();
 else location.hash=current.startsWith('shop/')?'#shop':'#community';
 window.dispatchEvent(new Event('pw:authchange'));
 tip('已退出登录')
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-pa]');
 if(!box.contains(e.target)||e.target.closest('a'))hide();
 if(el){
  const a=el.dataset.pa;
  if(a==='me'||a==='bell'){
   if(pinned===a)hide();
   else if(a==='bell'&&matchMedia('(hover:hover)').matches){hide();location.hash='#messages'}
   else {open(a);pinned=a}
  }else if(a==='enter')auth();
  else if(a==='login'||a==='register'||a==='login-other'){
   const consent=modal.querySelector('#pa-consent');
   if(consent&&!consent.checked){
    modal.querySelector('.pa-note').textContent='请先阅读并勾选用户协议和隐私政策';
    consent.focus();return;
   }
   if(a==='login')login();else loginOther();
  }
  else if(a==='gift'){hide();window.PWCheckinUI.openGift()}
  else if(a==='logout')logout();
  else if(a==='switch')switchAccount();
  else if(a==='verify')verify();
  else if(a==='sign'){
   hide();
   if(window.PWCheckinUI)window.PWCheckinUI.open();
   else if(window.PWCommunity.sign()&&document.getElementById('community-root').hidden)tip('签到成功，已获得 '+points().reward+' 积分')
  }else if(a==='close')closeView();
  else if(a==='show-read')selectInbox(category,false);
  else if(a==='show-all')selectInbox('全部',false);
  else if(a.startsWith('category'))selectInbox(groups[+a.slice(8)],onlyUnread);
  else if(a.startsWith('read-'))read(a.slice(5),true);
  else if(a.startsWith('mark-'))read(a.slice(5),false);
  else if(a==='all'){
   const filter=box.contains(el)||category==='全部'?null:category;
   inbox().forEach(m=>{if(!filter||m.type===filter)m.read=true});
   updateInbox();tip(filter?'本类消息已读':'消息已全部标为已读');
  }
 }
});
box.addEventListener('focusin',e=>{const host=e.target.closest('.pa-host');if(host&&e.target.matches(':focus-visible'))open(host.dataset.panel)});
box.addEventListener('focusout',()=>setTimeout(()=>{if(!box.contains(document.activeElement)&&!box.matches(':hover'))hide()},0));
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
document.addEventListener('pw:points',header);
root.addEventListener('change',e=>{if(e.target.id==='pa-unread')selectInbox(category,e.target.checked)});
modal.addEventListener('cancel',e=>{e.preventDefault();closeView()});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeView()}});
modal.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target,err=f.querySelector('.pa-error');
 if(f.id==='pa-edit'){
  if(f.querySelector('.pa-main').disabled)return;
  const name=f.nickname.value.trim();if(!name){err.textContent='请输入昵称';return}
  const prev=state.profile;
  state.profile={name,bio:f.bio.value.trim(),avatar:f.readAvatar()};
  if(!save()){state.profile=prev;err.textContent='当前存储空间不足，未保存修改。';return}
  closeView();header();window.PWCommunity.repaint();route('account');tip('资料已更新');
 }
});
document.addEventListener('click',e=>{
 const target=e.composedPath().find(n=>n.matches?.('a[href^="#"],[data-ep-invite]'));
 if(!target)return;
 if(target.matches('[data-ep-invite]')&&!hasRole('dis')){
   e.preventDefault();e.stopImmediatePropagation();requireRole('dis',()=>target.click());
   const alternate=modal.querySelector('.pa-login-alt');
   if(alternate)alternate.dataset.invite=String([...document.querySelectorAll('[data-ep-invite]')].indexOf(target));
   return
 }
 if(target.hash==='#account/distribution'&&!hasRole('dis')){
   e.preventDefault();e.stopImmediatePropagation();requireRole('dis',()=>{location.hash=target.hash});return
 }
 if(!logged()&&/^#(?:account|messages)(?:\/|$)/.test(target.hash)){
   e.preventDefault();e.stopImmediatePropagation();auth(()=>{location.hash=target.hash});
 }
},true);
window.PWA={answerEvents,pendingCards,suppressCards,markSeen,receive,unread,logged,isPage,route,auth,notify,tip,rail,newAccount,registeredAt:state.registeredAt,verified,hasRole,verify,requireRole,user:()=>({...state.profile})};
function verify(next){auth(()=>verified()?next?.():verification(null,next))}
function requireRole(role,next){
 auth(()=>{
   if(hasRole(role))return next?.();
   if(role==='dis')return distributionApplication();
   if(state.dev.stage==='未开通')verification('dev',next);
   else record(true);
 })
}
document.addEventListener('DOMContentLoaded',()=>{
 let index;
 try{index=sessionStorage.getItem('pw-resume-invite');sessionStorage.removeItem('pw-resume-invite')}catch{return}
 if(index!==null&&logged()&&!document.getElementById('ecosystem').hidden){
  document.querySelectorAll('[data-ep-invite]')[index]?.click()
 }
},{once:true});
header();
})();
