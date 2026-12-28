/* A direct, reviewable catalogue. It renders the same components as the product. */
(() => {
 'use strict';
 const S=window.PWState,root=document.getElementById('pw-gallery');
 const groups={empty:'内容缺省',errors:'访问与异常',notice:'网络与反馈'};
 const sets={empty:S.kinds.slice(0,6),errors:S.kinds.slice(6,12)};
 const modes={panel:'卡片',inline:'紧凑',mini:'迷你',page:'整页'};
 const usage={
  empty:'列表暂时没有内容时，指向有内容的页面。',search:'保留关键词，允许重新输入或清空筛选。',posts:'在自己的主页提供发帖入口，查看他人主页时隐藏。',saved:'区分未收藏和无权查看，提供浏览入口。',messages:'只看未读时，读完后可以回到全部消息。',gift:'在兑换记录弹窗中引导前往积分商城。',
  login:'登录成功后继续访问原内容。',forbidden:'提供身份认证入口，不显示受限内容。',missing:'失效的地址保留顶栏，并提供可用的返回路径。',offline:'整页无法访问时显示。编辑期间断网使用顶部提示。',failed:'只替换加载失败的区域，保留其他内容和输入。',maintenance:'说明服务暂不可用，提供可用的退出路径。',loading:'四角星轻转，蓝紫流光随之渐变，3.6 秒循环。'
 };
 const dialog=document.createElement('dialog');
 dialog.className='pw-spec';dialog.setAttribute('aria-labelledby','pw-spec-title');document.body.append(dialog);
 const expand='<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3h5v5M8 17H3v-5M16.5 3.5 11 9M3.5 16.5 9 11"/></svg>';
 const book='<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15V4a2 2 0 0 1 2-2h10v13H6a1.5 1.5 0 0 0 0 3h10M8 6h5M8 9h3"/></svg>';
 const tone={success:'修改已保存',info:'已取消收藏',warning:'请先填写标题',error:'上传失败，请重新选择文件'};
 const scenarios={offline:'网络中断',send:'发送失败',service:'服务异常',timeout:'请求超时'};
 const sizes={panel:['144 × 96','18 / 26','14 / 22','36'],inline:['112 × 75','16 / 24','14 / 22','36'],mini:['72 × 48','14 / 22','13 / 20','32'],page:['216 × 144','28 / 40','16 / 26','44']};
 const sections={empty:['#community/search/polawan2026xyz','#workbench/briefs','#shop/records'],errors:['#404','#403','#500','#offline','#503']};
 let tab,mode='panel',selected;
 const entry=(key,size=mode)=>'<article class="ps-tile">'+S.block(key,{...S.preset(key),size})+'<button class="ps-expand" type="button" data-spec="'+key+'" title="查看控件" aria-label="查看控件 · '+S.preset(key).title+'">'+expand+'</button></article>';
 const row=(data,value,name)=>Object.entries(data).map(([k,v])=>`<button type="button" data-${name}="${k}" aria-pressed="${value===k}">${v}</button>`).join('');
 function notices(){
  return `<div class="ps-notices">
   <section class="ps-surface ps-network"><h2>顶部异常提示</h2>
   <div class="ps-samples">${Object.entries(scenarios).map(([key,title])=>`<div><div class="pw-issue-sample" data-issue="${key}">${S.issueBody(key)}</div><button data-preview="${key}" type="button" aria-label="预览${title}">预览</button></div>`).join('')}</div></section>
   <section class="ps-surface"><h2>顶部操作反馈</h2><div class="ps-samples">${Object.entries(tone).map(([k,t])=>`<div><div class="pw-issue-sample">${S.feedback(t,k)}</div><button type="button" data-tip="${k}" aria-label="预览${t}">预览</button></div>`).join('')}</div></section>
   <section class="ps-surface ps-load"><h2>内容加载</h2>${entry('loading','inline')}</section>
   <section class="ps-surface ps-validate"><h2>表单校验</h2>
    <form novalidate><label for="ps-input">帖子标题</label><input id="ps-input" required maxlength="60" placeholder="请输入标题" aria-invalid="true" aria-describedby="ps-err">
     <p id="ps-err" class="pw-field-error" role="alert">请填写帖子标题</p><button class="ps-primary">校验</button></form>
   </section>
  </div>`
 }
 function body(){
  if(tab==='notice')return notices();
  const keys=sets[tab];
  if(mode==='page')return '<div class="ps-full"><div class="ps-picks">'+keys.map(k=>'<button data-key="'+k+'" aria-pressed="'+(k===selected)+'">'+S.preset(k).title+'</button>').join('')+'</div>'+entry(selected)+'</div>';
  return '<div class="ps-grid">'+keys.map(k=>entry(k)).join('')+'</div>'
 }
 function paint(){
  root.innerHTML=PWDocs.frame(tab,`<div class="wrap ps-wrap"><div class="ps-title"><h1>状态与反馈</h1>
    <a class="ps-guide" href="#states/guide">${book}使用规范</a></div>
    <div class="ps-tools"><nav aria-label="状态分类">${Object.entries(groups).map(([key,v])=>`<a href="#states/${key}" ${key===tab?'aria-current="page"':''}>${v}</a>`).join('')}</nav>
    ${tab==='notice'?'':'<div class="ps-modes" role="group" aria-label="控件尺寸">'+row(modes,mode,'mode')+'</div>'}</div>
    ${body()}
    ${tab==='notice'?'':`<div class="ps-paths"><strong>实际页面</strong>${sections[tab].map((href,j)=>'<a href="'+href+'">'+(tab==='empty'?['搜索无结果','项目简报','兑换记录']:['页面不存在','无权限','加载失败','网络中断','服务维护'])[j]+' ↗</a>').join('')}</div>`}
   </div>`);
 }
 const examples={
  panel:['search','内容卡片','社区搜索、帖子和收藏列表','12 / 6 / 20'],
  inline:['gift','弹窗与局部内容','兑换记录、会话历史','10 / 6 / 16'],
  mini:['messages','小型容器','消息预览、侧栏与表单提示','6 / 4 / 12'],
  page:['missing','整页异常','链接失效、权限不足或服务维护','24 / 10 / 28']
 };
 const guideSample=size=>{
  const [kind,label,where,space]=examples[size];
  return `<div class="ps-specimen">${S.block(kind,{...S.preset(kind),size})}</div>
   <div class="ps-use"><strong>${label}</strong><span>${where}</span><span>图文 / 标题与正文 / 操作间距　${space} px</span></div>`
 };
 function guide(){
  const dims=Object.entries(modes).map(([k,v])=>`<tr data-example="${k}" class="${k==='panel'?'is-current':''}">
    <th scope="row"><button type="button" data-size="${k}" aria-pressed="${k==='panel'}">${v}</button></th>
    ${sizes[k].map(n=>'<td>'+n+'</td>').join('')}</tr>`).join('');
  return `<div class="wrap ps-wrap ps-manual">
   <a class="ps-return" href="#states"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="m8 4-6 6 6 6M3 10h15"/></svg>返回</a>
   <div class="ps-title"><h1>状态与反馈规范</h1><button class="ps-guide" type="button" data-copy-link><svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="m8 6 2-2a4.25 4.25 0 1 1 6 6l-2 2M6 8l-2 2a4.25 4.25 0 1 0 6 6l2-2M7 13l6-6"/></svg>复制链接</button></div>
   <section class="ps-surface ps-guide-grid">
    <div class="ps-parameters"><h2>缺省与异常</h2><p>标题说明发生了什么，正文给出原因或建议。优先提供一个能继续操作的按钮。</p>
     <div class="ps-table"><table><caption>桌面端尺寸（px）</caption><thead><tr><th>场景</th><th>插图</th><th>标题 / 行高</th><th>正文 / 行高</th><th>按钮高</th></tr></thead><tbody>${dims}</tbody></table></div>
     <nav class="ps-examples" aria-label="查看控件"><a href="#states/empty">内容缺省 ↗</a><a href="#states/errors">访问与异常 ↗</a></nav>
    </div>
    <div class="ps-result" aria-live="polite">${guideSample('panel')}</div>
   </section>
   <div class="ps-paths"><strong>React 组件</strong><a href="#states/kit/state-block">内容状态</a><a href="#states/kit/message">消息提示</a></div>
   <div class="ps-behavior">
    <section class="ps-surface ps-star-rule">
     <div><h2>加载中</h2><p>仅首次打开或刷新时，首屏内容等待超过 500 毫秒才显示单星。站内切换直接展示内容，列表续页只在末尾提示。</p>
     <p>四角星保持轮廓，旋转与流光每 3.6 秒循环。开启减少动态效果时显示静态星。</p>
     <a href="#states/notice/loading">查看动效与下载 ↗</a></div>
     <div class="ps-star-example"><img alt="" class="ps-detail-art" src="${S.artURL('loading')}">正在加载</div>
    </section>
    <section class="ps-surface ps-rule-list">
     <div><h2>操作反馈</h2><a href="#states/notice">全部反馈 ↗</a></div>
     <div><strong>轻提示</strong><p>统一在顶部居中显示。常规提示停留 2.6 秒，错误提示停留 4.5 秒。悬停或聚焦时暂停。</p><button type="button" data-tip="success" aria-label="预览轻提示">预览</button></div>
     <div><strong>表单校验</strong><p>在出错字段下方说明如何修改，保留已填写的内容。</p><a href="#states/notice" aria-label="查看表单校验">查看</a></div>
     <div><strong>网络中断</strong><p>异常提示和操作反馈共用顶部居中的位置。真实断网时，操作反馈结束后恢复重试入口。</p><button type="button" data-preview="offline" aria-label="预览网络中断">预览</button></div>
    </section>
   </div>
   <div class="ps-paths"><strong>站内示例</strong><a href="#community/search/polawan2026xyz">搜索无结果 ↗</a><a href="#workbench/briefs">项目简报 ↗</a><a href="#shop/records">兑换记录 ↗</a><a href="#404">页面不存在 ↗</a><a href="#offline">网络中断 ↗</a></div>
  </div>`
 }
 async function copyGuide(b){
  const url=location.href;
  try{await navigator.clipboard.writeText(url)}
  catch{
   const field=document.createElement('input');
   field.value=url;field.readOnly=true;field.className='ps-copy-field';
   field.setAttribute('aria-label','规范链接');
   b.closest('.ps-title').after(field);field.select();
   try{if(!document.execCommand('copy'))throw new Error()}
   catch{S.toast('请复制已选中的规范链接','info');return}
   field.remove();b.focus({preventScroll:true})
  }
  S.toast('规范链接已复制','success')
 }

 // Keep the component index off the critical path of the public site.
 let catalogLoad;
 function loadCatalog(){
  const sources=document.getElementById('pc-scripts').content.querySelectorAll('script');
  return Promise.all(Array.from(sources,source=>new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.async=false;
   script.src=source.src;
   script.onload=resolve;
   script.onerror=reject;
   document.head.append(script)
  })))
 }
 function show(route){
  if(!window.PWKit){
   const active=()=>!root.hidden&&location.hash.replace(/^#\/?/,'')===route;
   const waiting=setTimeout(()=>{
    if(active())root.innerHTML=S.block('loading',{...S.preset('loading'),size:'inline'})
   },500);
   catalogLoad ||= loadCatalog();
   catalogLoad.then(()=>{
    if(active()&&window.PWKit)show(route)
   }).catch(()=>{
    catalogLoad=null;
    if(active())root.innerHTML=S.block('failed',{...S.preset('failed'),size:'page'})
   }).finally(()=>clearTimeout(waiting));
   return
  }
  const [,section,variant,key]=route.split('/');
  tab=Object.hasOwn(groups,section)?section:'empty';
  mode=Object.hasOwn(modes,variant)?variant:'panel';
  selected=sets[tab]?.includes(key)?key:sets[tab]?.[0];
  document.title='状态与反馈 · PolaWan';
  if(dialog.open)dialog.close();
  PWCatalog.leave();
  if(section==='kit'){PWKit.render(variant);return}
  if(section==='components'){PWKit.render();return}
  if(Object.hasOwn(PWCatalogData.groups,section)){
   const item=PWCatalogData.items.find(v=>v.id===variant&&v.group===section);
   PWKit.render(item?.id||'group-'+section);return
  }
  if(PWKit.hasDoc(section)){
   let content;
   if(section==='styles')content=PWDocs.frame(section,PWCatalog.render(section,variant),true);
   else if(section==='guide'){
    document.title='状态与反馈规范 · PolaWan';
    content=PWDocs.frame(section,guide(),true)
   }else content=PWDocs.render(section,true);
   PWKit.render('#states/'+section,content);
   if(section==='styles')PWCatalog.connect();
   return
  }
  PWKit.leave();
  if(PWDocs.has(section)){root.innerHTML=PWDocs.render(section);return}
  paint();
  if(tab==='notice'&&(variant==='loading'||variant?.startsWith('loading-'))){
   if(variant!=='loading')history.replaceState(history.state,'','#states/notice/loading');
   spec('loading')
  }
 }
 function spec(key){
  const motion=key==='loading';
  const title=motion?'加载动效 · 单星流光':S.preset(key).title;
  const activeSize=motion?'inline':mode;
  const dimensions=Object.entries(modes).map(([k,v])=>`<tr ${activeSize===k?'class="is-current"':''}><th scope="row">${v}</th>${sizes[k].map(n=>'<td>'+n+'</td>').join('')}</tr>`).join('');
  dialog.innerHTML=`<header><h2 id="pw-spec-title">${title}</h2><button type="button" aria-label="关闭">${S.closeIcon}</button></header>
    <img class="ps-detail-art" src="${S.artURL(key)}" alt="">
    <p>${usage[key]}</p>
    <div class="ps-table"><table><caption>桌面端尺寸（px）</caption><thead><tr><th>场景</th><th>插图</th><th>标题 / 行高</th><th>正文 / 行高</th><th>按钮</th></tr></thead><tbody>${dimensions}</tbody></table></div>
    <div class="ps-spec-actions"><a href="#states/kit/${motion?'star-loading':'state-'+key}">查看代码</a><a class="ps-primary"  download="PolaWan-${key}.svg" href="${S.artURL(key,true)}">下载 SVG</a></div>`;
  dialog.classList.toggle('ps-motion',motion);
  if(motion){
   const table=dialog.querySelector('.ps-table'),stage=document.createElement('div');
   stage.className='ps-stage';
   stage.append(dialog.querySelector('img'));
   const caption=document.createElement('span');
   caption.textContent='正在加载';stage.append(caption);
   const actions=dialog.querySelector('.ps-spec-actions'),toggle=document.createElement('button');
   toggle.type='button';toggle.textContent='尺寸规范';toggle.setAttribute('aria-expanded','false');
   table.hidden=true;actions.prepend(toggle);
   toggle.onclick=()=>{
    table.hidden=!table.hidden;toggle.setAttribute('aria-expanded',String(!table.hidden));
    toggle.textContent=table.hidden?'尺寸规范':'收起规范'
   };
   dialog.querySelector('header').after(stage);
   dialog.querySelector('h2').tabIndex=-1;
   dialog.querySelector('h2').setAttribute('autofocus','')
  }
  dialog.querySelector('header button').onclick=()=>dialog.close();
  dialog.showModal()
 }
 function preview(key){
  if(S.isOffline()){S.network();return}
  S.issue(key,async()=>{
   if(key==='offline'){
    const ok=await S.reachable();
    if(!ok){S.network();return false}
    S.toast('网络连接正常','success')
   }else S.toast('已重试','info');
   return true
  },undefined,true)
 }
 function validate(){
  const input=root.querySelector('#ps-input'),valid=!!input.value.trim();
  input.setAttribute('aria-invalid',String(!valid));
  root.querySelector('#ps-err').textContent=valid?'':'请填写帖子标题';return valid
 }
 root.addEventListener('click',e=>{
  const example=e.target.closest('[data-example]');
  if(example){
   root.querySelectorAll('[data-example]').forEach(tr=>{
    tr.classList.toggle('is-current',tr===example);
    tr.querySelector('button').setAttribute('aria-pressed',String(tr===example))
   });
   root.querySelector('.ps-result').innerHTML=guideSample(example.dataset.example);return
  }
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-copy-link')){
   root.querySelector('.ps-copy-field')?.remove();
   copyGuide(b);return
  }
  const d=b.dataset;
  if(d.mode||d.key){
   mode=d.mode||mode;selected=d.key||selected;
   history.replaceState(history.state,'','#states/'+tab+'/'+mode+(mode==='page'?'/'+selected:''));
   paint();
   root.querySelector(d.mode?'[data-mode="'+mode+'"]':'[data-key="'+selected+'"]')?.focus({preventScroll:true})
  }else if(d.spec)spec(d.spec);
  else if(d.tip)S.toast(tone[d.tip],d.tip);
  else if(d.preview||b.closest('.pw-issue-sample'))preview(d.preview||b.closest('.pw-issue-sample').dataset.issue);
 });
 root.addEventListener('input',e=>{if(e.target.id==='ps-input')validate()});
 root.addEventListener('submit',e=>{e.preventDefault();if(validate())S.toast('校验通过','success');else{root.querySelector('#ps-input').focus();S.toast('请填写帖子标题','warning')}});
 dialog.addEventListener('close',()=>{
  if(location.hash==='#states/notice/loading'&&!dialog.open)history.replaceState(history.state,'','#states/notice')
 });
 dialog.addEventListener('click',e=>{if(e.target===dialog&&!dialog.contains(document.elementFromPoint(e.clientX,e.clientY)?.parentElement)){
  const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
 }});
 window.PWGallery={show,leave:()=>{window.PWKit?.leave();window.PWCatalog?.leave();root.querySelector(".pc-screen iframe")?.remove();if(dialog.open)dialog.close()}}
})();
