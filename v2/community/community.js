'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const txt=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(n,size=18)=>'<svg data-glyph="'+n+'" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[n]+'</svg>';
all('[data-icon]').forEach(e=>e.outerHTML=icon(e.dataset.icon,e.dataset.icon==='polar'?26:18));
const users=[
 ['PolaWan 官方','产品动态与使用指南','star'],['阿青设计','视觉设计师 · 广告创意',0],['陈工','全栈开发者 · 自动化',1],['林一','独立开发者 · AI 应用',2],['知行智能','企业数字化服务','知'],['远山旅行','旅行策划师','山'],['许舟','海外营销','舟'],['我','社区成员','我']
];
const products=[
 {name:'CallWan',title:'AI 营销大师',desc:'海报创作、营销视频、智能获客',score:'9.6',reviews:128,link:'studio'},
 {name:'MaaSWan',title:'一站式大模型服务平台',desc:'多模型接入、调用与用量管理',score:'9.5',reviews:96,link:'models'}
];
const discussions=[
 [0,'官方动态','2 小时前','CallWan 海报技能更新｜一张商品图，三种雪季大片','这次我们用一副雪镜试了三种构图。人物近景突出镜片反光，滑行动作展示佩戴效果，最后一张把细节留给产品。你最喜欢哪一张？',156,2436,'winter','海报设计',[[1,'第二张适合门店的大屏。我想给左边留出放活动标题的位置，怎么描述？'],[0,'试试加上「滑雪者位于右侧三分之一，左侧留出大面积蓝天，不生成文字」。'],[3,'我会用第一张做封面，点进来再放第三张产品特写。']]],
 [1,'作品展示','3 小时前','用 CallWan 做节日海报，我先把文案拿掉了','以前一上来就写满活动信息，出来的图总是太挤。这次先让画面只保留主角和一束光，再把日期和店名排进去。12 张海报用同样的光线和留白，换了主角也能看出是同一家店。',132,1870,'','海报设计',[[4,'横版和竖版都沿用同一张底图吗？'],[1,'我把光源和主色写在每一条描述里，比例和主体位置单独调。']]],
 [2,'需求发布','5 小时前','想自动汇总门店要货单，漏报的门店也得看得见','30 家门店每周各交一张表，总部需要按货号汇总。最怕把没交表的门店算成要货量为零，有做过类似流程的伙伴吗？',58,940,'','流程自动化',[[3,'我会先用门店名册核对填报情况，再按货号汇总。已交和未交最好分成两个页签。']]],
 [0,'官方动态','昨天 10:20','MaaSWan 使用指南｜同一封询盘，四个模型怎么选？','把询盘交给四个模型，要求它们只提取数量、交期和寄样地址。再试一封没有写交期的邮件，看看哪个模型能把缺失的内容留空。',121,1756,'models','模型接入',[[2,'可以加一个原文引用字段，方便核对每个值。'],[6,'我们还会把英文日期换成不同写法再测一遍。']]],
 [3,'问题求助','昨天 14:30','MaaSWan 测试和正式环境的用量怎么分开看？','两套环境都在调用同一个模型。想把调试时产生的用量单独列出来，大家通常是按密钥分，还是按项目分？',73,1207,'','模型接入',[[2,'我们给两套环境各用一个密钥，服务端日志另外标记项目和环境。']]],
 [4,'经验分享','2 天前','客服把对话转给销售时，最该带上哪句话？','我们把客户的原话放到了摘要前面。比起“有采购意向”，销售更想看到“先寄两件试试，月底再定”。你们还保留哪些字段？',86,1260,'','AI 获客',[[1,'还有上次答应客户的跟进时间，漏掉这个很容易错过机会。']]],
 [5,'经验分享','3 天前','景区半日游的路线，实地走一遍就改了','原先按距离排了三个点，到了现场才发现第二站下午才开放。现在先给 CallWan 写清楚开放时间、换乘和步行距离，再让它排半日游。',47,689,'','流程自动化',[]],
 [6,'问题求助','3 天前','在海外评论里找客户，哪些提问值得先回？','除了价格和运费，我们还发现询问本地插头规格的人更容易继续聊。想问问做海外市场的朋友，你们会优先回复哪类问题？',45,588,'','AI 获客',[[4,'先回有明确时间和数量的，也别漏了售后问题。']]],
 [0,'官方动态','4 天前','CallWan 实用技巧｜把评论里的采购线索整理成表','把询价、规格、到货时间分成三列，额外保留一列原始评论。这样下一次联系对方时，就知道该从哪里接着聊。',39,465,'','AI 获客',[]],
 [2,'经验分享','6 天前','复盘一次表格识别，最容易被忽略的是空白行','采购单中间经常夹着小计和空行，直接求和容易重复。我们先给每一行标注类型，只汇总明细，再拿小计做校验。',29,370,'','流程自动化',[]]
].map(([user,kind,time,title,body,likes,views,media,topic,replies],i)=>({id:'p'+(i+1),user,kind,time,title,body,likes,views,media,topic,replies}));
const types=['全部','官方动态','作品展示','经验分享','问题求助','需求发布'];
const sections=[['house','社区首页'],['chart-no-axes-column','排行榜'],['messages-square','交流论坛'],['clipboard-list','需求广场'],['shopping-bag','积分商城']];
const topics=['海报设计','模型接入','AI 获客','流程自动化'];
const key='polawan-community-20261216',state={custom:[],liked:[],saved:[],following:[],replies:{},viewed:[],points:10,gifts:[],draft:{}};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch(e){}
function persist(){try{localStorage.setItem(key,JSON.stringify(state));return true}catch(e){notice('存储空间不足，请减少图片后再试');return false}}
const posts=()=>[...state.custom,...discussions], post=id=>posts().find(p=>p.id===id);
const count=p=>p.likes+Number(state.liked.includes(p.id));
const replies=p=>p.replies.concat(state.replies[p.id]||[]);
const views=p=>p.views+Number(state.viewed.includes(p.id));
const dialog=$('#dialog');
let tab=0,expanded=false,mode=0,filter='全部',term='',topic='',user=null,rotate=0,openComments=new Set(),commentDrafts={},attachment='',timeId;
function notice(s){$('#toast').textContent=s;$('#toast').hidden=false;clearTimeout(timeId);timeId=setTimeout(()=>$('#toast').hidden=true,2100)}
function modal(title,html){$('#dialog h3').textContent=title;$('#details').innerHTML=html;if(!dialog.open)dialog.showModal()}
function btn(a,id,content,cls='',attr=''){return '<button type="button" class="'+cls+'" data-act="'+a+'" data-id="'+txt(id)+'" '+attr+'>'+content+'</button>'}
function avatar(i){
 const photo=users[i][2];
 if(typeof photo==='number')return '<span class="avatar pic pos'+photo+'"><img src="./faces.webp" alt=""></span>';
 return '<span class="avatar av'+i+'">'+(photo==='star'?icon('polar',26):i===7?icon('user-round',22):photo)+'</span>'
}
function author(i){return '<span class="author">'+users[i][0]+(i===0?icon('badge-check',17):'')+'</span>'}
function follow(i){const on=state.following.includes(i);return i===7?'':btn('follow',i,(on?icon('check',14):icon('plus',14))+(on?'已关注':'关注'),'follow','aria-pressed="'+on+'" aria-label="'+(on?'取消关注':'关注')+users[i][0]+'"')}
function sideNav(){
 $('#sections').innerHTML=sections.map(([g,label],i)=>btn('menu',i,icon(g,21)+label,'sectionBtn',mode===i?'aria-current="page"':'')).join('');
 $('#topics').innerHTML=topics.map(s=>btn('topic',s,icon('hash',16)+s,'topic','aria-pressed="'+(topic===s)+'"')).join('');
 $('.score b').textContent=state.points
}
function drawProducts(){
 $('#pair').innerHTML=products.map((p,i)=>'<a class="product '+(i?'violet':'sky')+'" href="../index.html#'+p.link+'" aria-label="了解 '+p.name+'"><img alt="" src="./'+p.name.toLowerCase()+'.webp"><div><div class="productName">'+p.name+icon('arrow-up-right',19)+'</div><p>'+p.title+'</p><div class="rating">'+icon('star',16)+'<strong>'+p.score+'</strong><span>'+p.reviews+' 条评价</span></div></div></a>').join('')
}
function userLine(i,meta=users[i][1]){return '<div class="person">'+btn('person',i,avatar(i)+'<span>'+author(i)+'<small>'+meta+'</small></span>','personName')+follow(i)+'</div>'}
const heads=['CallWan 海报技能更新','节日海报，先把文案拿掉','门店要货单如何自动汇总？','MaaSWan 四款模型实测','如何区分测试和正式用量？','转交线索时，请保留客户原话','半日游路线的实地复盘','海外评论里，哪些值得先回？','把评论里的采购线索整理成表','表格识别别漏掉空白行'];
function ranking(){
 $('#tabs').innerHTML=['热议榜','口碑榜','活跃用户榜'].map((s,i)=>btn('tab',i,s,'tab','aria-pressed="'+(tab===i)+'"')).join('');
 const num=i=>'<span class="rankno">'+('0'+(i+1)).slice(-2)+'</span>';
 const rankPosts=posts().sort((a,b)=>(count(b)+replies(b).length*3)-(count(a)+replies(a).length*3));
 const active=users.map((u,i)=>[i,posts().filter(p=>p.user===i).length,posts().reduce((sum,p)=>sum+replies(p).filter(([id])=>id===i).length,0)]).filter(v=>v[1]+v[2]).sort((a,b)=>b[1]+b[2]-a[1]-a[2]);
 let list=tab===0?rankPosts.map((p,i)=>btn('open',p.id,num(i)+'<span><span class="headline">'+txt(heads[discussions.indexOf(p)]||p.title)+'</span><small>'+count(p)+' 赞　'+replies(p).length+' 评论</small></span>','rankItem')):
 tab===1?products.map((p,i)=>'<a href="../index.html#'+p.link+'" class="rankItem">'+num(i)+'<span><strong>'+p.name+'</strong><small>'+p.score+' 分 · '+p.reviews+' 条评价</small></span>'+icon('arrow-up-right',18)+'</a>'):
 active.map(([id,n,r],i)=>btn('person',id,num(i)+avatar(id)+'<span>'+author(id)+'<small>'+n+' 篇帖子 · '+r+' 条评论</small></span>','rankItem'));
 $('#leaders').innerHTML=list.slice(0,expanded?list.length:6).join('');
 $('.wide').hidden=list.length<=6;
 $('.wide').innerHTML=(expanded?'收起榜单':'查看更多')+icon(expanded?'chevron-left':'chevron-right',15);
 $('#people').innerHTML=[1,2,3,4,5,6].slice(rotate,rotate+3).map(i=>userLine(i)).join('');
 $('#numbers').innerHTML=[['帖子',posts().length],['创作者',new Set(posts().map(p=>p.user)).size],['话题',topics.length]].map(([k,v])=>'<span><small>'+k+'</small><b>'+v+'</b></span>').join('')
}
function photos(p){
 if(p.media==='winter')return '<div class="triptych">'+['镜片反光','雪道腾跃','雪镜特写'].map((cap,i)=>btn('photo',i,'<img src="./winter.webp" alt="'+cap+'">','pos'+i)).join('')+'</div>';
 if(p.media==='models')return '<div class="models">'+['DeepSeek','Qwen','GLM','Kimi'].map(s=>'<span><img alt="" src="../assets/model-'+s.toLowerCase()+'.svg">'+s+'</span>').join('')+'</div>';
 return p.image?btn('photo',p.id,'<img src="'+txt(p.image)+'" alt="帖子图片">','myPic'):''
}
function comments(p){
 return '<div class="comments" '+(openComments.has(p.id)?'':'hidden')+'><form data-parent="'+p.id+'"><textarea aria-label="评论内容" placeholder="分享你的看法…" rows="2" maxlength="500" required>'+txt(commentDrafts[p.id]||'')+'</textarea><button class="primary">发表评论</button></form>'+replies(p).map(([i,s])=>'<div class="reply">'+avatar(i)+'<span>'+author(i)+'<p>'+txt(s)+'</p></span></div>').join('')+'</div>'
}
function actions(p){
 let l=state.liked.includes(p.id),s=state.saved.includes(p.id);
 return btn('like',p.id,icon('thumbs-up')+'<span>'+(l?'已点赞':'点赞')+'</span>'+count(p),'like','aria-pressed="'+l+'"')+btn('comment',p.id,icon('message-circle')+'<span>评论</span>'+replies(p).length,'','aria-expanded="'+openComments.has(p.id)+'"')+btn('save',p.id,icon('bookmark')+(s?'已收藏':'收藏'),'save','aria-pressed="'+s+'"')+btn('share',p.id,icon('share-2')+'分享')+'<span class="views">'+icon('eye',17)+views(p)+' 看过</span>'
}
function article(p){
 const label=p.kind+'<span>·</span>'+p.time;
 return '<article id="'+p.id+'" class="paper post">'+userLine(p.user,label)+'<div class="postBody"><h3>'+btn('detail',p.id,txt(p.title))+'</h3><p>'+txt(p.body)+'</p>'+photos(p)+'<div class="actions">'+actions(p)+'</div>'+comments(p)+'</div></article>'
}
let limit=6;
function feed(){
 const listing=posts().filter(p=>(filter==='全部'||p.kind===filter)&&(!topic||p.topic===topic)&&(user===null||p.user===user)&&(!term||[p.title,p.body,p.topic,p.kind,users[p.user][0],p.media==='models'?'Qwen DeepSeek Kimi GLM':''].join(' ').toLowerCase().includes(term.toLowerCase())));
 $('#listTitle').textContent=term?'搜索结果':topic?'# '+topic:user!==null?users[user][0]+'的帖子':mode===3?'需求广场':mode===2?'交流论坛':'热门讨论';
 $('#filters').innerHTML=(term||topic||user!==null||mode===3)?btn('clear','',icon('corner-up-left',15)+'返回全部','more'):types.map(k=>btn('filter',k,k,'chip','aria-pressed="'+(k===filter)+'"')).join('');
 const matches=term?products.filter(p=>[p.name,p.title,p.desc].join(' ').toLowerCase().includes(term.toLowerCase())):[];
 $('#feed').innerHTML=matches.map(p=>'<a class="paper result" href="../index.html#'+p.link+'">'+p.name+' · '+p.title+icon('arrow-up-right')+'</a>').join('')+listing.slice(0,limit).map(article).join('')+(!listing.length&&!matches.length?'<div class="paper empty">没有找到相关帖子，换个关键词试试。</div>':'');
 $('#load').hidden=listing.length<=limit
}

function go(el){(typeof el==='string'?$(el):el)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function reset(){filter='全部';mode=0;user=null;term=topic=$('#query').value='';limit=6}
function update(){sideNav();feed();ranking()}
function jump(id){const p=post(id);if(!p)return;reset();limit=posts().length;if(!state.viewed.includes(id)){state.viewed.push(id);persist()}update();const el=document.getElementById(id);go(el);el.classList.add('focus');setTimeout(()=>el.classList.remove('focus'),2200)}
function toggle(arr,val){const a=state[arr];if(a.includes(val))a.splice(a.indexOf(val),1);else a.push(val);persist()}
function refresh(p){const el=document.getElementById(p.id);el.querySelector('.actions').innerHTML=actions(p);ranking()}
const editor=$('#editor'), field=editor.elements, query=$('#query');
field.title.value=state.draft.title||'';field.content.value=state.draft.body||'';field.kind.value=state.draft.kind||'经验分享';
function draft(){state.draft={title:field.title.value,body:field.content.value,kind:field.kind.value};$('#counter').textContent=field.content.value.length+' / 2000';persist()}
editor.oninput=draft;draft();
function compose(kind){$('#composer').hidden=false;if(kind)field.kind.value=kind;field.title.focus({preventScroll:true});go('#composer')}
function showAttach(){$('#attachments').innerHTML=attachment?'<img alt="已选图片" src="'+attachment+'">'+btn('remove','',icon('x'),'','aria-label="移除图片"'):''}
$('.addimg').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('.addimg input').click()}};
$('.addimg input').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{const bmp=await createImageBitmap(file),c=document.createElement('canvas'),ratio=Math.min(1,1280/Math.max(bmp.width,bmp.height));c.width=bmp.width*ratio;c.height=bmp.height*ratio;c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);attachment=c.toDataURL('image/jpeg',.84);bmp.close();showAttach()}catch(e){notice('请选择有效的图片文件')}e.target.value=''
};
editor.onsubmit=e=>{
 e.preventDefault();const title=field.title.value.trim(),body=field.content.value.trim();if(!title||!body)return notice('请填写标题和正文');
 const p={id:'u'+Date.now(),user:7,title,body,time:new Date().toLocaleDateString('zh-CN'),kind:field.kind.value,topic:topics.find(t=>(title+body).includes(t))||'',image:attachment,likes:0,views:0,replies:[]};
 state.custom.unshift(p);if(!persist()){state.custom.shift();return}editor.reset();attachment='';showAttach();draft();$('#composer').hidden=true;reset();update();go('#discussions')
};
$('#feed').oninput=e=>{if(e.target.matches('.comments textarea'))commentDrafts[e.target.form.dataset.parent]=e.target.value};
$('#feed').onsubmit=e=>{
 e.preventDefault();const f=e.target,id=f.dataset.parent,s=f.querySelector('textarea').value.trim();if(!s)return notice('请填写评论');
 (state.replies[id]??=[]).push([7,s]);if(!persist()){state.replies[id].pop();return}
 delete commentDrafts[id];const p=post(id);f.parentElement.outerHTML=comments(p);refresh(p)
};
let timer;
function search(){let raw=query.value;reset();query.value=raw;term=raw.trim();if(term)limit=posts().length;update();go(term?'#discussions':'#home')}
query.oninput=e=>{clearTimeout(timer);if(!e.isComposing)timer=setTimeout(search,320)};
query.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){clearTimeout(timer);search()}};
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function rank(tabIndex){mode=1;tab=tabIndex;expanded=true;sideNav();ranking();go('#rankings')}
function shop(){
 const gifts=['雪季海报素材包','北极星桌面壁纸'];
 modal('积分商城','<p>我的积分　<strong>'+state.points+'</strong>　·　Lv.1</p>'+gifts.map((g,i)=>'<div class="gift"><img alt="" src="'+(i?'../assets/northstar-poster.jpg':'./winter.webp')+'"><span>'+g+'</span>'+(state.gifts.includes(i)?'<a download href="'+(i?'../assets/northstar-poster.jpg':'./winter.webp')+'">下载</a>':btn('confirm',i,'5 积分兑换','more'))+'</div>').join(''))
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const {act:a,id}=b.dataset,i=+id,p=post(id);
 if(dialog.open&&a!=='copy')dialog.close();
 switch(a){
 case 'menu':
   if(i===4)return shop();if(i===1)return rank(0);
   reset();mode=i;if(i===3)filter='需求发布';update();if(!i)window.scrollTo({top:0,behavior:'smooth'});else go('#discussions');break;
 case 'points':shop();break;
 case 'confirm':modal('确认兑换','<p>兑换后将扣除 5 积分，可在积分商城下载素材。</p>'+btn('redeem',i,'确认兑换','primary'));break;
 case 'redeem':if(state.points>=5&&!state.gifts.includes(i)){state.gifts.push(i);state.points-=5;persist();sideNav()}shop();break;
 case 'top':window.scrollTo({top:0,behavior:'smooth'});break;
 case 'help':modal('社区助手','<div class="help">'+btn('compose','','分享作品或经验 '+icon('pen-line'))+btn('ask','','发布合作需求 '+icon('clipboard-list'))+btn('rank',1,'了解产品口碑 '+icon('star'))+btn('find','','搜索社区内容 '+icon('search'))+'</div>');break;
 case 'find':query.focus();break;
 case 'compose':compose(mode===3?'需求发布':'');break;
 case 'ask':compose('需求发布');break;
 case 'remove':attachment='';showAttach();break;
 case 'closeEditor':$('#composer').hidden=true;break;
 case 'rotate':rotate=rotate?0:3;ranking();break;
 case 'rank':rank(i);break;
 case 'tab':tab=i;expanded=false;ranking();break;
 case 'expandRank':expanded=!expanded;ranking();if(!expanded)go('#rankings');break;
 case 'open':jump(id);break;
 case 'detail':if(!state.viewed.includes(id)){state.viewed.push(id);persist();refresh(p)}go('#'+id);break;
 case 'person':reset();user=i;update();go('#discussions');break;
 case 'topic':{let on=topic===id;reset();if(!on)topic=id;update();go('#discussions');break}
 case 'filter':filter=id;limit=6;feed();break;
 case 'clear':reset();update();go('#discussions');break;
 case 'more':limit+=6;feed();break;
 case 'follow':toggle('following',i);all('[data-act="follow"][data-id="'+id+'"]').forEach(el=>el.outerHTML=follow(i));break;
 case 'like':case 'save':toggle(a==='like'?'liked':'saved',id);refresh(p);break;
 case 'comment':{
   let on=!openComments.has(id);if(on)openComments.add(id);else openComments.delete(id);
   let box=b.closest('article').querySelector('.comments');box.hidden=!on;b.setAttribute('aria-expanded',on);
   if(on){box.querySelector('textarea').focus({preventScroll:true});box.querySelector('form').scrollIntoView({block:'nearest'})}break}
 case 'share':{
   let url={href:location.href.split("#")[0]+"#"+id};
   const direct=location.protocol!=='file:'&&p.user!==7;
   const shareText=direct?url.href:p.title+'\n'+p.body,label=direct?'帖子链接':'帖子内容';
   try{await navigator.clipboard.writeText(shareText);notice(label+'已复制')}
   catch{modal('分享帖子','<textarea readonly rows="4" aria-label="分享帖子">'+txt(shareText)+'</textarea>'+btn('copy','','复制'+label,'primary'));$('#details textarea').select()}break}
 case 'copy':$('#details textarea').select();if(document.execCommand('copy')){dialog.close();notice('已复制')}break;
 case 'photo':modal(p?'查看图片':['镜片反光','雪道腾跃','雪镜特写'][i],p?'<img class="zoom" alt="帖子图片" src="'+txt(p.image)+'">':'<div class="zoom pos'+i+'"><img src="./winter.webp" alt="雪镜海报"></div>');break
 }
});
window.addEventListener('scroll',()=>{$('#topper').hidden=scrollY<640},{passive:true});
drawProducts();update();
function fromHash(){const id=location.hash.slice(1);if(post(id))requestAnimationFrame(()=>jump(id))}
window.addEventListener('hashchange',fromHash);fromHash();


const dock=matchMedia('(max-width:1449px)');
function positionHelp(){const el=$('.assistant');if(dock.matches)$('.userlinks').insertBefore(el,$('.userlinks a'));else $('.floating').append(el)}
positionHelp();dock.addEventListener('change',positionHelp);
