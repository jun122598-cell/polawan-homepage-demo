'use strict';
(() => {
const market=$('#market'), mall=$('#mall');
const cats=['企业连接器','数字员工','AI 生成','数据分析','定制开发','AI 培训服务'];
const statuses=['招募中','洽谈中','已成交','已关闭'];
const symbols={
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h3m3 0h2"/>',
 wallet:'<path d="M19 8V5a1 1 0 0 0-1.3-1L5 6a3 3 0 0 0-2 3v9a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H4"/><path d="M21 12h-5a2 2 0 0 0 0 4h5"/>',
 history:'<path d="M3 11a9 9 0 1 1 2.5 7M3 5v6h6m3-4v5l3 2"/>',
 done:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 company:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1M2 21h20"/>'
};
const ic=(n,size=18)=>symbols[n]?'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[n]+'</svg>':icon(n,size);
const cta=(id,text,cl='',attrs='')=>'<button type="button" data-hub="'+id+'" class="'+cl+'" '+attrs+'>'+text+'</button>';
const money=v=>'¥'+Number(v).toLocaleString('zh-CN');
const units=v=>Number(v).toLocaleString('zh-CN');
const day=(t=Date.now())=>{const d=new Date(t);return [d.getFullYear(),String(1+d.getMonth()).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const inDays=(n,t=Date.now())=>day(t+86400000*n);
const time=t=>{const delta=(Date.now()-t)/3600000;return delta<1?'刚刚':delta<24?Math.floor(delta)+' 小时前':delta<168?Math.floor(delta/24)+' 天前':day(t).replaceAll('-','.')};
const head=(id,title,note,mark,action)=>'<div class="row hub-header"><div class="forumTitle"><span class="forumSymbol">'+ic(mark,30)+'</span><div><h1 id="'+id+'">'+title+'</h1><p>'+note+'</p></div></div>'+action+'</div>';
const empty=(msg,extra='')=>'<div class="paper hub-empty">'+txt(msg)+extra+'</div>';
const select=(id,long,items)=>'<label class="hub-select"><select id="'+id+'" aria-label="'+long+'">'+items.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select>'+ic('chevron-down',16)+'</label>';
const db=state.hubV1??={stamp:Date.now(),requests:[],bids:{},ledger:[],stock:999};
state.earned??=Math.max(10,state.points);
function storeChange(fn){
 const old=JSON.stringify(db),pts=state.points,earned=state.earned;
 fn();
 if(!persist()){Object.assign(db,JSON.parse(old));state.points=pts;state.earned=earned;return false}
 sideNav();return true
}
function award(key,title,delta,detail=''){
 if(db.ledger.some(t=>t.key===key))return;
 db.ledger.unshift({key,title,detail,delta,time:Date.now()});
 state.points+=delta;state.earned+=Math.max(delta,0)
}
function posted(p){storeChange(()=>award('post-'+p.id,'发布帖子',10,p.title||p.body.slice(0,28)))}
const seed=[
 ['d1','好生意销售数据每日同步到飞书多维表',0,3000,8000,8,'某连锁餐饮','每天凌晨同步 12 家门店的销售和库存数据，遇到重复订单或同步失败时自动提醒。',['对接好生意开放接口','提供 1 个月运维'],0,10,[['知行智能',6500,10,'可复用已有的门店连接器，先核对订单字段。'],['数据小马',4800,14,'建议先选两家门店试运行。']]],
 ['d2','园区访客智能前台，识别预约并自动通知',1,10000,20000,24,'科创园 A 区','访客扫码后匹配预约，企业微信通知被访人。前台可以查看并导出当天的到访记录。',['支持企业微信','私有化部署'],0,28,[['知行智能',16800,20,'接入现有的预约系统，保留前台人工登记。']]],
 ['n3','门店节日海报批量生成工作流',2,1000,3000,-2,'连锁烘焙小王','为 30 家门店批量生成多尺寸节日海报，采用统一的品牌视觉，自动替换店名和地址。',['使用 CallWan 生成图片'],1,50,[['阿青设计',2200,5,'交付海报模板和批量生成脚本。'],['林一',1500,7,'支持表格导入门店信息。']]],
 ['n4','采购合同风险初审接入 OA',3,20000,40000,-16,'某制造企业','在采购审批流程中检查合同条款，标记缺失信息，附上风险摘要和原文页码。',['对接泛微 OA'],2,240,[['法务精灵',32000,30,'在现有审批节点增加风险提示。']]],
 ['n5','企业 AI 能力培训讲师招募',5,18000,25000,-35,'企业培训中心','面向企业管理层，在北京线下讲解 AI 在企业经营、部门协作中的实际应用。',['北京线下授课'],1,960,[['许舟',18000,20,'提供案例和课堂练习。']]],
 ['n6','智慧校园数据整合与学生成长画像',4,20000,80000,-42,'教育科技集团','整合校内教学、考勤和活动数据，按学期整理学生成长记录，供老师和家长查看。',[],3,1440,[]],
 ['n7','企业绩效核验系统本地化部署',4,0,0,-48,'人力资源中心','对接考勤和绩效数据，核验每月指标的计算结果，保留复核记录。',['本地部署'],1,1584,[['陈工',15000,20,'分两期对接数据与考核规则。']]],
 ['n8','集团风控体系与信息化建设方案',3,3000,10000,-58,'集团风控部','梳理集团风险管理流程，交付汇报材料、指标看板样稿与系统架构方案。',[],3,1848,[]],
 ['n9','集团人力资源管理系统开发',4,80000,180000,-66,'人力资源中心','统一分公司的入职流程和人员档案，接入已有的人事与薪资系统。',[],1,2112,[['知行智能',125000,90,'提供分阶段交付计划。']]],
 ['n10','职业教育全栈课程开发与教学培训',5,9000,9000,-80,'职业教育中心','为职业院校开发全栈技术课程，提供教学课件、实训项目和教师培训。',[],1,2544,[['林一',9000,20,'提供实操课程和课后练习。']]]
].map(([id,title,cat,min,max,days,owner,description,requirements,status,hours,bids])=>({id,title,cat,min,max,deadline:inDays(days,db.stamp),owner,description,requirements,status,created:db.stamp-hours*3600000,bids:bids.map(([name,price,duration,note])=>({name,price,duration,note})),selected:status===1||status===2?0:null}));
const isOpen=n=>n.status===0&&n.deadline>=day(),statusOf=n=>!n.status&&!isOpen(n)?3:n.status;
const responses=n=>[...n.bids,...(db.bids[n.id]?[db.bids[n.id]]:state.proposals[n.id]?[{name:'我',note:state.proposals[n.id]}]:[])];
const budget=n=>!n.min?'面议':money(n.min)+(n.min===n.max?'':' – '+units(n.max));
const allNeeds=()=>[...db.requests,...seed];
const own=n=>n.owner==='我';
let tab=0,needle='',active='',mallPage='';
function stats(){
 const list=allNeeds(),done=list.filter(n=>n.status===2),total=done.reduce((v,n)=>v+(n.bids[n.selected]?.price||0),0);
 return '<div class="paper hub-stats">'+[
 ['clipboard-list','招募中',list.filter(isOpen).length],['messages-square','累计应答',list.reduce((v,n)=>v+responses(n).length,0)],['done','已成交',done.length],['wallet','成交金额',money(total)]
 ].map(([i,k,v])=>'<div class="hub-stat"><span class="hub-symbol">'+ic(i,23)+'</span><div><small>'+k+'</small><strong>'+v+'</strong></div></div>').join('')+'</div>'
}
function status(n){return '<span class="hub-status stage'+statusOf(n)+'">'+statuses[statusOf(n)]+'</span>'}
function listNeeds(){
 const a=$('#m-type').selectedIndex,b=$('#m-status').selectedIndex,k=$('#m-sort').selectedIndex;
 const found=allNeeds().filter(n=>(!tab||(tab===1?own(n):responses(n).some(x=>x.name==='我')))&&(!a||n.cat===a-1)&&(!b||statusOf(n)===b-1)&&[n.title,n.description,n.owner,cats[n.cat],...n.requirements].join(' ').toLowerCase().includes(needle));
 found.sort((x,y)=>[y.created-x.created,y.max-x.max,x.deadline.localeCompare(y.deadline),responses(y).length-responses(x).length][k]);
 all('#m-tabs button').forEach((el,i)=>el.setAttribute('aria-pressed',i===tab));
 $('#m-list').innerHTML=found.map(n=>'<article class="paper m-item" data-key="'+n.id+'"><div class="m-heading"><h3>'+cta('detail',txt(n.title))+'</h3><strong>'+budget(n)+'</strong></div><div class="m-tags">'+status(n)+'<span>'+cats[n.cat]+'</span>'+(own(n)?'<span>我发布的</span>':'')+'</div><p>'+txt(n.description)+'</p><div class="m-foot"><div class="m-meta"><span>'+ic('company',16)+txt(n.owner)+'</span><span>'+time(n.created)+'发布</span><span>'+ic('calendar',16)+n.deadline.slice(5).replace('-','.')+' 截止</span><span>'+ic('messages-square',16)+responses(n).length+' 人应答</span></div>'+
 (isOpen(n)&&!own(n)&&!responses(n).some(b=>b.name==='我')?cta('offer','我来应答','primary'):cta('detail',own(n)?'管理需求':responses(n).some(b=>b.name==='我')?'我的应答':'查看详情','hub-secondary'))+'</div></article>').join('')||empty(needle||a||b?'没有符合条件的需求':tab===1?'你还没有发布需求':'你还没有应答的需求',cta('reset','查看全部需求','more'));
}
function showMarket(){
 market.innerHTML=head('m-title','需求广场','发布项目需求，找到合适的开发者','clipboard-list',cta('new',ic('plus',18)+'发布需求','primary','id="m-open"'))+
 '<div id="m-edit"></div><div id="m-overview">'+stats()+'</div><div class="paper m-tools"><div id="m-tabs">'+['全部需求','我发布的','我应答的'].map((v,i)=>cta('tab',v,'forumTab','data-i="'+i+'"')).join('')+'</div><div class="m-selects">'+select('m-type','需求类型',['全部类型',...cats])+select('m-status','需求状态',['全部状态',...statuses])+select('m-sort','排序',['最新发布','预算最高','截止最近','应答最多'])+'</div></div><div id="m-list" aria-live="polite"></div>';
 listNeeds()
}
function compose(){
 if(mode!==3){location.hash='requests/new';return}
 if($('#m-form')){$('#m-form input').focus();return}
 $('#m-edit').innerHTML='<form id="m-form" class="paper hub-form"><div class="row"><h3>发布需求</h3>'+cta('cancel',ic('x'),'','aria-label="收起"')+'</div><div class="m-fields">'+
 '<label class="m-wide">需求标题<input name="title" required minlength="5" maxlength="70" placeholder="描述你希望解决的问题"></label>'+
 '<label class="m-wide">详细描述<textarea name="description" required rows="3" minlength="10" maxlength="2000" placeholder="说明业务背景、现有系统和预期交付内容"></textarea></label>'+
 '<label>需求类型<select name="category">'+cats.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select></label>'+
 '<label>应答截止日期<input name="deadline" type="date" required min="'+day()+'" value="'+inDays(14)+'"></label>'+
 '<label>预算下限（元）<input name="min" type="number" min="1" max="999999999" required placeholder="3,000"></label><label>预算上限（元）<input name="max" type="number" min="1" max="999999999" required placeholder="8,000"></label>'+
 '<label class="m-wide">硬性要求（选填）<input name="requirements" maxlength="200" placeholder="多项要求用逗号分隔"></label></div><div class="m-actions">'+cta('cancel','取消','hub-secondary')+'<button type="submit" class="primary">发布需求</button></div></form>';
 $('#m-form input').focus()
}
function submitNeed(form){
 const v=Object.fromEntries(new FormData(form));
 if(v.title.trim().length<5||v.description.trim().length<10)return notice('标题至少 5 个字，描述至少 10 个字');
 if(+v.max<+v.min)return notice('预算上限不能低于下限');
 if(v.deadline<day())return notice('截止日期不能早于今天');
 const n={id:'need'+Date.now(),owner:'我',title:v.title.trim(),description:v.description.trim(),cat:+v.category,min:+v.min,max:+v.max,deadline:v.deadline,requirements:v.requirements.split(/[,，]/).map(a=>a.trim()).filter(Boolean),created:Date.now(),bids:[],status:0};
 if(!storeChange(()=>{db.requests.unshift(n);award(n.id,'发布需求',10,n.title)}))return;
 tab=1;query.value=needle='';showMarket();window.scrollTo(0,0);notice('需求已发布，获得 10 积分')
}
function detail(n,focus=false){
 active=n.id;
 const bids=responses(n),has=bids.some(x=>x.name==='我'),can=isOpen(n);
 const steps=['发布需求','开发者应答','选定洽谈','签约托管'];
 const step=n.status===2?3:n.status===1?2:bids.length?1:0;
 modal('需求详情','<section class="m-detail"><div class="m-tags">'+status(n)+'<span>'+cats[n.cat]+'</span></div><h2>'+txt(n.title)+'</h2><div class="m-summary"><b>'+budget(n)+'</b><small>'+txt(n.owner)+' · '+n.deadline+' 截止</small></div><p>'+txt(n.description)+'</p>'+
 (n.requirements.length?'<div class="m-tags">'+n.requirements.map(v=>'<span>'+txt(v)+'</span>').join('')+'</div>':'')+
 (statusOf(n)!==3?'<div class="m-flow">'+steps.map((v,i)=>'<span class="'+(i<=step?'current':'')+'">'+v+'</span>').join('')+'</div>':'')+
 '<h3>开发者应答（'+bids.length+'）</h3>'+ (bids.map((b,i)=>'<div class="m-response"><div class="row"><b>'+txt(b.name)+(n.selected===i?' · 已选定':'')+'</b><span>'+(b.price?money(b.price)+' · '+b.duration+' 天':'')+'</span></div><p>'+txt(b.note)+'</p>'+
 (own(n)&&can?cta('pick','选定洽谈','more','data-index="'+i+'"'):b.name==='我'&&can?cta('withdraw','撤回应答','more'):'')+'</div>').join('')||'<p>还没有开发者应答</p>')+
 (own(n)&&[0,1].includes(statusOf(n))?'<div class="m-actions">'+cta('closeNeed','关闭需求','hub-secondary')+(n.status===1?cta('deal','确认成交','primary'):'')+'</div>':'')+
 (!own(n)&&can&&!has?'<form id="m-bid" class="hub-form"><h3>我来应答</h3><div class="m-fields"><label>报价（元）<input name="price" type="number" required min="1" max="999999999" placeholder="输入报价"></label><label>工期（天）<input name="days" type="number" required min="1" max="3650" placeholder="预计用时"></label><label class="m-wide">方案说明<textarea name="note" rows="3" maxlength="1000" placeholder="介绍实施方案和交付内容"></textarea></label></div><div class="m-actions"><button type="submit" class="primary">提交应答</button></div></form>':'')+'</section>');
 dialog.scrollTop=0;
 if(focus)$('#m-bid input')?.focus()
}
function refreshMarket(){ $('#m-overview').innerHTML=stats();listNeeds() }
function bid(n,f){
 if(!n||!isOpen(n)||own(n)||responses(n).some(b=>b.name==='我'))return;
 const v=Object.fromEntries(new FormData(f));
 const b={name:'我',price:+v.price,duration:+v.days,note:v.note.trim()};
 if(!storeChange(()=>{db.bids[n.id]=b}))return;
 dialog.close();refreshMarket();notice('应答已提交')
}
const myPoints=()=>1+Math.floor(Math.sqrt(state.earned/20));
function balance(){
 return '<div class="hub-balance"><div class="hub-account"><div class="hub-account-label">'+ic('coins',18)+'<span>可用积分</span><span class="hub-level">Lv.'+myPoints()+'</span></div><strong>'+units(state.points)+'</strong><span>历史累计 '+units(state.earned)+' 积分</span></div>'+
 '<div class="hub-earn">'+cta('tasks','做任务，赚积分'+ic('arrow-right',17),'primary')+cta('points','积分中心'+ic('chevron-right',16),'hub-secondary')+'</div><img src="./points-art.svg" alt=""></div>'
}
const taskList=()=>[
 ['calendar','每日签到','每天可领取一次',20,'sign-'+day(),'签到'],
 ['gift','新人礼包','每位新用户可领取一次',1000,'gift','领取礼包'],
 ['messages-square','发布帖子','在交流论坛分享经验或作品',10,'forum','去发帖'],
 ['clipboard-list','发布需求','在需求广场发布合作项目',10,'request','去发布']
];
function tasks(){
 const items=taskList().filter(t=>t.join(' ').toLowerCase().includes(needle));
 return '<section id="earn-tasks"><div class="row hd"><h2>赚积分</h2>'+cta('rules','积分规则'+ic('circle-help',16),'more')+'</div><div class="paper task-list">'+items.map(([mark,title,note,v,a,verb])=>{
   const done=db.ledger.some(e=>e.key===a);
   return '<div class="task-line"><span class="hub-symbol">'+ic(mark,23)+'</span><div class="task-desc"><b>'+title+'</b><small>'+note+'</small></div><span class="task-points">+'+units(v)+' 积分</span>'+cta('task',done?(a==='gift'?'已领取':'已签到'):verb,'hub-secondary','data-key="'+a+'" '+(done?'disabled':''))+'</div>'
 }).join('')+(!items.length?empty('没有匹配的任务'):'')+'</div></section>'
}
function mallProduct(){
 if(needle&&!'callwan ai 营销大师 营销内容生成服务 海报 文案 视频 服务额度'.includes(needle))return '';
 return '<section><div class="row hd"><h2>积分兑换</h2></div><article class="paper mall-product"><div class="mall-cover"></div><div class="mall-info"><div class="mall-rating"><span>营销与获客</span><span>'+ic('star',16)+products[0].score+'</span></div><h3>CallWan 营销内容生成服务</h3><p>输入产品信息，生成营销文案、海报和短视频。</p><div class="row mall-price"><div><div><strong>1</strong> 积分 <span>/ 次</span></div><small>每份含 1 次服务额度 · '+(db.stock>900?'库存充足':'剩余 '+db.stock+' 份')+'</small></div>'+cta('buy',db.stock?'立即兑换':'补货中','primary','id="mall-buy" '+(db.stock?'':'disabled'))+'</div></div></article></section>'
}
function mallLog(only){
 const logs=db.ledger.filter(l=>(!only||l.delta<0)&&[l.title,l.detail].join('').toLowerCase().includes(needle));
 const legacy=only?state.gifts.map(i=>'<div class="l-row"><b>'+(i?'北极星桌面壁纸':'雪季海报素材包')+'</b><a download class="more" href="'+(i?'../assets/northstar-poster.jpg':'./winter.webp')+'">下载</a></div>').join(''):'';
 return '<section class="paper hub-log">'+(logs.map(l=>'<div class="l-row"><div><b>'+txt(l.title)+'</b><small>'+txt(l.detail)+' · '+day(l.time)+'</small></div><strong>'+(l.delta>0?'+':'')+units(l.delta)+' 积分</strong></div>').join('')+legacy||empty(only?'暂无兑换记录':'暂无积分明细',cta('back','返回积分商城','more')))+'</section>'
}
function rules(){
 return '<section class="paper hub-rules"><h3>如何获得积分</h3><p>每日签到可获得 20 积分，新人礼包可领取 1,000 积分。每次成功发布帖子或需求可获得 10 积分。</p><h3>产品与活动</h3><p>产品点评可获得 20 积分，报名活动可获得 30 积分。每邀请一位好友注册可获得 50 积分，每满 3 人额外获得 100 积分。</p><h3>兑换与等级</h3><p>每份 CallWan 服务额度需要 1 积分。确认兑换后扣除可用积分，历史累计积分和等级保持不变。</p></section>'
}
function showMall(){
 const sub=['points','tasks','ledger','rules','records'].includes(mallPage),log=mallPage==='records';
 const intro=sub?head('mall-title',log?'兑换记录':'积分中心',log?'查看已兑换的商品和服务额度':'查看积分收支、任务和成长记录',log?'history':'coins',cta('back','返回商城','hub-secondary')):head('mall-title','积分商城','用社区积分兑换产品服务','shopping-bag',cta('records',ic('history',18)+'兑换记录','hub-secondary'));
 const nav='<div class="paper points-tabs">'+['概览','赚积分','积分明细','积分规则'].map((v,i)=>cta(['points','tasks','ledger','rules'][i],v,'forumTab','aria-pressed="'+(mallPage===['points','tasks','ledger','rules'][i])+'"')).join('')+'</div>';
 mall.innerHTML=intro+(log?mallLog(true):sub?balance()+nav+(mallPage==='rules'?rules():mallPage==='tasks'?tasks():mallPage==='ledger'?mallLog(false):'<div class="row hd"><h2>最近收支</h2>'+cta('ledger','积分明细'+ic('chevron-right',16),'more')+'</div>'+mallLog(false)+tasks()):balance()+mallProduct()+tasks());
 const wrap=mall.querySelector('.mall-cover');
 if(wrap){
   const template=$('#pair .np-call').cloneNode(true);
   template.querySelectorAll('[id]').forEach(n=>{const old=n.id;n.id='mall-'+old;template.querySelectorAll('[fill="url(#'+old+')"]').forEach(el=>el.setAttribute('fill','url(#mall-'+old+')'))});
   template.querySelector('.rating').remove();template.setAttribute('aria-label','查看 CallWan AI 营销大师');wrap.append(template)
 }
}
function buy(){
 modal('确认兑换','<section class="hub-buy"><b>CallWan 营销内容生成服务</b><p>1 积分兑换 1 次服务额度</p><label>兑换份数<input type="number" id="mall-qty" min="1" step="1" required max="'+Math.min(db.stock,state.points)+'" value="1"></label><p id="mall-quote" role="status"></p><div class="m-actions">'+cta('dismiss','取消','hub-secondary')+cta('redeem','确认兑换','primary','id="mall-confirm"')+'</div></section>');
 $('#mall-qty').oninput=quote;quote()
}
function quote(){
 const n=Number($('#mall-qty').value),err=!Number.isSafeInteger(n)||n<1?'请输入大于 0 的整数':n>db.stock?'剩余库存不足':n>state.points?'积分不足，请先赚取积分':'';
 $('#mall-quote').textContent=err||'获得 '+n+' 次额度，消耗 '+n+' 积分，兑换后剩余 '+(state.points-n)+' 积分';
 $('#mall-confirm').disabled=!!err;return err?0:n
}
function redeem(){
 const count=quote();if(!count)return;
 if(!storeChange(()=>{db.stock-=count;award('redeem-'+Date.now(),'CallWan 营销内容生成服务',-count,count+' 次服务额度')}))return;
 dialog.close();showMall();notice('兑换成功，可在兑换记录中查看')
}
function open(anchor,product){
 if(dialog.open)dialog.close();
 needle='';active='';
 if(mode===3){tab=anchor==='mine'?1:anchor==='answered'?2:0;showMarket();if(anchor==='new')compose();if(anchor==='view'){const n=allNeeds().find(k=>k.id===product);if(n)detail(n)}}
 if(mode===4){mallPage=anchor;showMall();if(anchor==='buy')buy()}
}
function search(value){
 needle=value.toLowerCase();
 if(mode===3)listNeeds();
 if(mode===4){if(!['records','ledger'].includes(mallPage))mallPage='';showMall()}
}
market.addEventListener('change',e=>{if(e.target.closest('.m-selects'))listNeeds()});
document.addEventListener('submit',e=>{
 if(e.target.id==='m-form'){e.preventDefault();submitNeed(e.target)}
 if(e.target.id==='m-bid'){e.preventDefault();bid(allNeeds().find(k=>k.id===active),e.target)}
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-hub]');
 if(!btn||btn.disabled)return;
 const op=btn.dataset.hub,key=btn.dataset.key,n=allNeeds().find(k=>k.id===(btn.closest('.m-item')?.dataset.key||active));
 switch(op){
  case 'reset':tab=0;needle=query.value='';showMarket();break;
  case 'tab':tab=+btn.dataset.i;listNeeds();break;
  case 'new':compose();break;
  case 'cancel':$('#m-edit').replaceChildren();$('#m-open').focus({preventScroll:true});break;
  case 'detail':case 'offer':if(n)detail(n,op==='offer');break;
  case 'withdraw':if(isOpen(n)&&storeChange(()=>{delete db.bids[n.id];delete state.proposals[n.id]})){dialog.close();refreshMarket();notice('已撤回应答')}break;
  case 'pick':case 'deal':case 'closeNeed':{
   if(!own(n))return;
   if(op==='closeNeed'&&!confirm('关闭此需求后，将不再接受应答。确认关闭？'))return;
   if(storeChange(()=>{n.status=op==='pick'?1:op==='deal'?2:3;if(op==='pick')n.selected=Number(btn.dataset.index)})){dialog.close();refreshMarket()}break
  }
  case 'task':{
   if(key==='forum'){location.hash='forum/new';return}
   if(key==='request'){location.hash='requests/new';return}
   const item=taskList().find(x=>x[4]===key);
   if(item&&storeChange(()=>award(key,item[1],item[3],item[2]))){showMall();notice('已领取 '+item[3]+' 积分')}break
  }
  case 'back':navigate(4);break;
  case 'buy':buy();break;
  case 'redeem':redeem();break;
  case 'dismiss':dialog.close();break;
  case 'points':case 'tasks':case 'rules':case 'records':case 'ledger':location.hash='shop/'+op;break
 }
});
window.hub={open,search,posted,compose};
if(mode>=3)open(...location.hash.split('/').slice(1));
})();
