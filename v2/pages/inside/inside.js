(() => {
  'use strict';
  document.getElementById('inside').innerHTML=String.raw`
<div class="inside-wrap wrap"><a class="back" href="#top">← 返回首页</a><div id="inside-content"></div></div>
`;
  const {one,all,asset,enter,titleIn}=window.PWUI;
  const content=one('#inside-content');
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let fallback = {};
  function get(key,def) { try {const s=localStorage.getItem('pw2-'+key);return s===null ? (fallback[key]??def) : JSON.parse(s);}catch{return fallback[key]??def;} }
  function set(key,value) {fallback[key]=value;try{localStorage.setItem('pw2-'+key,JSON.stringify(value));}catch{/* Storage can be unavailable in private windows. */} }
  const link=(href,label)=>'<a class="action black" href="'+href+'">'+label+'</a>';
  const panel=(title,body)=>'<article class="panel"><h2>'+title+'</h2>'+body+'</article>';
  const heading=(title,desc)=>'<h1>'+title+'</h1><p>'+desc+'</p>';
  const list=items=>'<ul>'+items.map(i=>'<li>'+escape(i)+'</li>').join('')+'</ul>';
  const briefList=()=>get('briefs',[]).map(b=>panel(escape(b.name),'<p>'+escape(b.goal)+'</p><p>'+escape(b.advice)+'</p>')).join('');
  function renderRoute(id) {
    switch(id) {
      case 'diagnosis': case 'trial': return heading(id==='trial'?'试用 AI 产品':'业务需求诊断','填写一个具体业务目标，生成可以继续完善的项目简报。')+'<form id="brief" class="panel"><label>项目名称<input name="name" required maxlength="80"></label><label>业务方向<select name="kind"><option>内容营销与获客</option><option>模型接入与开发</option><option>行业定制</option></select></label><label>希望解决什么问题？<textarea name="goal" required maxlength="1500"></textarea></label><button class="action black">生成项目简报</button></form>';
      case 'workbench/briefs':return heading('项目简报','管理本机保存的项目简报。') +link('#diagnosis','新建项目简报')+link('#workbench/upload','提交能力包')+(briefList()||panel('默认项目','<p>还没有项目简报。可以从一个近期想解决的业务问题开始。</p>'));
      case 'download':return heading('下载 CallWan','在 CallWan 官方下载页选择适合操作系统的客户端。')+link('https://www.callwan.cn/download','打开官方下载页 ↗');
      case 'model-access':return heading('接入 MaaSWan','在模型平台创建 API Key，通过兼容 OpenAI 的接口调用模型。')+panel('支持的模型','<div>'+one('.hero-logos').innerHTML+'</div>')+panel('接入步骤',list(['在模型平台创建 API Key，并设置额度。','在开发工具中配置平台提供的 base_url 与模型标识。','发起首次请求，在用量明细中核对 Token 和费用。'])+link('https://www.maaswan.cn/','进入 MaaSWan ↗'));
      case 'workbench/upload':return uploadKit();
      case 'account':return heading('登录 / 注册','选择你要使用的产品账户。')+panel('CallWan','<p>使用营销工作台、管理客户和内容项目。</p>'+link('https://www.callwan.cn/','打开 CallWan ↗'))+panel('MaaSWan','<p>使用模型账户管理 API Key、额度与费用。</p>'+link('https://www.maaswan.cn/','打开 MaaSWan ↗'));
      case 'feedback':return heading('问题反馈','记录问题和复现步骤，可将内容复制给产品支持。')+'<form id="feedback-form" class="panel"><label>问题描述<textarea name="note" required maxlength="3000">'+escape(get('feedback',''))+'</textarea></label><button class="action black">保存反馈草稿</button><p role="status"></p></form>';
      case 'tourism':case 'export':{const travel=id==='tourism';return heading(travel?'CallWan 文旅版':'CallWan 出海版',travel?'为目的地和旅行产品设计内容与导览。':'围绕目标市场组织多语种营销与采购线索。')+'<img class="case-cover" src="'+(travel?asset('tourism.webp'):asset('export.webp'))+'" alt="">'+panel(travel?'目的地营销':'海外获客',list(travel?['行程规划与内容创作','3D 场景导览','景点内容分发与咨询接待']:['研究目标国家与客户群体','生成面向当地市场的营销内容','管理询盘、客户与跟进计划'])+link('#diagnosis','梳理行业需求'));}
      case 'about':return heading('关于 PolaWan','PolaWan 面向企业与开发者，提供 AI 产品、模型接入和业务场景服务。')+panel('产品与服务','<p>CallWan 服务企业营销，MaaSWan 提供统一模型调用与用量管理。</p>'+link('#studio','查看 CallWan')+link('#model-platform','查看 MaaSWan'));
      default:return null;
    }
  }
  function uploadKit(){
    const draft=get('capability',{}),options=['Skill','Agent','连接器','API','代码包'];
    return '<div class="ep-upload"><a class="back" href="#ep-types">← 开发者生态</a><h1>提交能力包</h1><p>填写能力说明，选择需要接入的文件。提交审核前，请先完成身份认证。</p>'+
      '<form id="ep-upload"><label>能力名称<input name="name" required maxlength="60" value="'+escape(draft.name||'')+'" placeholder="例如，门店智能客服"></label>'+
      '<label>能力类型<select name="type">'+options.map(t=>'<option'+(draft.type===t?' selected':'')+'>'+t+'</option>').join('')+'</select></label>'+
      '<label>使用场景<textarea name="description" required maxlength="1000" rows="4" placeholder="说明解决的问题、输入条件和预期结果">'+escape(draft.description||'')+'</textarea></label>'+
      '<label>能力包文件<input type="file" name="kit" accept=".zip,.json,.yaml,.yml,.md"></label>'+
      '<button class="ep-primary" type="submit">保存草稿</button><output role="status"></output></form></div>';
  }
  content.addEventListener('submit',e=>{
    if(e.target.id!=='ep-upload')return;
    e.preventDefault();
    const d=new FormData(e.target);
    set('capability',{name:d.get('name'),type:d.get('type'),description:d.get('description')});
    one('output',e.target).textContent='已保存能力说明。文件尚未上传，重新打开时需再次选择。';
  });

  function showInside(){
    const title=one('h1',content);
    if(title)titleIn(title);
    const caption=one(':scope>p',content);
    if(caption)enter(caption,'focus',200);
    all(':scope>.panel,:scope>.action',content).forEach((el,i)=>enter(el,'up',Math.min(i+1,5)*100));
  }
  content.addEventListener('submit',e=>{
    e.preventDefault();const form=e.target,d=new FormData(form);
    if(form.id==='brief'){
      const name=String(d.get('name')).trim(),goal=String(d.get('goal')).trim();if(!name||!goal)return;
      const advice={'内容营销与获客':'下一步：整理目标客群、产品资料和现有获客渠道。','模型接入与开发':'下一步：确定模型系列、预计调用量与接入方式。','行业定制':'下一步：确认现有系统、业务流程与验收条件。'}[d.get('kind')];
      set('briefs',[{name,goal,advice},...get('briefs',[])]);location.hash='workbench/briefs';
    }else if(form.id==='post'){const msg=String(d.get('message')).trim();if(msg){set('posts',[msg,...get('posts',[])]);window.dispatchEvent(new Event('hashchange'));}}
    else if(form.id==='feedback-form'){set('feedback',String(d.get('note')).trim());one('[role=status]',form).textContent='反馈草稿已保存在本机。';}
  });

  function open(id, html, previous) {
    one('#inside>.inside-wrap>.back').hidden=id==='workbench/upload';
    content.innerHTML=html;
    window.scrollTo(0,0);
    showInside();
    if(id==='workbench/upload' && previous){
      const back=one('.ep-upload .back',content);
      back.href=previous;
      back.textContent='← 返回工作概览';
    }
    document.title=one('h1',content).textContent+' · PolaWan';
  }
  window.PWInside={open,renderRoute};
})();
