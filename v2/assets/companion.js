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
if(['checkin','copilot'].includes(requested)){
  params.delete('panel');
  history.replaceState(history.state,'',location.pathname+(params.size?'?'+params:'')+location.hash);
}
const sheet=mount('dialog','pw-checkin','');
sheet.setAttribute('aria-labelledby','pw-daily-title');
sheet.tabIndex=-1;
const markKey=()=> 'pw-daily-muted-'+read().account;
let muted='';
function dismiss(){
  muted=read().today;
  try{localStorage.setItem(markKey(),muted)}catch{}
  sheet.close();
}
function renderDaily(celebrate=false){
  const {signed,streak,balance,level,growth,from,next,reward}=read();
  const pos=(signed?streak-1:streak)%7;
  const days=Array.from({length:7},(_,k)=>{
    const done=k<pos||(signed&&k===pos);
    const label=k===pos?'今天':k===pos+1?'明天':'第'+(k+1)+'天';
    return '<li class="'+(done?'is-signed ':'')+(k===pos?'is-today':'')+'"'+(k===pos?' aria-current="date"':'')+'><span>'+label+'</span>'+
      (done?'<i>'+icon('check',18)+'</i>':'<img src="./assets/star-point.svg" alt="">')+
      '<b>'+(done?'已签':'+'+reward)+'</b></li>';
  }).join('');
  const ratio=next?Math.max(0,Math.min(1,(growth-from)/(next-from))):1;
  const lead=signed?'签到成功':'今日签到';
  sheet.innerHTML='<div class="pw-daily-top"><div class="pw-daily-art" aria-hidden="true"><img src="./assets/daily-calendar.svg" alt=""><img src="./assets/star-point.svg" alt=""></div>'+
   '<div class="pw-daily-kicker">'+icon(signed?'circle-check':'coins',17)+lead+'</div>'+
   '<h2 id="pw-daily-title">'+(signed?'已获得':'签到领')+' <strong>'+reward+'</strong> 积分</h2>'+
   '<p>'+(streak?'已连续签到 <b>'+streak+'</b> 天':'每天签到，积累积分提升等级')+'</p>'+
   '<button type="button" data-daily="later" aria-label="关闭签到弹窗">'+icon('x',18)+'</button></div>'+
   '<div class="pw-daily-content"><ol aria-label="连续七天签到进度">'+days+'</ol>'+
   '<div class="pw-level"><div><b>成长等级 <em>Lv.'+level+'</em></b><span>'+growth+(next?' / '+next:'')+'</span></div>'+
   '<div class="pw-track" role="progressbar" aria-label="等级进度" aria-valuenow="'+Math.round(100*ratio)+'"><i></i></div>'+
   '<div><span>可用积分 <b>'+balance+'</b></span><span>'+(next?'距 Lv.'+(level+1)+' 还差 '+(next-growth)+' 积分':'已达最高等级')+'</span></div></div>'+
   '<p role="alert" hidden></p>'+
   '<button class="pw-daily-main" data-daily="'+(signed?'done':'claim')+'">'+(signed?'完成':'立即签到')+'</button>'+
   (signed?'<a href="#shop/points" data-daily="points">查看我的积分 '+icon('chevron-right',14)+'</a>':'<button class="pw-daily-skip" data-daily="skip">今天不再提醒</button>')+'</div>';
  el('.pw-track i',sheet).style.width=ratio*100+'%';
  sheet.classList.toggle('pw-daily-success',signed);
  if(celebrate){
    sheet.classList.add('pw-daily-celebrate');
    sheet.focus({preventScroll:true});
  }
}
function openDaily(){
  if(!read().loggedIn)return window.PWA.auth(openDaily);
  if(sheet.open)return;
  hideChat(false);
  sheet.classList.remove('pw-daily-celebrate');
  renderDaily();
  sheet.showModal();
  sheet.focus({preventScroll:true});
}
window.PWCheckinUI={open:openDaily};
let reminder;
function remind(){
  clearTimeout(reminder);
  const r=read();
  if(!r.loggedIn||r.signed||muted===r.today||chatOpen()||document.hidden)return;
  try{if(localStorage.getItem(markKey())===r.today)return}catch{}
  if(el('dialog[open]')||el('input:focus,textarea:focus,[contenteditable=true]:focus'))return;
  openDaily();
}
sheet.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
sheet.addEventListener('click',e=>{
  if(e.target===sheet){
    const r=sheet.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
    return;
  }
  const cmd=e.target.closest('[data-daily]')?.dataset.daily;
  if(cmd==='claim'){
    const ok=window.PWCheckin.claim();
    if(ok||read().signed)renderDaily(ok);
    else{
      const err=el('[role=alert]',sheet);
      err.hidden=false;err.textContent='签到未保存，请稍后再试。';
    }
  }else if(cmd)dismiss();
});
document.addEventListener('pw:points',()=>{if(sheet.open)renderDaily()});
document.addEventListener('visibilitychange',()=>{
  if(sheet.open&&!document.hidden)renderDaily();
});


// The launcher belongs to the site shell even when the page changes skins.
const star='<span class="pw-north" aria-hidden="true"><svg viewBox="0 0 48 48" fill="white"><path d="M22 5Q25 20 40 23Q25 26 22 41Q19 26 4 23Q19 20 22 5Z"/><path d="M36 3Q37 9 43 10Q37 11 36 17Q35 11 29 10Q35 9 36 3Z"/></svg></span>';
const trigger=mount('button','pw-copilot-toggle',star+'<span class="pw-ai-label">AI 助手</span>');
trigger.setAttribute('aria-label','打开 PolaWan AI 助手');
trigger.setAttribute('aria-controls','pw-copilot');
trigger.setAttribute('aria-expanded','false');
trigger.title='PolaWan AI 助手 · 可拖动调整位置';
const questions=[
  ['rows-3','帮我比较 CallWan 和 MaaSWan'],
  ['badge-check','企业认证在哪里办理？'],
  ['chart-column','推荐营销工具，并告诉我如何发布需求']
];
const enlarge='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7"/></svg>';
const shrink='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="M19 10h-5V5m0 5 7-7M5 14h5v5m0-5-7 7"/></svg>';
const tool=(act,label,svg)=>'<button data-ai="'+act+'" title="'+label+'" aria-label="'+label+'">'+svg+'</button>';
const chat=mount('aside','pw-copilot',
  '<div class="pw-grip" role="separator" tabindex="0" aria-orientation="vertical" aria-label="调整助手宽度"></div>'+
  '<div class="pw-ai-bar"><b>'+star+'PolaWan Copilot</b>'+
    tool('new','新对话',icon('pen-line'))+tool('expand','最大化',enlarge)+tool('close','关闭助手',icon('x',20))+'</div>'+
  '<div class="pw-ai-room"><div class="pw-ai-welcome"><div class="pw-ai-comet">'+star+'</div>'+
    '<h2>今天想了解什么？</h2><p>我可以帮你挑选产品，找到办事入口。</p>'+
    '<div class="pw-ai-questions">'+questions.map(([glyph,q],index)=>'<button data-ai="prompt" data-preset="'+index+'"><i>'+icon(glyph,19)+'</i><span>'+q+'</span>'+icon('chevron-right',17)+'</button>').join('')+'</div></div>'+
    '<div class="pw-ai-log" role="log" aria-label="对话内容" hidden></div></div>'+
  '<div class="pw-ai-bottom"><form><div class="pw-ai-input"><textarea aria-label="输入问题" placeholder=" " rows="2" maxlength="1000"></textarea><span class="pw-ai-hint" aria-hidden="true"></span></div>'+
    '<div class="pw-ai-actions"><span>Shift + Enter 换行</span><button type="submit" aria-label="发送" data-ai="send" disabled>'+icon('arrow-up',19)+'</button></div></form>'+
    '<div class="pw-ai-limit">每次对话最多 10 轮</div></div>');
chat.hidden=true;
chat.setAttribute('aria-label','PolaWan Copilot');
const ai=s=>el(s,chat),field=ai('textarea'),send=ai('[data-ai=send]'),log=ai('.pw-ai-log'),welcome=ai('.pw-ai-welcome'),room=ai('.pw-ai-room'),expand=ai('[data-ai=expand]'),grip=ai('.pw-grip');
const chatOpen=()=>!chat.hidden;
let turns=0,waiting=0,hintTimer,hintIndex=0;
const examples=['问问 PolaWan…','哪款产品适合做营销海报？','在哪里提交能力包？','签到积分怎么兑换服务？'];
function hint(){
  clearTimeout(hintTimer);
  const holder=ai('.pw-ai-hint');
  holder.replaceChildren();
  if(!chatOpen()||document.activeElement===field||field.value)return;
  if(reduce.matches||turns){holder.textContent=turns?'继续提问…':examples[0];return}
  [...examples[hintIndex++%examples.length]].forEach((ch,i)=>{
    const span=document.createElement('span');
    span.textContent=ch;span.style.animationDelay=i*45+'ms';holder.append(span);
  });
  hintTimer=setTimeout(hint,4900);
}
function controls(){
  const ended=turns>=10;
  field.disabled=ended;
  send.disabled=ended||!!waiting||!field.value.trim();
  ai('.pw-ai-limit').textContent=ended?'已达 10 轮，开启新对话继续提问':turns?'本次对话 '+turns+' / 10 轮':'每次对话最多 10 轮';
  ai('form').hidden=ended;
  hint();
}
function resetChat(){
  clearTimeout(waiting);waiting=0;
  log.replaceChildren();log.hidden=true;welcome.hidden=false;
  field.value='';turns=0;hintIndex=0;controls();
}
function setExpanded(big){
  chat.classList.toggle('pw-full',big);
  expand.innerHTML=big?shrink:enlarge;
  expand.title=big?'还原':'最大化';expand.setAttribute('aria-label',expand.title);
  expand.setAttribute('aria-pressed',String(big));
}
function headerPosition(){
  if(!chatOpen())return;
  const bottom=Math.max(0,Math.round(el('header.nav').getBoundingClientRect().bottom));
  chat.style.setProperty('--pw-nav-end',bottom+'px');
}
function showChat(){
  if(sheet.open||chatOpen())return;
  chat.hidden=false;trigger.hidden=true;
  trigger.setAttribute('aria-expanded','true');
  headerPosition();updateWidth();
  document.body.classList.add('pw-chat-active');
  ai('[data-ai=close]').focus({preventScroll:true});
  hint();
  if(turns)room.scrollTop=room.scrollHeight;
}
function hideChat(focus=true){
  if(!chatOpen())return;
  clearTimeout(hintTimer);
  chat.hidden=true;trigger.hidden=false;trigger.setAttribute('aria-expanded','false');
  document.body.classList.remove('pw-chat-active');
  setExpanded(false);
  if(focus)trigger.focus({preventScroll:true});
}
const identity=['查看身份认证','#account/identity'],market=['前往需求广场','#requests'],compare=['查看产品排行','#products'];
function match(q){
  if(/比较|对比|区别|选哪|差异|哪个产品/.test(q)||(/callwan/i.test(q)&&/maaswan/i.test(q)))return [
    '想直接做营销内容，选 CallWan。需要给自己的应用接入大模型，选 MaaSWan。',
    'CallWan 可以根据产品资料制作海报、营销 PPT 和短视频。MaaSWan 通过统一接口调用多个模型，适合对比效果、开发应用。比如要做新品海报，可以从 CallWan 的「海报视觉」开始。',
    [['了解 CallWan','#call-details'],['查看可用模型','#models']]];
  if(/企业认证|企业实名/.test(q))return ['打开右上角头像菜单，选择「身份认证」。','这里可以查看实名认证和伙伴身份进度。当前可办理个人实名认证，企业主体认证暂未提供独立入口。',[identity]];
  if(/签到|积分|兑换|等级/.test(q))return ['进入「社区 → 积分商城」，选中产品服务后点击「立即兑换」。','点右上角头像可以查看可用积分和成长进度。每日签到可获得 20 积分，兑换只扣可用积分，成长等级不受影响。',[['查看积分商城','#shop'],['查看我的积分','#shop/points']]];
  if(/能力包|提交能力|开发者|合作伙伴|分销|认证/.test(q))return ['从「开发者生态」进入合作模式，选择开发者伙伴或分销伙伴。','提交能力包需要开发者伙伴身份。完成认证后，在工作台点击「提交能力包」，依次填写基本信息、代码包、接口定义、定价与结算、安全与合规。',[identity,['提交能力包','#workbench/upload']]];
  if(/营销|推广|海报|callwan|视频|获客|ppt/i.test(q))return ['推荐用 CallWan 做营销内容。','在「海报视觉」填写产品卖点、目标人群和投放渠道，生成主视觉。如果需要团队协作，进入「需求广场」点击「发布需求」，写明交付物、预算和截止时间。',[['了解 CallWan','#call-details'],market]];
  if(/maas|模型|接口|api|调用/i.test(q))return ['MaaSWan 提供统一的模型接入方式。','可以先在官网比较不同模型，再根据自己的应用场景选择接口。建议用同一组任务对比输出质量和响应速度。',[['查看模型','#models'],['了解接入方式','#model-access']]];
  if(/需求|应答|合作|找人|招募/.test(q))return ['在社区的「需求广场」点击「发布需求」。','填写需求标题、目标、预算和交付时间。发布后在「我发布的」中查看应答，完成招募后可以关闭需求。',[market,['我发布的需求','#requests/mine']]];
  if(/发帖|帖子|论坛|社区|收藏|分享/.test(q))return ['打开交流论坛，点击右上角「发个帖子」。','可以添加图片或视频，选择内容分类后发布。点头像进入「我的主页」可以管理已发帖子和收藏。',[['进入论坛','#forum'],['我的主页','#community/user/7']]];
  if(/钱包|收益|账单|结算/.test(q))return ['在「个人设置 → 我的钱包」查看资金流水和结算进度。','开发者可以在工作台按能力包查看收益明细。',[['查看钱包','#account/wallet'],['收益结算','#workbench/settlement']]];
  return ['你想了解哪方面？','我可以帮你比较 CallWan 和 MaaSWan、查找认证入口，或说明怎样发布需求。也可以直接进入下面的页面。',[compare,identity,market]];
}
function submit(raw){
  const q=raw.trim();
  if(!q||turns>=10||waiting)return;
  field.value='';turns++;
  welcome.hidden=true;log.hidden=false;
  const user=document.createElement('p');user.className='pw-ai-user';user.textContent=q;
  const ans=document.createElement('div');ans.className='pw-ai-reply';
  ans.innerHTML=star+'<div class="pw-ai-wait" aria-label="正在回复"><i></i><i></i><i></i></div>';
  log.append(user,ans);
  room.scrollTop=room.scrollHeight;
  const [title,detail,links]=match(q);
  waiting=setTimeout(()=>{
    waiting=0;
    ans.innerHTML=star+'<div class="pw-ai-answer"><b>'+title+'</b><p>'+detail+'</p><div>'+links.map(([label,url])=>'<a href="'+url+'">'+label+icon('arrow-right',14)+'</a>').join('')+'</div></div>';
    controls();
    room.scrollTop=Math.max(0,room.scrollHeight-room.clientHeight);
  },reduce.matches?20:520);
  controls();
}
ai('form').addEventListener('submit',e=>{e.preventDefault();submit(field.value)});
field.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();submit(field.value)}
  if(e.key!=='Escape')e.stopPropagation();
});
field.addEventListener('input',controls);
field.addEventListener('focus',hint);
field.addEventListener('blur',hint);
chat.addEventListener('click',e=>{
  if(e.target.closest('a')){hideChat(false);return}
  const button=e.target.closest('[data-ai]');
  if(!button)return;
  switch(button.dataset.ai){
    case 'new':resetChat();break;
    case 'expand':setExpanded(!chat.classList.contains('pw-full'));break;
    case 'close':hideChat();break;
    case 'prompt':submit(questions[+button.dataset.preset][1]);break;
  }
});
document.addEventListener('keydown',e=>{
  if(chatOpen()&&e.key==='Escape'&&!el('dialog[open]')){e.stopPropagation();hideChat()}
},true);
window.addEventListener('scroll',headerPosition,{passive:true});
window.addEventListener('hashchange',()=>{
  if(sheet.open)sheet.close();
  hideChat(false);
});
window.addEventListener('pw:authchange',()=>{
  resetChat();hideChat(false);muted='';
  if(!read().loggedIn){if(sheet.open)sheet.close();return}
  reminder=setTimeout(remind,420);
});

// Keep the floating control and the resizable panel within the viewport.
const clamp=(value,min,max)=>Math.max(min,Math.min(value,max));
let moved=false,customWidth=460;
function position(x,y){
  const r=trigger.getBoundingClientRect();
  trigger.style.right='auto';trigger.style.bottom='auto';
  trigger.style.left=clamp(x,10,innerWidth-r.width-10)+'px';
  trigger.style.top=clamp(y,10,innerHeight-r.height-10)+'px';
}
function updateWidth(value=customWidth){
  customWidth=clamp(value,360,Math.max(460,Math.min(820,innerWidth*.72)));
  document.body.style.setProperty('--pw-chat-width',customWidth+'px');
  grip.setAttribute('aria-valuenow',Math.round(customWidth));
  grip.setAttribute('aria-valuemin','360');
  grip.setAttribute('aria-valuemax',Math.max(460,Math.round(Math.min(820,innerWidth*.72))));
}
function draggable(node,drag){
  node.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary)return;
    const r=node.getBoundingClientRect(),x=e.clientX,y=e.clientY;
    moved=false;
    node.setPointerCapture(e.pointerId);
    node.onpointermove=next=>{
      if(!moved&&Math.hypot(next.clientX-x,next.clientY-y)<5)return;
      moved=true;drag(next,r,x,y);
    };
    node.onlostpointercapture=()=>{node.onpointermove=null};
  });
}
draggable(trigger,(e,r,x,y)=>position(r.left+e.clientX-x,r.top+e.clientY-y));
draggable(grip,e=>updateWidth(innerWidth-e.clientX));
trigger.addEventListener('click',e=>{if(!moved||!e.detail)showChat();moved=false});
for(const node of [trigger,grip])node.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  const rect=node.getBoundingClientRect();
  const dx=e.key==='ArrowRight'?24:e.key==='ArrowLeft'?-24:0;
  if(node===grip)updateWidth(customWidth-dx);
  else position(rect.x+dx,rect.y+(e.key==='ArrowDown'?24:e.key==='ArrowUp'?-24:0));
});
window.addEventListener('resize',()=>{
  trigger.style.removeProperty('bottom');trigger.style.removeProperty('right');
  trigger.style.removeProperty('left');trigger.style.removeProperty('top');
  headerPosition();updateWidth();
});
if(requested==='checkin')openDaily();
else if(requested==='copilot')showChat();
else if(!params.has('write')){
  reminder=setTimeout(remind,480);
}
})();
