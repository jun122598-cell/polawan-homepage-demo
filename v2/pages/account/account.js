/* Shared identity, notifications and private pages for the browser-only prototype. */
(() => {
'use strict';
const box=document.getElementById('pw-account'), root=document.getElementById('pw-personal');
const icon=window.PWCommunity.icon;
const paths={
  bell:'<path d="M18 9a6 6 0 0 0-12 0c0 5-2.5 6-2.5 8h17c0-2-2.5-3-2.5-8ZM10 20a2.5 2.5 0 0 0 4 0"/>',
  wallet:'<path d="M19 8H5a2 2 0 0 1 0-4h13v4M3 6v12a2 2 0 0 0 2 2h15V8M21 12h-5a2 2 0 0 0 0 4h5Z"/>',
  shield:'<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5Z"/><path d="m9 11 2 2 4-4"/>',
  out:'<path d="M10 4H4v16h6M9 12h12m-5-5 5 5-5 5"/>',
  code:'<path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"/>',
  checks:'<path d="m2 12 4 4 8-9m-4 8 2 2 10-11"/>'
};
const i=(name,w=18)=>paths[name]?'<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>':icon(name,w);
const esc=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const key='pw-portal-id-v2';
const cards=[
 ['认证','分销伙伴认证需补充资料','请更新合作渠道说明，补充主要服务的客户类型。','#account/identity/dis'],
 ['互动','阿青设计 评论了你的帖子','先确认海报要放在哪里，这个问题很实用。','#forum/post/u1734567890012/comments'],
 ['需求','你的需求收到了新应答','海报批量生成有了新应答，查看对方提交的方案和附件。','#requests/detail/n3'],
 ['认证','开发者伙伴认证已通过','现在可以在工作台管理能力包了。','#account/identity/dev'],
 ['积分','社区积分已到账','欢迎加入 PolaWan 社区，获得 10 积分。','#shop/ledger'],
 ['系统','欢迎来到 PolaWan','完善个人资料，让更多人了解你。','#account/edit']
];
const state={signedIn:true,profile:{name:'林晓',bio:'产品设计师，关注 AI 创作与工作流。',avatar:'./assets/community/lin.svg'},
  messages:cards.map(([type,title,text,hash],idx)=>({type,title,text,hash,id:'initial'+idx,read:idx>2,time:Date.now()-[12,49,153,2800,3000,3100][idx]*60000})),
  dis:{stage:'需补充',subject:'个人',network:'本地零售与文创行业',history:[['资料退回','请补充主要服务的客户类型和推广渠道，并说明如何触达客户。',Date.now()-720000],['提交申请','分销伙伴 · 个人',Date.now()-85700000]]}
};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
const logged=()=>!!state.signedIn, isPage=id=>/^(?:messages|account)(?:\/|$)/.test(id);
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));return true}catch{return false}};
const date=t=>new Date(t).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
const since=t=>{const n=Math.round((Date.now()-t)/60000);return n<1?'刚刚':n<60?n+' 分钟前':n<1440?Math.floor(n/60)+' 小时前':date(t)};
const today=()=>new Date().toDateString();
const unread=()=>state.messages.filter(m=>!m.read);
const pcard=()=>'<img class="pa-face" src="'+esc(state.profile.avatar)+'" alt="">';
const points=()=>window.PWCommunity.points?.();
const link=(url,txt,cl='pa-link')=>'<a class="'+cl+'" href="'+url+'">'+txt+'</a>';
const btn=(act,txt,cl='pa-link',args='')=>'<button type="button" class="'+cl+'" data-pa="'+act+'" '+args+'>'+txt+'</button>';
const arrow=i('chevron-right',16);
const modal=document.createElement('dialog'), toast=document.createElement('div');
modal.className='pa-modal';modal.setAttribute('aria-labelledby','pa-title');toast.className='pa-toast';toast.hidden=true;toast.setAttribute('role','status');
document.body.append(modal,toast);
let tmr,popTimer,afterLogin,preview='',pinned='',current='',category='全部',onlyUnread=false;
function tip(message,ms=2300){toast.textContent=message;toast.hidden=false;clearTimeout(tmr);tmr=setTimeout(()=>toast.hidden=true,ms)}
function show(title,body,extra=''){
  hide();
  modal.className='pa-modal '+extra;
  modal.innerHTML='<div class="pa-modal-head"><h2 id="pa-title">'+title+'</h2>'+btn('close',i('x',21),'pa-icon','aria-label="关闭"')+'</div>'+body;
  if(!modal.open)modal.showModal();
}
function auth(fn){
  if(logged()){fn?.();return true}
  afterLogin=fn;
  show('登录 PolaWan','<div class="pa-login-art"></div><p>选择账号，继续访问社区与工作台</p><div class="pa-login-id">'+pcard()+'<div><strong>'+esc(state.profile.name)+'</strong><small>万大圣账号 · 体验账号</small></div>'+i('circle-check',22)+'</div>'+btn('login','使用此账号登录','pa-main pa-full')+'<p class="pa-note">登录后可同步查看社区动态与身份认证进度。</p>','pa-login');
  return false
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
    if(id===selected)node.setAttribute('aria-current','page');
    else node.removeAttribute('aria-current')
  })
}
const pages={points:{route:'#shop/points'},wallet:{route:'#account/wallet'}};
function brief({balance,earned,start,next,level,signed}){
  const units=n=>n.toLocaleString('zh-CN');
  const daily=signed?'<small class="pa-checked">'+i('check',15)+'已签到</small>':btn('sign','签到 +20','pa-sign');
  const progress='<div class="pa-points"><span>可用积分 <strong>'+units(balance)+'</strong></span><span>我的积分'+arrow+'</span></div>'+
    '<div class="pa-level"><span>成长等级 Lv.'+level+'</span><span>'+units(earned)+' / '+units(next)+'</span></div>'+
    '<div class="pa-track" role="progressbar" aria-label="成长积分" aria-valuetext="累计 '+units(earned)+' 积分，距下一级还差 '+units(next-earned)+' 积分" aria-valuenow="'+earned+'" aria-valuemin="'+start+'" aria-valuemax="'+next+'"><div></div></div>';
  return '<div class="pa-peek-id">'+pcard()+'<div><strong>'+esc(state.profile.name)+'</strong><small>'+i('badge-check',15)+'开发者伙伴</small></div>'+daily+'</div>'+
    '<div class="pa-credit">'+link(pages.points.route,progress,'pa-growth')+'</div>'+
    link('#community/user/7',i('user-round')+'我的主页'+arrow,'pa-menu')+
    link('#account/identity',i('shield')+'身份认证'+(state.dis.stage!=='已通过'?'<small>'+esc(state.dis.stage)+'</small>':'')+arrow,'pa-menu')+
    '<div class="pa-menu-foot">'+link('#account',i('circle-user-round',17)+'个人设置','pa-settings')+btn('logout',i('out',17)+'退出登录','pa-logout')+'</div>'
}
function bell(){
  const list=unread();
  return '<div class="pa-mini-head"><strong>未读消息</strong>'+(list.length?btn('all','全部已读'):'')+'</div>'+
    (list.length?list.slice(0,5).map(m=>btn('read-'+m.id,'<b>'+esc(m.title)+'</b><small>'+m.type+' · '+since(m.time)+'</small>','pa-brief')).join(''):'<p class="pa-finished">'+i('checks',25)+'已读完全部消息</p>')+
    link('#messages','进入消息中心 '+i('arrow-right',15),'pa-mini-bottom')
}
function header(){
  const count=unread().length,was=preview,pts=points();
  box.innerHTML=logged()?'<div class="pa-host" data-panel="bell">'+btn('bell',i('bell',22)+badge(count),'pa-icon pa-bell','aria-label="消息中心，'+count+' 条未读" aria-controls="pa-pop-bell" aria-expanded="false"')+'<section id="pa-pop-bell" class="pa-pop" hidden>'+bell()+'</section></div>'+
  '<div class="pa-host" data-panel="me">'+btn('me',pcard()+'<span>'+esc(state.profile.name)+'</span>'+i('chevron-down',14),'pa-head-user','aria-label="账号菜单" aria-controls="pa-pop-me" aria-expanded="false"')+'<section id="pa-pop-me" class="pa-pop" hidden>'+(pts?brief(pts):'')+'</section></div>':btn('enter','登录 / 注册','account');
  const track=box.querySelector('.pa-track');
  if(track){
    const {earned,start,next}=pts;
    track.firstElementChild.style.width=100*(earned-start)/(next-start)+'%';
  }
  markCurrent();
  if(was)open(was);
  for(const host of box.querySelectorAll('.pa-host')){
    host.onpointerenter=e=>{if(e.pointerType==='mouse')open(host.dataset.panel)};
    host.onpointerleave=e=>{if(e.pointerType==='mouse')popTimer=setTimeout(hide,220)};
  }
}
function notify(type,title,text,hash){
 state.messages.unshift({type,title,text,hash,id:Date.now().toString(36),read:false,time:Date.now()});
 save();header();if(current==='messages')messages();
}
function rail(active){
 const items=[['#account','circle-user-round','基本资料'],['#account/identity','shield','身份认证'],[pages.wallet.route,'wallet','我的钱包']];
 const nav=items.map(([href,glyph,label],idx)=>{
   const attrs=idx===active?'class="pa-nav is-on" aria-current="page"':'class="pa-nav"';
   const dot=idx===1&&logged()&&state.dis.stage==='需补充'?'<span class="pa-dot"></span>':'';
   return '<a href="'+href+'" '+attrs+'>'+i(glyph,20)+label+dot+'</a>';
 }).join('');
 return '<aside class="pa-rail pa-account-rail" aria-label="个人设置"><h2>个人设置</h2>'+nav+'</aside>';
}
function avatarHero(){
 return '<div class="pa-hero">'+pcard()+'<div><h1>'+esc(state.profile.name)+' '+i('badge-check',22)+'</h1><p>'+esc(state.profile.bio||'社区成员')+'</p></div></div>'
}
function row(title,detail,url,act){
 return '<div class="pa-row"><div><strong>'+title+'</strong><p>'+detail+'</p></div>'+(url?link(url,act+arrow):'')+'</div>'
}
function profile(){
 return avatarHero()+'<div class="pa-cols"><section class="pa-sheet"><div class="pa-between"><h2>基本资料</h2>'+link('#account/edit',i('pen-line',16)+'编辑资料','pa-soft')+'</div>'+
 row('社区昵称',esc(state.profile.name))+row('个人简介',esc(state.profile.bio||'暂未填写'))+row('登录方式','万大圣账号 · 已绑定')+'</section>'+
 '<section class="pa-sheet"><div class="pa-between"><h2>身份认证</h2>'+link('#account/identity','查看全部 '+arrow)+'</div>'+
 row('实名认证','个人 · 已通过')+row('开发者伙伴','已认证','#account/identity/dev','查看记录')+row('分销伙伴',state.dis.stage==='需补充'?'需补充 · 合作渠道说明':state.dis.stage,'#account/identity/dis',state.dis.stage==='需补充'?'去补充':'查看进度')+'</section></div>'
}
function edit(){
 const u=state.profile;
 show('编辑资料','<form id="pa-edit"><div class="pa-editor-face">'+pcard()+'<label class="pa-soft" tabindex="0">更换头像<input type="file" hidden accept="image/png,image/webp,image/jpeg" id="pa-img"></label></div><label>社区昵称<input required maxlength="16" name="nickname" value="'+esc(u.name)+'" autocomplete="off"></label><label>个人简介<textarea name="bio" maxlength="88" rows="3" placeholder="写下你感兴趣的话题">'+esc(u.bio)+'</textarea></label><p class="pa-error" role="status"></p><div class="pa-end">'+btn('close','取消','pa-soft')+'<button class="pa-main">保存资料</button></div></form>')
}
function identity(){
 const approved=state.dis.stage==='已通过';
 function role(dev){
   const stage=dev?'已通过':state.dis.stage;
   return '<article class="pa-role"><div class="pa-between"><span class="pa-symbol">'+i(dev?'code':'users',26)+'</span><span class="pa-tag '+(stage==='需补充'?'pa-amber':'')+'">'+stage+'</span></div>'+
    '<h3>'+(dev?'开发者伙伴':'分销伙伴')+'</h3><p>'+(dev?'提交能力包，管理调用与收益。':'推荐企业客户，查看推广及佣金记录。')+'</p>'+
    '<div class="pa-reason">'+(dev?'个人认证已通过，可进入开发者工作台。':esc(state.dis.history[0][1]))+'</div>'+
    '<div class="pa-between"><small>'+date(dev?state.messages.find(m=>m.id==='initial3').time:state.dis.history[0][2])+' 更新</small>'+link(dev?'#account/identity/dev':'#account/identity/dis',stage==='需补充'?'补充资料':stage==='审核中'?'查看进度':'认证记录',stage==='需补充'?'pa-main':'pa-soft')+'</div></article>'
 }
 return '<section class="pa-sheet"><h1>身份认证</h1><div class="pa-row"><span class="pa-symbol">'+i('shield',25)+'</span><div><strong>实名认证</strong><p>万大圣账号 · 个人</p></div><span class="pa-tag">'+i('check',15)+'已通过</span></div></section><div class="pa-cols">'+role(true)+role(false)+'</div>'+
 '<section class="pa-sheet"><h2>相关服务</h2>'+row('开发者工作台','管理已提交的能力包，查看账单和收益。','#workbench','进入工作台')+row('分销合作',approved?'可生成专属邀请码。':'认证通过后，可使用专属邀请码推荐客户。','#ep-partner-dis','了解合作方式')+'</section>'
}
function record(dev){
 const history=dev?[['认证通过','开发者伙伴身份已开通。',state.messages.find(m=>m.id==='initial3').time],['提交申请','开发者伙伴 · 个人',Date.now()-86400000*3]]:state.dis.history;
 const amend=!dev&&state.dis.stage==='需补充';
 show(dev?'开发者伙伴认证':'分销伙伴认证','<ol class="pa-record">'+history.map(([title,desc,time])=>'<li><strong>'+title+'</strong><small>'+date(time)+'</small><p>'+esc(desc)+'</p></li>').join('')+'</ol>'+
 (amend?'<form id="pa-resubmit"><label>合作渠道说明<textarea required rows="4" maxlength="360" name="network" placeholder="填写客户类型、推广渠道及触达方式">'+esc(state.dis.network)+'</textarea></label><p class="pa-error" role="status"></p><div class="pa-end">'+btn('close','取消','pa-soft')+'<button class="pa-main">重新提交</button></div></form>':
 '<div class="pa-end">'+(dev?link('#workbench','进入工作台','pa-main'):btn('close','知道了','pa-main'))+'</div>'))
}
function wallet(){
 return '<section class="pa-sheet"><h1>我的钱包</h1><div class="pa-vault"><p>可用余额（元）</p><strong>0.00</strong><small>收入结算后，资金变动会记录在这里。</small></div><div class="pa-between"><h2>资金流水</h2>'+link('#workbench','查看业务账单 '+arrow)+'</div><div class="pa-finished">'+i('wallet',28)+'暂无资金流水</div></section>'
}


const groups=['全部','互动','需求','认证','积分','系统'];
function messages(){
 const all=state.messages.filter(m=>category==='全部'||category===m.type);
 const list=onlyUnread?all.filter(m=>!m.read):all;
 const glyph={'互动':'message-circle','需求':'clipboard-list','认证':'shield','积分':'coins','系统':'bell'};
 root.innerHTML='<div class="wrap pa-grid"><aside class="pa-rail"><h2>消息中心</h2>'+groups.map((g,k)=>{
 const cnt=unread().filter(m=>!k||m.type===g).length;
 return btn('category'+k,i(glyph[g]||'rows-3',20)+(k?g+'消息':'全部消息')+(cnt?'<em>'+cnt+'</em>':''),'pa-nav'+(g===category?' is-on':''))
 }).join('')+'</aside><div class="pa-sheet pa-inbox"><div class="pa-between"><h1>'+category+'消息</h1><div class="pa-inbox-ops"><label><input type="checkbox" '+(onlyUnread?'checked':'')+' id="pa-unread">只看未读</label>'+btn('all',i('checks')+(category==='全部'?'全部已读':'本类全部已读'),'pa-soft',all.some(m=>!m.read)?'':'disabled')+'</div></div>'+
 (list.length?list.map(m=>'<article class="pa-msg '+(m.read?'is-read':'')+'"><span class="pa-symbol">'+i(glyph[m.type]||'bell',21)+'</span><button data-pa="read-'+m.id+'" class="pa-msg-content"><strong>'+esc(m.title)+'</strong><p>'+esc(m.text)+'</p><small>'+date(m.time)+'</small></button>'+(m.read?'<small>已读</small>':btn('mark-'+m.id,'标为已读'))+'</article>').join(''):'<div class="pa-finished">'+i('checks',26)+'没有未读消息</div>')+'</div></div>'
}
function route(id){
 hide();if(modal.open)modal.close();
 current=id;
 markCurrent();
 if(!isPage(id)){root.hidden=true;root.replaceChildren();return}
 root.hidden=false;
 window.scrollTo({top:0,behavior:'instant'});
 if(!logged()){
   root.innerHTML='<div class="pa-blank">'+btn('enter','登录 / 注册','pa-main')+'</div>';
   auth();return;
 }
 if(id==='messages'){
   category='全部';onlyUnread=false;
   document.title='消息中心 · PolaWan';messages();return
 }
 const active=id.includes('/identity')?1:id==='account/wallet'?2:0;
 document.title=['个人设置','身份认证','我的钱包'][active]+' · PolaWan';
 root.innerHTML='<div class="wrap pa-grid">'+rail(active)+'<div class="pa-content">'+[profile,identity,wallet][active]()+'</div></div>';
 if(id==='account/edit')edit();
 if(/^account\/identity\/(dev|dis)$/.test(id)) record(id.endsWith('dev'));
}
function closeView(){
 modal.close();afterLogin=null;
 if(current==='account/edit'||current.startsWith('account/identity/')){
  current=current==='account/edit'?'account':'account/identity';
  history.replaceState(history.state,'','#'+current);
 }else if(!logged()&&isPage(current))location.hash='#community';
}
function read(id,follow){
 const item=state.messages.find(m=>m.id===id);if(!item)return;
 item.read=true;save();header();
 if(current==='messages')messages();
 if(follow){
  hide();
  if(item.hash===location.hash){if(isPage(current))route(current);else window.PWCommunity.route()}
  else if(item.hash.startsWith('#forum/post/'))window.PWRouter.openDetail(item.hash);
  else location.hash=item.hash;
 }
}
function login(){
 const fn=afterLogin;afterLogin=null;state.signedIn=true;modal.close();
 const remind=state.remind!==today()&&!points().signed;
 state.remind=today();save();header();
 window.PWCommunity.repaint?.();
 if(isPage(current))route(current);else if(!fn&&!document.getElementById('community-root').hidden)window.PWCommunity.route();
 if(fn)fn();
 if(remind)tip('今日还未签到，可在头像菜单领取 20 积分',3800);
}
function logout(){
 state.signedIn=false;save();hide();header();window.PWCommunity.repaint();
 if(current==='community')window.PWCommunity.route();else location.hash='#community';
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
  else if(a==='login')login();
  else if(a==='logout')logout();
  else if(a==='sign'){
   if(window.PWCommunity.sign()&&document.getElementById('community-root').hidden)tip('签到成功，已获得 20 积分')
  }else if(a==='close')closeView();
  else if(a.startsWith('category')){category=groups[+a.slice(8)];messages()}
  else if(a.startsWith('read-'))read(a.slice(5),true);
  else if(a.startsWith('mark-'))read(a.slice(5),false);
  else if(a==='all'){
   const filter=box.contains(el)||category==='全部'?null:category;
   state.messages.forEach(m=>{if(!filter||m.type===filter)m.read=true});
   save();header();if(current==='messages')messages();tip(filter?'本类消息已读':'消息已全部标为已读');
  }
 }
});
box.addEventListener('focusin',e=>{const host=e.target.closest('.pa-host');if(host&&e.target.matches(':focus-visible'))open(host.dataset.panel)});
box.addEventListener('focusout',()=>setTimeout(()=>{if(!box.contains(document.activeElement)&&!box.matches(':hover'))hide()},0));
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
document.addEventListener('pw:points',header);
root.addEventListener('change',e=>{if(e.target.id==='pa-unread'){onlyUnread=e.target.checked;messages()}});
modal.addEventListener('cancel',e=>{e.preventDefault();closeView()});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeView()}});
modal.addEventListener('change',async e=>{
 if(e.target.id!=='pa-img')return;
 const f=e.target.files[0];if(!f)return;
 const err=modal.querySelector('.pa-error');
 try{
  if(f.size>8*1024*1024||!['image/png','image/jpeg','image/webp'].includes(f.type))throw Error();
  const bitmap=await createImageBitmap(f),size=Math.min(bitmap.width,bitmap.height),c=document.createElement('canvas');
  c.width=c.height=192;
  c.getContext('2d').drawImage(bitmap,(bitmap.width-size)/2,(bitmap.height-size)/2,size,size,0,0,192,192);bitmap.close();
  modal.querySelector('.pa-face').src=c.toDataURL('image/jpeg',.9);err.textContent='';
 }catch{err.textContent='请选用 8 MB 以内的 JPG、PNG 或 WebP 图片。'}
});
modal.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target,err=f.querySelector('.pa-error');
 if(f.id==='pa-edit'){
  const name=f.nickname.value.trim();if(!name){err.textContent='请输入昵称';return}
  const prev=state.profile;
  state.profile={name,bio:f.bio.value.trim(),avatar:f.querySelector('.pa-face').getAttribute('src')};
  if(!save()){state.profile=prev;err.textContent='当前存储空间不足，未保存修改。';return}
  closeView();header();window.PWCommunity.repaint();route('account');tip('资料已更新');
 }
 if(f.id==='pa-resubmit'){
  const v=f.network.value.trim();if(v.length<6||v===state.dis.network){err.textContent='请补充客户类型、推广渠道和触达方式。';return}
  state.messages.filter(m=>m.id==='initial0').forEach(m=>m.read=true);
  state.dis.stage='审核中';state.dis.network=v;
  state.dis.history.unshift(['重新提交','资料已提交，正在审核。',Date.now()],['补充合作渠道',v,Date.now()]);
  closeView();notify('认证','分销伙伴资料已重新提交','申请正在审核，可随时查看进度。','#account/identity/dis');
  route('account/identity');tip('已重新提交，可在身份认证中查看进度')
 }
});
document.addEventListener('click',e=>{
 const target=e.composedPath().find(n=>n.matches?.('a[href^="#"],[data-ep-invite]'));
 if(!target)return;
 if(target.matches('[data-ep-invite]')&&state.dis.stage!=='已通过'){
   e.preventDefault();e.stopImmediatePropagation();auth(()=>{location.hash='#account/identity/dis'});return
 }
 if(!logged()&&/^#(?:account|shop|workbench|messages)(?:\/|$)/.test(target.hash)){
   e.preventDefault();e.stopImmediatePropagation();auth(()=>{location.hash=target.hash});
 }
},true);
window.PWA={logged,isPage,route,auth,notify,rail,user:()=>({...state.profile})};
header();
})();
