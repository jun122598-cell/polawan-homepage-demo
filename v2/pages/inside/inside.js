(() => {
  'use strict';
  document.getElementById('inside').innerHTML=String.raw`
<div class="inside-wrap wrap"><a class="back" href="#top">← 返回首页</a><div id="inside-content"></div></div>
`;
  const {one,all,enter,titleIn}=window.PWUI;
  const content=one('#inside-content');
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let fallback = {};
  function get(key,def,invalid=def) {
    let raw;
    try{raw=localStorage.getItem('pw2-'+key)}catch{return fallback[key]??def}
    if(raw===null)return fallback[key]??def;
    try{return JSON.parse(raw)}catch{return fallback[key]??invalid}
  }
  function set(key,value) {fallback[key]=value;try{localStorage.setItem('pw2-'+key,JSON.stringify(value));}catch{/* Storage can be unavailable in private windows. */} }
  const link=(href,label)=>'<a class="action black" href="'+href+'"'+(/^https?:/i.test(href)?' target="_blank" rel="noopener"':'')+'>'+label+'</a>';
  const panel=(title,body)=>'<article class="panel"><h2>'+title+'</h2>'+body+'</article>';
  const heading=(title,desc)=>'<h1>'+title+'</h1><p>'+desc+'</p>';
  const list=items=>'<ul>'+items.map(i=>'<li>'+escape(i)+'</li>').join('')+'</ul>';
  function readBriefs(){
    const saved=get('briefs',[],null);
    return Array.isArray(saved)&&saved.every(b=>b&&typeof b.name==='string'&&typeof b.goal==='string')?saved:null;
  }
  function briefList(){
    const saved=readBriefs();
    const plugin='https://dev-developer.callwan.cn/my/plugins';
    if(!saved)return '<div class="panel">'+window.PWState.block('failed',{
      size:'inline',title:'项目简报读取失败',description:'暂时无法读取本机保存的简报，请重试。',
      action:'<button type="button" data-reload-briefs>重新加载</button>'
    })+'</div>';
    if(!saved.length)return '<div class="panel">'+window.PWState.block('posts',{
      size:'inline',title:'还没有项目简报',description:'填写项目目标和业务方向，生成第一份简报。',
      action:{label:'新建项目简报',href:'#diagnosis'},
      secondary:'<a href="'+plugin+'" target="_blank" rel="noopener">提交插件</a>'
    })+'</div>';
    return link('#diagnosis','新建项目简报')+link(plugin,'提交插件')+
      saved.map(b=>panel(escape(b.name),'<p>'+escape(b.goal)+'</p><p>'+escape(b.advice||'')+'</p>')).join('');
  }
  const industryPlans = {
    tourism: {
      title:'CallWan 文旅版', intro:'一份景区资料，做成游客看得懂、能照着走的旅行攻略。',
      image:'./assets/tourism.webp', alt:'晨曦照亮云海和山间古塔',
      steps:[
        ['安排游览路线','根据开放时间、交通和客群，规划半日游或周末行程。'],
        ['制作旅行短片','挑出沿途值得停留的风景，生成分镜、旁白和图文攻略。'],
        ['接待游客咨询','用景区资料回答票务、交通和开放时间等问题。']
      ]
    },
    export: {
      title:'CallWan 出海版', intro:'把产品资料写成海外买家熟悉的表达，跟进打样和采购询盘。',
      image:'./assets/export.webp', alt:'满载集装箱的货轮驶过蓝色海面',
      steps:[
        ['了解目标市场','梳理当地买家关注的规格、认证和交付要求。'],
        ['制作多语种内容','围绕同一款产品，撰写当地语言的介绍、社媒帖文和短片脚本。'],
        ['跟进海外询盘','提取样品需求、采购数量和目标交期，整理成销售跟进清单。']
      ]
    },
    ecommerce: {
      title:'电商上新', intro:'从一件冲锋衣出发，把面料和剪裁的细节带到真实的户外场景里。',
      image:'./assets/industries/hiking.jpg', alt:'穿着冲锋衣的户外旅行者走在雪山峡谷中',
      steps:[
        ['提炼商品卖点','结合商品图和规格表，梳理面料、版型与适用场景。'],
        ['制作上新素材','用雪山远景和面料特写串起商品短片，配套生成主图文案。'],
        ['跟进购买意向','汇总评论里的尺码、库存和价格问题，整理需要回复的顾客。']
      ]
    },
    dining: {
      title:'餐饮美食', intro:'用一锅刚上桌的热气，向附近的食客介绍招牌菜和到店优惠。',
      image:'./assets/industries/hotpot.webp', alt:'重庆九宫格火锅和新鲜食材',
      steps:[
        ['推荐招牌菜','从菜单和实拍图里挑出主打菜，写清口味、分量和适合几人吃。'],
        ['发布同城内容','把锅底沸腾、食材下锅的镜头写成短片脚本，搭配门店地址和套餐信息。'],
        ['回应到店咨询','从评论中找出订座、排队和停车问题，交给门店及时跟进。']
      ]
    },
    automotive: {
      title:'汽车服务', intro:'从一条问价留言开始，了解客户意向，让门店安排合适的试驾。',
      image:'./assets/industries/drive.jpg', alt:'红色轿跑的车身侧面',
      steps:[
        ['介绍车型亮点','用实车细节和驾驶场景制作车型对比、配置介绍与短视频。'],
        ['整理购车意向','从咨询里提取意向车型、预算和购车时间，保留客户原话。'],
        ['跟进试驾预约','汇总客户方便的时间与意向门店，由销售顾问确认试驾安排。']
      ]
    }
  };
  function industryPlan(plan) {
    return `<div class="plan-layout">
      <div class="plan-copy">
        ${heading(plan.title,plan.intro)}
        <ol>${plan.steps.map(([label,body])=>`<li><h2>${label}</h2><p>${body}</p></li>`).join('')}</ol>
        ${link('#diagnosis','梳理行业需求')}
      </div>
      <figure class="plan-image"><img src="${plan.image}" alt="${plan.alt}"></figure>
    </div>`;
  }
  function renderRoute(id) {
    if(Object.hasOwn(industryPlans,id))return industryPlan(industryPlans[id]);
    switch(id) {
      case 'diagnosis': case 'trial': return heading(id==='trial'?'试用 AI 产品':'业务需求诊断','填写一个具体业务目标，生成可以继续完善的项目简报。')+'<form id="brief" class="panel"><label>项目名称<input name="name" required maxlength="80"></label><label>业务方向<select name="kind"><option>内容营销与获客</option><option>模型接入与开发</option><option>行业定制</option></select></label><label>希望解决什么问题？<textarea name="goal" required maxlength="1500"></textarea></label><button class="action black">生成项目简报</button></form>';
      case 'workbench/briefs':return heading('项目简报','管理本机保存的项目简报。')+briefList();
      case 'download':return heading('下载 CallWan','在 CallWan 官方下载页选择适合操作系统的客户端。')+link('https://www.callwan.cn/download','打开官方下载页 ↗');
      case 'model-access':return heading('接入 MaaSWan','在模型平台创建 API Key，通过兼容 OpenAI 的接口调用模型。')+panel('支持的模型','<div>'+one('.hero-logos').innerHTML+'</div>')+panel('接入步骤',list(['在模型平台创建 API Key，并设置额度。','在开发工具中配置平台提供的 base_url 与模型标识。','发起首次请求，在用量明细中核对 Token 和费用。'])+link('https://www.maaswan.cn/','进入 MaaSWan ↗'));
      case 'feedback':return heading('问题反馈','记录问题和复现步骤，可将内容复制给产品支持。')+'<form id="feedback-form" class="panel"><label>问题描述<textarea name="note" required maxlength="3000">'+escape(get('feedback',''))+'</textarea></label><button class="action black">保存反馈草稿</button><p role="status"></p></form>';
      case 'about':return heading('关于 PolaWan','PolaWan 面向企业与开发者，提供 AI 产品、模型接入和业务场景服务。')+panel('产品与服务','<p>CallWan 服务企业营销，MaaSWan 提供统一模型调用与用量管理。</p>'+link('#studio','查看 CallWan')+link('#model-platform','查看 MaaSWan'));
      default:return null;
    }
  }
  function showInside(){
    const title=one('h1',content);
    if(title)titleIn(title);
    const caption=one(':scope>p',content);
    if(caption)enter(caption,'focus',200);
    all(':scope>.panel,:scope>.action',content).forEach((el,i)=>enter(el,'up',Math.min(i+1,5)*100));
  }
  content.addEventListener('click',e=>{
    if(e.target.closest('[data-reload-briefs]'))open(renderRoute('workbench/briefs'));
  });
  content.addEventListener('submit',e=>{
    e.preventDefault();const form=e.target,d=new FormData(form);
    if(form.id==='brief'){
      const name=String(d.get('name')).trim(),goal=String(d.get('goal')).trim();if(!name||!goal)return;
      const advice={'内容营销与获客':'下一步：整理目标客群、产品资料和现有获客渠道。','模型接入与开发':'下一步：确定模型系列、预计调用量与接入方式。','行业定制':'下一步：确认现有系统、业务流程与验收条件。'}[d.get('kind')];
      const previous=readBriefs();
      if(!previous){
        let note=one('[data-brief-error]',form);
        if(!note){note=document.createElement('div');note.dataset.briefError='';form.append(note)}
        note.innerHTML=window.PWState.block('failed',{size:'mini',title:'简报未保存',description:'无法读取已有简报。请保留当前内容，稍后重新提交。'});
        return;
      }
      set('briefs',[{name,goal,advice},...previous]);location.hash='workbench/briefs';
    }else if(form.id==='post'){const msg=String(d.get('message')).trim();if(msg){set('posts',[msg,...get('posts',[])]);window.dispatchEvent(new Event('hashchange'));}}
    else if(form.id==='feedback-form'){set('feedback',String(d.get('note')).trim());one('[role=status]',form).textContent='反馈草稿已保存在本机。';}
  });

  function open(html) {
    content.innerHTML=html;
    const back=one('#inside .back'), plan=one('.plan-layout',content);
    if(plan) back.href='#solutions';
    else if(location.hash==='#model-access') back.href='#models';
    else back.href='#top';
    back.textContent=back.hash==='#top'?'← 返回首页':'← 返回';
    window.scrollTo(0,0);
    showInside();
    document.title=one('h1',content).textContent+' · PolaWan';
  }
  window.PWInside={open,renderRoute};
})();
