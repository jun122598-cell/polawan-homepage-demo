/* A direct, reviewable catalogue. It renders the same components as the product. */
(() => {
 'use strict';
 const S=window.PWState,root=document.getElementById('pw-gallery');
 const groups={empty:'内容缺省',errors:'访问与异常',notice:'网络与反馈'};
 const sets={empty:S.kinds.slice(0,6),errors:S.kinds.slice(6,12)};
 const modes={panel:'卡片',inline:'紧凑',mini:'迷你',page:'整页'};
 const usage={
  empty:'列表暂时没有内容时，指向有内容的页面。',search:'保留关键词，允许重新输入或清空筛选。',posts:'在自己的主页提供发帖入口，查看他人主页时隐藏。',saved:'区分未收藏和无权查看，提供浏览入口。',messages:'只看未读时，读完后可以回到全部消息。',gift:'在兑换记录弹窗中引导前往积分商城。',
  login:'登录成功后继续访问原内容。',forbidden:'提供身份认证入口，不显示受限内容。',missing:'失效的地址保留顶栏，并提供可用的返回路径。',offline:'整页无法访问时显示。编辑期间断网使用顶部提示。',failed:'只替换加载失败的区域，保留其他内容和输入。',maintenance:'说明服务暂不可用，提供可用的退出路径。',loading:'四角星轻转，蓝紫流光随之渐变，3.6 秒循环。','loading-trio':'三颗星依次跃起，循环 1.8 秒。'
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
   <section class="ps-surface"><h2>操作反馈</h2><div class="ps-samples">${Object.entries(tone).map(([k,t])=>`<div>${S.feedback(t,k)}<button type="button" data-tip="${k}" aria-label="预览${t}">预览</button></div>`).join('')}</div></section>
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
  root.innerHTML=`<div class="wrap ps-wrap"><div class="ps-title"><h1>状态与反馈</h1>
    <button type="button" class="ps-guide" data-spec="guide">${book}使用规范</button></div>
    <div class="ps-tools"><nav aria-label="状态分类">${Object.entries(groups).map(([key,v])=>`<a href="#states/${key}" ${key===tab?'aria-current="page"':''}>${v}</a>`).join('')}</nav>
    ${tab==='notice'?'':'<div class="ps-modes" role="group" aria-label="控件尺寸">'+row(modes,mode,'mode')+'</div>'}</div>
    ${body()}
    ${tab==='notice'?'':`<div class="ps-paths"><strong>实际页面</strong>${sections[tab].map((href,j)=>'<a href="'+href+'">'+(tab==='empty'?['搜索无结果','项目简报','兑换记录']:['页面不存在','无权限','加载失败','网络中断','服务维护'])[j]+' ↗</a>').join('')}</div>`}
   </div>`
 }
 function show(route){
  const [,section,variant,key]=route.split('/');
  tab=Object.hasOwn(groups,section)?section:'empty';
  mode=Object.hasOwn(modes,variant)?variant:'panel';
  selected=sets[tab]?.includes(key)?key:sets[tab]?.[0];
  document.title='状态与反馈 · PolaWan';
  if(dialog.open)dialog.close();
  paint();
  if(tab==='notice'&&['loading','loading-trio'].includes(variant))spec(variant)
 }
 function spec(key){
  const motion=key==='loading'||key==='loading-trio';
  const guide=key==='guide',title=guide?'使用规范':motion?'加载动效':S.preset(key).title;
  const activeSize=motion?'inline':mode;
  const dimensions=Object.entries(modes).map(([k,v])=>`<tr ${!guide&&activeSize===k?'class="is-current"':''}><th scope="row">${v}</th>${sizes[k].map(n=>'<td>'+n+'</td>').join('')}</tr>`).join('');
  dialog.innerHTML=`<header><h2 id="pw-spec-title">${title}</h2><button type="button" aria-label="关闭">${S.closeIcon}</button></header>
    ${guide?'':'<img class="ps-detail-art" src="'+S.artURL(key)+'" alt="">'}
    <p>${guide?'在页面、内容卡片、弹窗与侧栏中按可用空间选择尺寸。标题说明当前状态，正文给出原因，主按钮提供下一步操作。':usage[key]}</p>
    <div class="ps-table"><table><caption>桌面端尺寸（px）</caption><thead><tr><th>场景</th><th>插图</th><th>标题 / 行高</th><th>正文 / 行高</th><th>按钮</th></tr></thead><tbody>${dimensions}</tbody></table></div>
    ${guide?'<p>编辑过程中断网，顶部提示保留草稿。网络恢复后继续未完成的任务。校验错误跟随字段，短暂的操作结果用轻提示。</p>':
    '<div class="ps-spec-actions"><a class="ps-primary" download="PolaWan-'+key+'.svg" href="'+S.artURL(key,true)+'">下载 SVG</a></div>'}`;
  dialog.classList.toggle('ps-motion',motion);
  if(motion){
   const table=dialog.querySelector('.ps-table'),stage=document.createElement('div');
   stage.className='ps-stage';
   stage.append(dialog.querySelector('img'));
   const caption=document.createElement('span');
   caption.textContent='正在加载';stage.append(caption);
   const opts=document.createElement('div');opts.className='ps-toggle';
   opts.setAttribute('role','group');opts.setAttribute('aria-label','加载动效');
   opts.innerHTML=row({loading:'单星流光','loading-trio':'三星交替'},key,'motion');
   const meta=dialog.querySelector('p'),actions=dialog.querySelector('.ps-spec-actions');
   const save=actions.querySelector('a'),toggle=document.createElement('button');
   toggle.type='button';toggle.textContent='尺寸规范';toggle.setAttribute('aria-expanded','false');
   table.hidden=true;actions.prepend(toggle);
   toggle.onclick=()=>{
    table.hidden=!table.hidden;toggle.setAttribute('aria-expanded',String(!table.hidden));
    toggle.textContent=table.hidden?'尺寸规范':'收起规范'
   };
   dialog.querySelector('header').after(opts,stage);
   opts.onclick=e=>{
    const button=e.target.closest('[data-motion]'),next=button?.dataset.motion;
    if(!next||next===key)return;
    key=next;
    opts.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    stage.querySelector('img').src=S.artURL(key);
    meta.textContent=usage[key];save.href=S.artURL(key,true);save.download='PolaWan-'+key+'.svg';
    history.replaceState(history.state,'','#states/notice/'+key)
   };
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
  })
 }
 function validate(){
  const input=root.querySelector('#ps-input'),valid=!!input.value.trim();
  input.setAttribute('aria-invalid',String(!valid));
  root.querySelector('#ps-err').textContent=valid?'':'请填写帖子标题';return valid
 }
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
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
 root.addEventListener('submit',e=>{e.preventDefault();if(validate())S.toast('校验通过','success');else root.querySelector('#ps-input').focus()});
 dialog.addEventListener('close',()=>{
  if(['#states/notice/loading','#states/notice/loading-trio'].includes(location.hash)&&!dialog.open)history.replaceState(history.state,'','#states/notice')
 });
 dialog.addEventListener('click',e=>{if(e.target===dialog&&!dialog.contains(document.elementFromPoint(e.clientX,e.clientY)?.parentElement)){
  const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
 }});
 window.PWGallery={show,leave:()=>{if(dialog.open)dialog.close()}}
})();
