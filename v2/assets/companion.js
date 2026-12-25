/* Global check-in and PolaWan Copilot. No separate points store. */
(() => {
'use strict';
const el=(s,root=document)=>root.querySelector(s);
const icon=(name,size=18)=>window.PWCommunity.icon(name,size);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const read=()=>window.PWCheckin.read();
const mount=(tag,id,html)=>{
  const node=document.createElement(tag);
  node.id=id;
  node.innerHTML=html;
  document.body.append(node);
  return node;
};
const params=new URLSearchParams(location.search);
const requested=params.get('panel');
const openWide=requested==='copilot'&&params.get('view')==='wide';
if(openWide)params.delete('view');
if(['checkin','copilot'].includes(requested)){
  params.delete('panel');
  history.replaceState(history.state,'',location.pathname+(params.size?'?'+params:'')+location.hash);
}
const sheet=mount('dialog','pw-checkin','');
sheet.setAttribute('aria-labelledby','pw-daily-title');
sheet.tabIndex=-1;
const giftButton=mount('button','pw-gift','<img src="./assets/welcome-gift.svg" alt=""><span>登录领积分</span>');
giftButton.type='button';
giftButton.setAttribute('aria-haspopup','dialog');
giftButton.hidden=read().loggedIn;
giftButton.addEventListener('click',()=>window.PWA.auth());
const markKey=()=> 'pw-daily-muted-'+read().account;
let muted='',gift=false,reminder;
function silence(){
  muted=read().today;
  try{localStorage.setItem(markKey(),muted)}catch{}
}
function dismiss(){
  silence();
  sheet.close();
}
function streakRow(signed,streak,reward){
  const pos=(signed?streak-1:streak)%7;
  const days=Array.from({length:7},(_,k)=>{
    const done=k<pos||(signed&&k===pos);
    const label=k===pos?'今天':k===pos+1?'明天':'第'+(k+1)+'天';
    return '<li class="'+(done?'is-signed ':'')+(k===pos?'is-today':'')+'"'+(k===pos?' aria-current="date"':'')+'><span>'+label+'</span>'+
      (done?'<i>'+icon('check',18)+'</i>':'<img src="./assets/star-point.svg" alt="">')+
      '<b>'+(done?'已签':'+'+reward)+'</b></li>';
  }).join('');
  return '<ol aria-label="连续七天签到进度">'+days+'</ol>';
}
function renderReward(celebrate=false){
  const {signed,streak,balance,reward,giftClaimed,giftReward}=read();
  const done=gift?giftClaimed:signed;
  const lead=gift?(done?'新人礼包已到账':'新人礼包'):(done?'签到成功':'今日签到');
  const text=gift?(done?'可前往积分商城兑换产品服务':'欢迎加入 PolaWan，每个账号限领一次'):
    (streak?'已连续签到 <b>'+streak+'</b> 天':'每天签到一次，积分可在商城兑换服务');
  const units=value=>value.toLocaleString('zh-CN');
  const art=gift?'./assets/welcome-gift.svg':'./assets/daily-calendar.svg';
  sheet.classList.toggle('pw-newcomer',gift);
  sheet.innerHTML='<div class="pw-daily-top"><div class="pw-daily-art" aria-hidden="true"><img src="'+art+'" alt=""><img src="./assets/star-point.svg" alt=""></div>'+
   '<div class="pw-daily-kicker">'+icon(done?'circle-check':gift?'gift':'coins',17)+lead+'</div>'+
   '<h2 id="pw-daily-title">'+(done?'已获得':gift?'领取':'签到领')+' <strong>'+units(gift?giftReward:reward)+'</strong> 积分</h2>'+
   '<p>'+text+'</p>'+
   '<button type="button" data-daily="later" aria-label="关闭'+(gift?'新人礼包':'签到弹窗')+'">'+icon('x',18)+'</button></div>'+
   '<div class="pw-daily-content">'+(gift?'':streakRow(signed,streak,reward))+
   '<div class="pw-available"><span>'+icon('coins',17)+'可用积分</span><strong>'+units(balance)+'</strong></div>'+
   '<p class="pw-field-error" role="alert" hidden></p>'+
   '<button class="pw-daily-main" data-daily="'+(done?'done':'claim')+'">'+(done?'完成':gift?'领取新人礼包':'立即签到')+'</button>'+
   (done?'<a href="#shop/points" data-daily="points">查看我的积分 '+icon('chevron-right',14)+'</a>':'<button class="pw-daily-skip" data-daily="skip">今天不再提醒</button>')+'</div>';
  sheet.classList.toggle('pw-daily-success',done);
  if(celebrate){
    sheet.classList.add('pw-daily-celebrate');
    sheet.focus({preventScroll:true});
  }
}
function openReward(isGift=false){
  if(!read().loggedIn)return window.PWA.auth(()=>openReward(isGift));
  if(sheet.open)return;
  hideChat(false);
  gift=isGift;
  sheet.classList.remove('pw-daily-celebrate');
  renderReward();
  sheet.showModal();
  sheet.focus({preventScroll:true});
  // The two reward types share one automatic prompt per account per calendar day.
  silence();
}
window.PWCheckinUI={open:()=>openReward(),openGift:()=>openReward(true)};
function remind(){
  clearTimeout(reminder);
  if(!document.getElementById('pw-gallery')?.hidden)return;
  const r=read();
  if(!r.loggedIn||r.signed||muted===r.today||chatOpen()||document.hidden)return;
  try{if(localStorage.getItem(markKey())===r.today)return}catch{}
  if(el('dialog[open]')||el('input:focus,textarea:focus,[contenteditable=true]:focus'))return;
  if(r.registeredToday){
    if(!r.giftClaimed&&r.giftReward>0)openReward(true);
  }else if(r.reward>0)openReward();
}
// A sign-in that also opens a form must not put a second modal over the first.
function queueReminder(){
  clearTimeout(reminder);
  reminder=setTimeout(remind,420);
}
document.addEventListener('close',e=>{
  if(e.target!==sheet&&e.target.matches('dialog')&&read().loggedIn)queueReminder();
},true);
sheet.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
sheet.addEventListener('click',e=>{
  if(e.target===sheet){
    const r=sheet.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
    return;
  }
  const cmd=e.target.closest('[data-daily]')?.dataset.daily;
  if(cmd==='claim'){
    const ok=gift?window.PWCheckin.claimGift():window.PWCheckin.claim();
    if(ok||(gift?read().giftClaimed:read().signed))renderReward(ok);
    else{
      const err=el('[role=alert]',sheet);
      err.hidden=false;err.textContent='积分未保存，请稍后再试。';
    }
  }else if(cmd)dismiss();
});
document.addEventListener('pw:points',()=>{if(sheet.open)renderReward()});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)return;
  if(sheet.open)renderReward();else queueReminder();
});


// The launcher belongs to the site shell even when the page changes skins.
const star='<span class="pw-north" aria-hidden="true"><svg viewBox="0 0 48 48" fill="white"><path d="M22 5Q25 20 40 23Q25 26 22 41Q19 26 4 23Q19 20 22 5Z"/><path d="M36 3Q37 9 43 10Q37 11 36 17Q35 11 29 10Q35 9 36 3Z"/></svg></span>';
const header=el('header.nav');
const trigger=mount('button','pw-copilot-toggle',star+'<span class="pw-ai-label">AI 助手</span>');
el('.userlinks > a[href="#workbench"]',header).before(trigger);
const closingTrigger=el('.closing-copy [aria-controls="pw-copilot"]');
let chatOpener=trigger;
trigger.setAttribute('aria-label','PolaWan AI 助手');
trigger.setAttribute('aria-controls','pw-copilot');
trigger.setAttribute('aria-expanded','false');
const pointLinks=[
  ['查看积分商城','#shop','shopping-bag'],
  ['查看我的积分','#shop/points','coins']
];
const questions=[
  ['rows-3','帮我比较 CallWan 和 MaaSWan'],
  ['badge-check','企业认证在哪里办理？'],
  ['chart-column','推荐营销工具，并告诉我如何发布需求']
];
const enlarge='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7"/></svg>';
const shrink='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="M19 10h-5V5m0 5 7-7M5 14h5v5m0-5-7 7"/></svg>';
const tool=(act,label,svg)=>'<button data-ai="'+act+'" type="button" aria-label="'+label+'">'+svg+'</button>';

const glyph=path=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="'+path+'"/></svg>';
const addChat=glyph('M5 3.5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2ZM12 7v7m-3.5-3.5h7');
const panelIcon=glyph('M5 3.5h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2ZM9 4v16');
const recentIcon=glyph('M3 4v5h5M3.5 9a9 9 0 1 1 .7 7.3M12 7.5V12l3 2');
const dockIcon=glyph('M4 4.5h16a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 18V6A1.5 1.5 0 0 1 4 4.5ZM15 5v14');
const plusIcon=glyph('M4 12h16M12 4v16');
const pauseIcon=glyph('M9 7v10m6-10v10');
const trashIcon=glyph('M4 6h16M9 6V3h6v3M6 6l1 14h10l1-14M10 10v6m4-6v6');
const chat=mount('aside','pw-copilot',
  '<div class="pw-grip" role="separator" tabindex="0" aria-orientation="vertical" aria-label="调整助手宽度"></div>'+
  '<div class="pw-history" id="pw-ai-history" role="region" aria-label="历史会话" hidden>'+
    '<div class="pw-ai-brand"><span></span>'+tool('fold','关闭历史会话',icon('x',18))+'</div>'+
    '<button class="pw-create" data-ai="new">'+addChat+'新建会话</button>'+
    '<div class="pw-thread-list"></div></div>'+
  '<div class="pw-ai-stage">'+
    '<div class="pw-ai-bar"><b></b>'+tool('new','新建会话',plusIcon)+tool('history','历史会话',recentIcon)+
      tool('dock','窗口吸附',dockIcon)+tool('expand','展开助手',enlarge)+tool('close','关闭助手',icon('x',18))+'</div>'+
    '<div class="pw-ai-room"><div class="pw-ai-welcome"><div class="pw-ai-comet">'+star+'<i></i><i></i></div>'+
      '<h2>今天想了解什么？</h2><p>我可以帮你挑选产品，找到办事入口。</p></div>'+
      '<div class="pw-ai-questions">'+questions.map(([glyph,q],index)=>'<button data-ai="prompt" data-preset="'+index+'"><i>'+icon(glyph,19)+'</i><span>'+q+'</span>'+icon('chevron-right',17)+'</button>').join('')+'</div>'+
      '<div class="pw-ai-log" role="log" aria-label="对话内容"></div></div>'+
    '<div class="pw-ai-bottom">'+
      '<div class="pw-ai-shortcuts" role="group" aria-label="积分快捷入口">'+
        pointLinks.map(([label,href,glyph])=>'<a href="'+href+'">'+icon(glyph,16)+label+'</a>').join('')+
      '</div>'+
      '<form class="pw-composer"><div class="pw-ai-input"><textarea aria-label="输入问题" placeholder=" " rows="2" maxlength="1000"></textarea><span class="pw-ai-hint" aria-hidden="true"></span></div>'+
      '<div class="pw-ai-actions"><span>Shift + Enter 换行</span><button type="submit" aria-label="发送" data-ai="send" disabled></button></div></form>'+
      '<div class="pw-ai-limit"></div></div>'+
  '</div>');
chat.hidden=true;
chat.setAttribute('aria-label','PolaWan Copilot');
const ai=s=>el(s,chat),field=ai('textarea'),send=ai('[data-ai=send]'),log=ai('.pw-ai-log'),room=ai('.pw-ai-room');
const expand=ai('[data-ai=expand]'),grip=ai('.pw-grip'),rail=ai('.pw-history'),historyButton=ai('[data-ai=history]');
const questionRow=ai('.pw-ai-questions'),bottom=ai('.pw-ai-bottom'),mobile=matchMedia('(max-width:760px)');
const chatOpen=()=>!chat.hidden;
const wide=()=>chat.classList.contains('pw-full');
const dock=ai('[data-ai=dock]'),fold=ai('[data-ai=fold]'),bar=ai('.pw-ai-bar'),brand=ai('.pw-ai-brand');
const floating=()=>chat.classList.contains('pw-floating');
let detached=false,position=null;
historyButton.setAttribute('aria-controls',rail.id);
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let hintTimer,hintIndex=0;
const examples=['问问 PolaWan…','哪款产品适合做营销海报？','在哪里提交插件？','签到积分怎么兑换服务？'];
function hint(){
  clearTimeout(hintTimer);
  const holder=ai('.pw-ai-hint');
  holder.replaceChildren();
  if(!chatOpen()||document.activeElement===field||field.value)return;
  const turns=current?.turns.length;
  if(reduce.matches||turns){holder.textContent=turns?'继续提问…':examples[0];return}
  [...examples[hintIndex++%examples.length]].forEach((ch,i)=>{
    const span=document.createElement('span');
    span.textContent=ch;span.style.animationDelay=i*45+'ms';holder.append(span);
  });
  hintTimer=setTimeout(hint,4900);
}
const identity=['查看身份认证','#account/identity'],market=['前往需求广场','#requests'],compare=['查看产品排行','#products'];
function match(q){
  if(/比较|对比|区别|选哪|差异|哪个产品/.test(q)||(/callwan/i.test(q)&&/maaswan/i.test(q)))return [
    '想直接做营销内容，选 CallWan。需要给自己的应用接入大模型，选 MaaSWan。',
    'CallWan 可以根据产品资料制作海报、营销 PPT 和短视频。MaaSWan 通过统一接口调用多个模型，适合对比效果、开发应用。比如要做新品海报，可以从 CallWan 的「海报视觉」开始。',
    [['了解 CallWan','#call-details'],['查看可用模型','#models']]];
  if(/企业认证|企业实名/.test(q))return ['打开右上角头像菜单，选择「身份认证」。','这里可以查看实名认证和伙伴身份进度。当前可办理个人实名认证，企业主体认证暂未提供独立入口。',[identity]];
  if(/签到|积分|兑换|等级/.test(q))return ['进入「社区 → 积分商城」，选中产品服务后点击「立即兑换」。','点右上角头像可以查看可用积分。每日签到可获得 20 积分，兑换后可以在「积分明细」里查看收支。',pointLinks];
  if(/分销|佣金/.test(q)&&/收益|记录|账单|结算|佣金/.test(q))return ['分销伙伴可以在「我的分销记录」查看成交记录。','从「个人设置」的「基本资料」进入，未开通分销伙伴身份时可先查看认证进度。',[['我的分销记录','#account/distribution'],identity]];
  if(/钱包|收益|账单|结算/.test(q))return ['插件收益趋势可在「工作台 → 调用分析」查看。','这里还可以查看成功调用次数和调用来源。',[['调用分析','https://dev-developer.callwan.cn/dashboard']]];
  if(/插件|能力包|提交能力|开发者|合作伙伴|分销|认证/.test(q))return ['从「开发者生态」进入合作模式，选择开发者伙伴或分销伙伴。','在工作台选择「我的插件」，登录 CallWan 开发者中心后即可提交插件、上传新版本和查看审核进度。',[identity,['我的插件','https://dev-developer.callwan.cn/my/plugins']]];
  if(/营销|推广|海报|callwan|视频|获客|ppt/i.test(q))return ['推荐用 CallWan 做营销内容。','在「海报视觉」填写产品卖点、目标人群和投放渠道，生成主视觉。如果需要团队协作，进入「需求广场」点击「发布需求」，写明交付物、预算和截止时间。',[['了解 CallWan','#call-details'],market]];
  if(/maas|模型|接口|api|调用/i.test(q))return ['MaaSWan 提供统一的模型接入方式。','可以先在官网比较不同模型，再根据自己的应用场景选择接口。建议用同一组任务对比输出质量和响应速度。',[['查看模型','#models'],['了解接入方式','#model-access']]];
  if(/需求|应答|合作|找人|招募/.test(q))return ['在社区的「需求广场」点击「发布需求」。','填写需求标题、目标、预算和交付时间。发布后在「我发布的」中查看应答，完成招募后可以关闭需求。',[market,['我发布的需求','#requests/mine']]];
  if(/发帖|帖子|论坛|社区|收藏|分享/.test(q))return ['打开交流论坛，点击右上角「发个帖子」。','可以添加图片或视频，选择内容分类后发布。点头像进入「我的主页」可以管理已发帖子和收藏。',[['进入论坛','#forum'],['我的主页','#community/user/7']]];
  return ['你想了解哪方面？','我可以帮你比较 CallWan 和 MaaSWan、查找认证入口，或说明怎样发布需求。也可以直接进入下面的页面。',[compare,identity,market]];
}

// Each choice continues the same thread. Destinations use the existing site router.
const guides={
  compare:{
    title:'你更想用 AI 做什么？',
    choices:[
      ['制作营销内容','用现有的产品资料，生成海报、营销 PPT 或短视频。','营销'],
      ['给应用接入模型','通过统一接口调用不同模型，对比效果和响应速度。','模型'],
      ['先了解两款产品的区别','对比适用人群、使用方式和交付结果。','对比']
    ]
  },
  marketing:{
    title:'你准备怎么完成这次营销？',
    choices:[
      ['自己制作海报','准备产品照片和卖点，用 CallWan 生成主视觉。','海报'],
      ['制作一份营销 PPT','整理产品优势，面向客户介绍方案。','营销 PPT'],
      ['找人协作交付','在需求广场发布任务，邀请开发者应答。','发布需求']
    ]
  },
  help:{
    title:'你想先了解哪一项？',
    choices:[
      ['产品选择','比较 CallWan 与 MaaSWan 的用途。','对比'],
      ['开发者合作','了解伙伴认证和插件提交流程。','开发者'],
      ['积分与兑换','查看签到奖励和可兑换服务。','积分']
    ]
  }
};
function response(turn){
  const q=turn.topic||turn.q;
  const [title,detail,links]=match(q);
  let guide;
  if(!turn.follow&&!turn.final){
    if(links[0]?.[1]==='#call-details'&&links[1]?.[1]==='#models')guide='compare';
    else if(/营销|推广|获客/.test(q)&&!(/海报|ppt|视频/i.test(q)))guide='marketing';
    else if(links[0]===compare)guide='help';
  }
  if(guide==='compare')return {title:'CallWan 帮你直接制作营销内容，MaaSWan 帮你给应用接入大模型。',guide};
  if(guide==='marketing')return {title:'可以用 CallWan 自己制作，也可以在需求广场找人协作。',guide};
  if(guide==='help')return {title:'我能帮你选择产品、了解伙伴合作，或找到积分入口。',guide};
  if(/ppt/i.test(q))return {title:'用 CallWan 的「营销 PPT」准备客户提案。',detail:'放入产品介绍、客户需求和案例，先生成提纲，再逐页确认卖点与配图。需要设计支持时，可以把页数、风格和交付时间写进需求。',links:[['了解 CallWan','#call-details'],market]};
  if(/海报/.test(q))return {title:'用 CallWan 的「海报视觉」制作营销海报。',detail:'上传产品照片，写清目标人群、主卖点和使用场景。先选画面比例，再生成两版主视觉，对比标题和产品在手机上的辨识度。',links:[['了解 CallWan','#call-details'],market]};
  return {title,detail,links};
}
function milestones(turn,answer){
  const category=answer.guide==='compare'?'产品对比':answer.guide==='marketing'?'营销协作':answer.guide?'站内服务':answer.links.map(item=>item[0]).join('、');
  return [
    ['messages-square','思考摘要',turn.follow?'根据你补充的方向整理建议。':'本次问题涉及'+category+'。'],
    ['rows-3',answer.guide==='compare'?'对比产品能力':'梳理可用服务',answer.guide==='compare'?'CallWan 提供营销创作工具，MaaSWan 提供模型接口。':answer.title],
    ['chart-column',answer.guide?'整理可选方向':'匹配站内入口',answer.guide?guides[answer.guide].choices.map(c=>c[0]).join('、')+'。':'相关入口包括'+category+'。']
  ];
}

// The time line belongs to each turn, so a background thread can finish after switching or reloading.
const stageMs=1300,processMs=stageMs*3;
const elapsed=t=>t.pausedAt??Math.max(0,Date.now()-t.start);
const isBusy=t=>t&&elapsed(t)<processMs;
const last=t=>t?.turns.at(-1);
const running=t=>isBusy(last(t))&&last(t).pausedAt==null;
const loadingStar=()=>'<img class="pw-state__art pw-ai-loading" src="'+window.PWState.artURL('loading')+'" alt="" draggable="false">';
const offline=()=>location.protocol!=='file:'&&window.PWState.isOffline();
const stateKey=()=> 'pw-copilot-history-'+(read().loggedIn?read().account:'guest');
let current=null,threads=[],tickTimer,pendingDelete=null;
function loadThreads(){
  current=null;pendingDelete=null;
  try{
    const saved=JSON.parse(localStorage.getItem(stateKey()));
    if(Array.isArray(saved)){
      threads=saved.filter(t=>Number.isSafeInteger(t.id)&&Array.isArray(t.turns)&&t.turns.length&&t.turns.every(v=>typeof v.q==='string'&&Number.isFinite(v.start)));
      syncConnection();
      return;
    }
  }catch{}
  threads=read().loggedIn?['在哪里提交插件？','哪款产品适合做营销海报？','签到积分怎么兑换服务？'].map((q,i)=>({id:i+1,turns:[{q,start:Date.now()-(i+1)*3600000}]})):[];
}
function save(){
  try{localStorage.setItem(stateKey(),JSON.stringify(threads))}catch{}
}
// Only network holds resume automatically. A user pause has no networkHold flag.
function syncConnection(){
  const disconnected=offline();
  let changed=false;
  for(const thread of threads){
    const turn=last(thread);
    if(disconnected&&running(thread)){
      turn.pausedAt=Math.min(processMs-1,elapsed(turn));
      turn.networkHold=true;
    }else if(!disconnected&&turn?.networkHold){
      turn.start=Date.now()-turn.pausedAt;
      delete turn.networkHold;delete turn.pausedAt;
    }else continue;
    changed=true;
  }
  if(!changed)return;
  save();
  if(!chatOpen())return;
  clearTimeout(tickTimer);
  // Keep drafts, custom answer fields and the selected conversation intact.
  if(running(current)||log.querySelector('.is-running'))render(false);
  else {listThreads();schedule()}
}
window.addEventListener('offline',syncConnection);
window.addEventListener('pw:reconnected',syncConnection);
function threadName(t){
  const q=t.turns[0].q;
  return ['CallWan 与 MaaSWan 对比','企业认证办理入口','营销工具与需求发布'][questions.findIndex(item=>item[1]===q)]||q;
}
function recentTime(start){
  const now=new Date(),date=new Date(start);
  const day=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());
  const days=(day(now)-day(date))/86400000;
  if(days<=0)return now-start<60000?'刚刚':'今天';
  if(days===1)return '昨天';
  if(days<=7)return '7 天内';
  if(days<=30)return '30 天内';
  return (date.getFullYear()===now.getFullYear()?'':date.getFullYear()+'/')+(date.getMonth()+1)+'/'+date.getDate();
}
function listThreads(){
  const full=wide(),limit=20;
  const row=t=>{
    const title=escapeText(threadName(t));
    if(pendingDelete===t.id)return '<div class="pw-confirm">删除此会话？<button data-ai="keep">取消</button><button data-ai="delete" data-id="'+t.id+'">删除</button></div>';
    const turn=last(t);
    const badge=running(t)?'<small>'+loadingStar()+'进行中</small>':turn.networkHold?'<small>等待网络</small>':turn.pausedAt!=null?'<small>已暂停</small>':full?'':'<small>'+recentTime(turn.start)+'</small>';
    return '<div class="pw-thread'+(t===current?' chosen':'')+'"><button data-ai="thread" data-id="'+t.id+'" title="'+title+'" aria-current="'+(t===current)+'">'+
      (full?icon('message-circle',16):'')+'<span>'+title+'</span>'+badge+'</button>'+
      '<button data-ai="remove" data-id="'+t.id+'" aria-label="删除会话" title="删除会话">'+trashIcon+'</button></div>';
  };
  const active=threads.filter(running);
  const empty=()=>window.PWState.block('messages',{
    size:'mini',title:'暂无历史会话',
    description:active.length?'当前会话结束后会显示在这里。':'发送消息后，可在这里继续之前的会话。',
    action:full||field.value?undefined:'<button type="button" data-ai="new">新建会话</button>'
  });
  const list=ai('.pw-thread-list');
  if(full){
    list.innerHTML=(active.length?'<h3>正在进行 <span>'+active.length+'</span></h3>'+active.map(row).join(''):'')+
      '<h3>历史会话</h3>'+(threads.filter(t=>!running(t)).map(row).join('')||empty());
  }else{
    list.innerHTML=threads.length?threads.slice(0,limit).map(row).join('')+
      '<p class="pw-recent-note">仅显示最近 '+limit+' 条对话</p>':empty();
  }
  historyButton.classList.toggle('has-tasks',!!active.length);
}
function setHistory(show){
  rail.hidden=!show;
  pendingDelete=null;
  historyButton.setAttribute('aria-expanded',String(show));
  chat.classList.toggle('pw-with-history',show);
  ai('.pw-ai-stage').inert=show&&!wide();
  if(show){
    ai('.pw-ai-brand > span').innerHTML=wide()?star+'PolaWan Copilot':'历史会话';
    fold.innerHTML=wide()?panelIcon:icon('x',18);
    fold.setAttribute('aria-label',wide()?'收起历史会话':'关闭历史会话');
    listThreads();
    ai('.pw-thread-list').scrollTop=0;
  }
}
function layout(){
  const isLanding=!current;
  chat.classList.toggle('pw-landing',isLanding);
  if(wide()&&isLanding){
    room.insertBefore(bottom,questionRow);
  }else if(bottom.parentNode===room)ai('.pw-ai-stage').append(bottom);
  ai('.pw-ai-bar b').textContent=current?threadName(current):wide()?'':'PolaWan Copilot';
}
// A floating chat stays below the site navigation; resizing never strands its title bar.
function moveWindow(x,y){
  const maxX=document.documentElement.clientWidth-chat.offsetWidth;
  const maxY=window.innerHeight-chat.offsetHeight;
  const top=Math.max(0,Math.ceil(header.getBoundingClientRect().bottom));
  position={x:clamp(Math.round(x),0,maxX),y:clamp(Math.round(y),top,maxY)};
  chat.style.setProperty('--pw-float-x',position.x+'px');
  chat.style.setProperty('--pw-float-y',position.y+'px');
}
function headerPosition(){
  if(!chatOpen())return;
  chat.style.setProperty('--pw-nav-end',Math.max(0,Math.ceil(header.getBoundingClientRect().bottom))+'px');
  if(floating())moveWindow(position?.x??innerWidth-chat.offsetWidth-(mobile.matches?20:32),position?.y??innerHeight-chat.offsetHeight-34);
}
function placeWindow(){
  const free=detached&&!wide();
  chat.classList.toggle('pw-floating',free);
  document.body.classList.toggle('pw-chat-side',chatOpen()&&!wide()&&!free);
  dock.setAttribute('aria-pressed',String(!free));
  dock.setAttribute('aria-description',free?'吸附到右侧':'取消吸附后，拖动标题栏移动窗口');
  dock.dataset.tip=free?'吸附到右侧':'窗口吸附';
  expand.setAttribute('aria-label',wide()?(detached?'还原为浮窗':'还原为侧栏'):'展开助手');
  for(const title of [ai('.pw-ai-bar b'),ai('.pw-ai-brand > span')]){
    if(free){
      title.tabIndex=0;
      title.setAttribute('title','拖动或按方向键移动窗口');
    }else{
      title.removeAttribute('tabindex');
      title.removeAttribute('title');
    }
  }
  headerPosition();
}
function setExpanded(big){
  chat.classList.toggle('pw-full',big&&!mobile.matches);
  expand.innerHTML=wide()?shrink:enlarge;
  expand.setAttribute('aria-pressed',String(wide()));
  historyButton.innerHTML=wide()?panelIcon:recentIcon;
  ai('.pw-ai-bar [data-ai=new]').innerHTML=wide()?addChat:plusIcon;
  placeWindow();setHistory(wide());layout();
}
function showChat(big=false,opener=trigger){
  if(sheet.open||chatOpen())return;
  chatOpener=opener;
  chat.hidden=false;
  closingTrigger?.setAttribute('aria-expanded','true');
  trigger.setAttribute('aria-expanded','true');
  document.body.classList.add('pw-chat-active');
  updateWidth();setExpanded(big);render();
  ai('[data-ai=close]').focus({preventScroll:true});
}
function hideChat(focus=true){
  if(!chatOpen())return;
  clearTimeout(hintTimer);clearTimeout(tickTimer);
  chat.hidden=true;trigger.setAttribute('aria-expanded','false');
  document.body.classList.remove('pw-chat-active','pw-chat-side');
  closingTrigger?.setAttribute('aria-expanded','false');
  if(focus)chatOpener.focus({preventScroll:true});
}
function controls(){
  const t=last(current),count=current?.turns.length||0;
  const busy=isBusy(t),ended=count>=10&&!busy;
  const mode=t?.networkHold?'等待网络恢复':busy?(t.pausedAt!=null?'继续生成':'暂停生成'):'发送';
  if(send.title!==mode){
    send.title=mode;send.setAttribute('aria-label',mode);
    send.innerHTML=!busy?icon('arrow-up',20):t.pausedAt!=null?glyph('M8 5l11 7-11 7Z'):pauseIcon;
  }
  send.disabled=!!t?.networkHold||(!busy&&(ended||!field.value.trim()));
  field.disabled=ended;
  ai('.pw-composer').hidden=ended;
  ai('.pw-ai-limit').innerHTML=ended?'已达 10 轮，<button data-ai="new">新建会话</button>继续提问':count?'本次对话 '+count+' / 10 轮':'每次对话最多 10 轮';
  hint();
}

// Only the visible progress indicators tick. Keep open details, input focus and scroll position intact.
function record(turn,answer){
  const busy=isBusy(turn);
  return '<details class="pw-record"'+(busy?' open':'')+'><summary><b></b><span></span>'+icon('chevron-right',14)+'</summary>'+
    '<div class="pw-steps">'+milestones(turn,answer).map(([key,name,info])=>
      '<details><summary><i>'+icon(key,15)+'</i><strong>'+name+'</strong><span></span>'+icon('chevron-right',14)+'</summary><p>'+escapeText(info)+'</p></details>'
    ).join('')+'</div></details>';
}
function paintRecord(node,t){
  const dt=Math.min(processMs,elapsed(t)),phase=Math.floor(dt/stageMs);
  const paused=t.pausedAt!=null,isNew=node.dataset.phase!==String(phase);
  const seconds=ms=>(ms/1000).toFixed(1)+' 秒';
  if(isNew){
    node.dataset.phase=phase;
    node.classList.toggle('pw-processing',phase<3&&!paused);
    el('summary b',node).textContent=phase===3?'处理记录':t.networkHold?'等待网络恢复':paused?'已暂停':'正在思考';
  }
  el('summary span',node).textContent=phase+' / 3 步 · '+seconds(dt);
  node.querySelectorAll('.pw-steps details').forEach((step,i)=>{
    if(!isNew&&i!==phase)return;
    const badge=el('summary span',step);
    if(isNew){
      step.open=i===phase;
      step.dataset.state=i<phase?'done':i>phase?'wait':paused?'paused':'active';
      badge.innerHTML=i<phase?icon('check',13)+'已完成':i>phase?'等待':t.networkHold?'等待网络':paused?'已暂停':'进行中 <time></time>';
    }
    const timer=el('time',badge);
    if(timer)timer.textContent=seconds(dt-i*stageMs);
  });
}
function options(turn,guide,active){
  const {title,choices}=guides[guide];
  return '<div class="pw-options"><h3>'+title+'</h3>'+choices.map(([label,info],i)=>
    '<button data-ai="option" data-pick="'+i+'"'+(active?'':' disabled')+(turn.pick===i?' class="picked"':'')+'><i>'+(i+1)+'</i><span><b>'+label+'</b><small>'+info+'</small></span>'+icon(turn.pick===i?'check':'arrow-right',17)+'</button>'
  ).join('')+(active?'<form class="pw-custom"><input type="text" aria-label="其他想法" placeholder="其他想法…" maxlength="500"><button disabled>发送</button></form>':'')+'</div>';
}
function message(turn){
  const answer=response(turn),busy=isBusy(turn);
  const output=busy?'':'<b>'+answer.title+'</b>';
  const more=busy?'':answer.guide?options(turn,answer.guide,turn===last(current)&&current.turns.length<10):
    '<p>'+answer.detail+'</p><div class="pw-result-links">'+answer.links.map(([label,url])=>'<a href="'+url+'"'+(url.startsWith('https://')?' target="_blank" rel="noopener"':'')+'>'+label+icon('arrow-right',14)+'</a>').join('')+'</div>';
  const content=busy||answer.guide?output+record(turn,answer)+more:record(turn,answer)+output+more;
  const thinking=busy&&turn.pausedAt==null;
  return '<p class="pw-ai-user">'+escapeText(turn.q)+'</p><div class="pw-ai-reply'+(thinking?' is-running':'')+'">'+(thinking?loadingStar():star)+'<div class="pw-ai-answer">'+content+'</div></div>';
}
function reveal(reply){
  if(reduce.matches)return;
  reply.classList.add('just-in');
  // Keep final line breaks and scroll height while writing the answer.
  let delay=0;
  for(const part of reply.querySelectorAll('.pw-ai-answer>b,.pw-ai-answer>p')){
    const chunks=part.textContent.match(/[a-zA-Z0-9]+|.{1,2}/gu)||[];
    part.replaceChildren(...chunks.map(text=>{
      const span=document.createElement('span');
      span.className='pw-ink';span.textContent=text;
      span.style.animationDelay=delay+'ms';delay+=13;
      return span;
    }));
  }
}
function scrollEnd(){room.scrollTop=room.scrollHeight}
function render(scroll=true){
  clearTimeout(tickTimer);
  layout();listThreads();
  const turns=current?.turns||[];
  log.innerHTML=turns.map(message).join('');
  log.querySelectorAll('.pw-record').forEach((node,i)=>paintRecord(node,turns[i]));
  controls();
  if(scroll)scrollEnd();
  if(!current)room.scrollTop=0;
  schedule();
}
function schedule(tasks=threads.filter(running)){
  if(!tasks.length||!chatOpen())return;
  tickTimer=setTimeout(()=>{
    const follow=room.scrollTop+room.clientHeight>room.scrollHeight-68;
    const pending=tasks.filter(running);
    if(pending.length<tasks.length){
      if(tasks.includes(current)&&!pending.includes(current)){
        const turn=last(current);
        log.lastElementChild.remove();
        log.lastElementChild.remove();
        log.insertAdjacentHTML('beforeend',message(turn));
        reveal(log.lastElementChild);
        paintRecord(el('.pw-record',log.lastElementChild),turn);
        controls();
      }
      listThreads();
    }
    if(pending.includes(current))paintRecord(el('.pw-record',log.lastElementChild),last(current));
    if(follow&&tasks.includes(current))scrollEnd();
    schedule(pending);
  },100);
}
function selectThread(t){
  pendingDelete=null;current=t;
  field.value='';hintIndex=0;
  if(!wide())setHistory(false);
  render();
  if(!t&&!mobile.matches)field.focus({preventScroll:true});
}
function submit(raw,pick){
  const q=raw.trim(),prev=last(current);
  if(!q||current?.turns.length>=10||isBusy(prev))return;
  if(offline()){window.PWState.network();return}
  if(!current)current={id:Date.now(),turns:[]};
  const turn={q,start:Date.now(),final:current.turns.length===9};
  if(pick!=null){
    const guide=prev&&response(prev).guide;
    if(!guide||prev.pick!=null)return;
    prev.pick=pick;
    turn.follow=true;
    if(pick>=0)turn.topic=guides[guide].choices[pick][2];
  }
  current.turns.push(turn);
  threads=[current,...threads.filter(t=>t!==current)];
  field.value='';pendingDelete=null;
  save();render();
}
function toggleProgress(){
  const t=last(current);
  if(!isBusy(t))return;
  if(t.pausedAt!=null&&offline()){window.PWState.network();return}
  if(t.pausedAt==null)t.pausedAt=Math.min(processMs-1,elapsed(t));
  else{t.start=Date.now()-t.pausedAt;delete t.pausedAt}
  save();render();
}
chat.addEventListener('submit',e=>{
  e.preventDefault();
  if(e.target.matches('.pw-custom'))submit(el('input',e.target).value,-1);
  else if(isBusy(last(current)))toggleProgress();
  else submit(field.value);
});
field.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();submit(field.value)}
  if(e.key!=='Escape')e.stopPropagation();
});
field.addEventListener('input',controls);
field.addEventListener('focus',hint);
field.addEventListener('blur',hint);
log.addEventListener('input',e=>{
  if(e.target.matches('.pw-custom input'))el('button',e.target.form).disabled=!e.target.value.trim();
});
chat.addEventListener('click',e=>{
  if(e.target.closest('a')){hideChat(false);return}
  const button=e.target.closest('[data-ai]');
  if(!button)return;
  const id=Number(button.dataset.id);
  switch(button.dataset.ai){
    case 'new':selectThread(null);break;
    case 'dock':detached=!detached;placeWindow();break;
    case 'expand':setExpanded(!wide());if(current)scrollEnd();break;
    case 'close':hideChat();break;
    case 'history':setHistory(true);ai('[data-ai=fold]').focus();break;
    case 'fold':setHistory(false);historyButton.focus();break;
    case 'prompt':submit(questions[+button.dataset.preset][1]);break;
    case 'option':submit(el('b',button).textContent,+button.dataset.pick);break;
    case 'thread':
      if(!wide()&&id===current?.id){setHistory(false);historyButton.focus()}
      else selectThread(threads.find(t=>t.id===id));
      break;
    case 'remove':pendingDelete=id;listThreads();break;
    case 'keep':pendingDelete=null;listThreads();break;
    case 'delete':
      threads=threads.filter(t=>t.id!==id);pendingDelete=null;save();
      if(current?.id===id)selectThread(null);
      else listThreads();
      break;
  }
});
document.addEventListener('keydown',e=>{
  if(chatOpen()&&e.key==='Escape'&&!el('dialog[open]')){
    e.stopPropagation();
    if(!wide()&&!rail.hidden){setHistory(false);historyButton.focus()}
    else hideChat();
  }
},true);
header.addEventListener('click',e=>{
  if(e.target.closest('a[href^="#"],[data-pa^="read-"],#query'))hideChat(false);
},true);
header.addEventListener('focusin',e=>{if(e.target.id==='query')hideChat(false)});
window.addEventListener('hashchange',()=>{
  if(sheet.open)sheet.close();
  hideChat(false);
});
window.addEventListener('pw:authchange',()=>{
  hideChat(false);loadThreads();field.value='';log.replaceChildren();ai('.pw-thread-list').replaceChildren();muted='';
  giftButton.hidden=read().loggedIn;
  clearTimeout(reminder);
  if(!giftButton.hidden){if(sheet.open)sheet.close();return}
  queueReminder();
});

const clamp=(value,min,max)=>Math.max(min,Math.min(value,max));
let customWidth=460;
function updateWidth(value=customWidth){
  customWidth=clamp(value,360,Math.max(460,Math.min(820,innerWidth*.72)));
  document.body.style.setProperty('--pw-chat-width',customWidth+'px');
  grip.setAttribute('aria-valuenow',Math.round(customWidth));
  grip.setAttribute('aria-valuemin','360');
  grip.setAttribute('aria-valuemax',Math.max(460,Math.round(Math.min(820,innerWidth*.72))));
}
function draggable(node,drag,enabled=()=>true){
  node.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary||e.target.closest('button')||!enabled())return;
    const x=e.clientX,y=e.clientY,start=position;
    node.setPointerCapture(e.pointerId);
    node.onpointermove=next=>{
      if(next.pointerId!==e.pointerId||!enabled())return;
      drag(next,start,next.clientX-x,next.clientY-y);
    };
    node.onlostpointercapture=()=>{node.onpointermove=null};
  });
}
draggable(grip,e=>updateWidth(innerWidth-e.clientX));
for(const handle of [bar,brand]){
  draggable(handle,(_,start,dx,dy)=>moveWindow(start.x+dx,start.y+dy),floating);
  handle.addEventListener('keydown',e=>{
    if(!floating()||e.target.closest('button'))return;
    const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(!delta)return;
    e.preventDefault();
    const step=e.shiftKey?40:10;
    moveWindow(position.x+delta[0]*step,position.y+delta[1]*step);
  });
}
trigger.addEventListener('click',()=>chatOpen()?hideChat():showChat());
closingTrigger?.addEventListener('click',()=>{
  if(!chatOpen())showChat(false,closingTrigger);
  if(!chatOpen())return;
  if(!wide()&&!rail.hidden)setHistory(false);
  (field.disabled?ai('[data-ai=new]'):field).focus({preventScroll:true});
});
grip.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  updateWidth(customWidth+(e.key==='ArrowLeft'?24:-24));
});
new ResizeObserver(headerPosition).observe(header);
window.addEventListener('resize',()=>{
  if(mobile.matches&&wide())setExpanded(false);
  updateWidth();if(chatOpen())placeWindow();
});
loadThreads();
if(requested==='checkin')openReward();
else if(requested==='copilot')showChat(openWide);
else if(!params.has('write')){
  reminder=setTimeout(remind,480);
}
})();
