/* Direct-link design handbook. Reuse live site tokens and feedback components. */
(() => {
 'use strict';
 const root=document.getElementById('pw-gallery'), state=window.PWState;
 const groups=[
  ['基础规范',[
   ['colors','颜色','品牌 主色 语义 成功 警告 错误 色板 变量 CSS 2450ff ef4033 00c37d ed8164','M12 3a9 9 0 0 0 0 18c1.8 0 2.4-1.3 1.6-2.8S13.4 15 16 15h1c3 0 4-2 4-4 0-4-4-8-9-8M7 11h.3M10 7.7h.3M15 8h.3M17.4 11h.3'],
   ['type','字体与排版','字号 字重 行高 标题 正文 文本','M4 8V5h16v3M12 5v14M8 19h8'],
   ['layout','布局与间距','边距 栅格 圆角 图片 阴影 卡片 响应式','M3 4h18v16H3zM3 9h18M9 9v11']
  ]],
  ['交互组件',[
   ['controls','按钮与表单','输入框 校验 错误 提交 禁用 渐变','M5 5h14a2 2 0 0 1 2 2v6H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 18h8M15 18h6'],
   ['rating','星级评分','点评 五星 星星 评分 口碑','M12 3l2.9 6 6.6.9-4.8 4.7 1.2 6.4-5.9-3.1L6.1 21l1.2-6.4-4.8-4.7L9 9Z']
  ]],
  ['状态与反馈',[
   ['empty','内容缺省','空状态 列表 空白 消息 收藏 搜索无结果','M3 10l4-6h10l4 6v9H3zM3 10h6l1 3h4l1-3h6'],
   ['errors','访问与异常','权限 维护 错误 404 403 网络 断网 离线 登录','M12 3 2 20h20L12 3ZM12 9v4m0 3v.1'],
   ['loading','加载中','单星 流光 动效 首屏 等待 加载状态','M12 2Q13 11 22 12 13 13 12 22 11 13 2 12 11 11 12 2Z'],
   ['notice','网络与反馈','异常 操作 提示 校验 成功 警告 通知 toast 网络中断','M21 11a9 9 0 0 1-12 8.5L4 21l1.4-5A9 9 0 1 1 21 11ZM8 11.5h.2m3.7 0h.2m3.7 0h.2'],
   ['guide','使用规范','尺寸 间距 行为 动效 说明','M12 6Q8 3 3 5v14q5-2 9 1 4-3 9-1V5q-5-2-9 1v14']
  ]]
 ];
 const icon=(d,w=18)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`;
 const copy=icon('M9 9h11v12H9zM15 6V3H4v12h2',16);
 const token=name=>getComputedStyle(document.documentElement).getPropertyValue('--'+name).trim();
 const colors=[
  ['pw-brand','品牌蓝','链接、主操作与纯色选中态'],
  ['pw-success','成功','保存成功、已通过'],
  ['pw-warning','警告','操作提示、评分与评语'],
  ['pw-error','错误','提交失败、表单校验'],
  ['pw-state-title','标题','状态标题与主要信息'],
  ['pw-state-description','说明','辅助文案与次要信息'],
  ['line','分隔线','区分相邻内容'],
  ['pw-state-canvas','页面底色','承载白色内容卡片']
 ];
 function swatches(items){
  return `<div class="fd-swatches">${items.map(([id,title,usage])=>{
   const hex=token(id).toUpperCase();
   return `<article class="fd-swatch"><button type="button" class="fd-chip fd-${id}" data-hex="${hex}" aria-label="复制${title}色值 ${hex}"><code>${hex}</code>${copy}</button><div><h3>${title}</h3><p>${usage}</p><button class="fd-var" data-token="${id}" title="复制 CSS 变量"><code>--${id}</code>${copy}</button></div></article>`
  }).join('')}</div>`
 }
 const ratingLabels=['很糟糕','较差','一般','满意','超预期'];
 const star=icon('M12 2.6l2.9 6 6.7.9-4.8 4.7 1.1 6.6-5.9-3.1-5.9 3.1 1.1-6.6-4.8-4.7 6.7-.9Z',25);
 function rating(){
  return `<fieldset class="fd-stars" aria-label="总体评分">${ratingLabels.map((title,i)=>`<label><input type="radio" name="fd-rating" value="${i+1}" ${i===3?'checked':''} aria-label="${i+1} 星，${title}"><span>${star}</span><em>${title}</em></label>`).join('')}</fieldset>`
 }
 const texts=[
  ['整页标题','28 / 40 · 600','页面暂时无法访问'],['卡片标题','18 / 26 · 600','还没有发布帖子'],
  ['紧凑标题','16 / 24 · 600','暂无兑换记录'],['说明文字','14 / 22 · 400','你兑换的商品将显示在这里'],
  ['辅助文字','13 / 20 · 400','每个账号可领取一次']
 ];
 const views={
  colors:['颜色','点击色块复制色值，点击下方变量名复制 CSS 引用',()=>`
   <div class="fd-section"><h2>品牌与语义色</h2><button class="fd-action" data-export>${icon('M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',16)}下载 CSS 变量</button></div>
   ${swatches(colors.slice(0,4))}
   <div class="fd-section"><h2>中性色</h2></div>${swatches(colors.slice(4))}
   <div class="fd-section"><h2>使用示例</h2></div>
   <div class="fd-inline fd-paper"><div><button class="ps-primary" data-tip="success">保存修改</button><a href="#states/controls">按钮与表单</a></div><div>${state.feedback('已保存','success')}${state.feedback('提交失败','error')}</div><a href="#states/rating" class="fd-score">${star} 4.78</a></div>
   <p class="fd-note">纯色操作统一使用品牌蓝。渐变按钮、渐变文字、图标和选中态沿用各自的渐变。</p>
   <div class="ps-paths"><strong>相关规范</strong><a href="#states/type">字体与排版</a><a href="#states/layout">布局与间距</a><a href="#states/loading">单星加载</a><a href="#states/empty">状态与反馈</a></div>`],
  type:['字体与排版','界面优先使用苹方，英文字体依次回退至 Helvetica Neue、Arial，中文可回退至微软雅黑。',()=>`
   <div class="fd-section"><h2>官网首页</h2><span>桌面端 · 1001 px 起</span></div>
   <div class="fd-paper fd-lines"><div><strong>首屏产品名</strong><span>72 px · 行高 1.05</span></div><div><strong>模块标题</strong><span>64 px · 窄屏根据可用宽度换行</span></div></div>
   <div class="fd-section"><h2>状态与反馈</h2><span>字号 / 行高（px） · 字重</span></div>
   <div class="fd-paper fd-lines">${texts.map(([a,b,c],i)=>`<div><div>${a}<code>${b}</code></div><p class="fd-type-${i}">${c}</p></div>`).join('')}</div>
   <div class="fd-section"><h2>字体栈</h2></div><div class="fd-paper fd-font"><code>${token('face')}</code><button class="fd-action" data-token="face">${copy}复制引用</button></div>`],
  layout:['布局与间距','底图铺满视口，导航、侧栏与正文共用左右边界',()=>`
   <div class="fd-section"><h2>内容宽度</h2><span>按视口宽度切换</span></div>
   <div class="fd-paper fd-layout"><div class="fd-widths">${[390,1055,1056,1440,1920,2560].map(n=>`<button data-width="${n}" aria-pressed="${n===1440}">${n}</button>`).join('')}</div>
   <div class="fd-ruler"><div><i></i><i></i><i></i></div></div><div class="fd-readout" aria-live="polite">两侧各 80 px · 内容 1280 px</div></div>
   <p class="fd-note">小于 1056 px 时两侧各留 16 px，1056 至 1920 px 各留 80 px，超过 1920 px 后正文以 1760 px 居中。</p>
   <div class="fd-section"><h2>圆角与阴影</h2></div>
   <div class="fd-radii">${[['官网按钮','全圆角'],['社区卡片','桌面 16 px'],['MaaSWan 卡片','20 px'],['行业卡片','20 px']].map(([k,v])=>`<article class="fd-paper"><div></div><h3>${k}</h3><span>${v}</span></article>`).join('')}</div>
   <p class="fd-note">桌面首页主要模块间距 160 px，标题与卡片相距 56 px。行业卡片保持 4∶5，图片和视频随容器裁切。MaaSWan 卡片共用柔和投影，配图按原比例缩放。</p>`],
  controls:['按钮与表单','主操作、辅助操作和不可用状态各有清晰的视觉区分',()=>`
   <div class="ps-paths"><strong>控件实图</strong><a href="#states/actions">官网按钮</a><a href="#states/fields">表单元素</a><a href="#states/search">搜索与联想</a><a href="#states/components">全部控件</a></div>
   <div class="fd-section"><h2>反馈操作按钮</h2></div>
   <div class="fd-paper fd-inline"><button class="ps-primary" data-tip="success">保存修改</button><button class="fd-action" data-tip="info">取消收藏</button><button disabled class="ps-primary">提交</button><a href="#states/guide">使用规范 ↗</a></div>
   <p class="fd-note">紧凑按钮高 32 px，常规按钮高 36 px，整页主操作高 44 px。通用反馈按钮圆角为 8 px。首页、开发者生态、开发者中心入口、导航 AI 助手和账号卡片操作使用全圆角。社区渐变主按钮、弹窗中的「取消」和产品「邀请注册」均使用全圆角。关注、标签和筛选沿用各自样式。</p>
   <div class="fd-section"><h2>输入与校验</h2></div>
   <div class="fd-paper fd-form"><label for="fd-input">帖子标题</label><input id="fd-input" maxlength="60" placeholder="请输入帖子标题" aria-describedby="fd-hint"><p id="fd-hint" aria-live="polite">最多输入 60 个字</p><button type="button" data-validate class="ps-primary">校验标题</button></div>
   <p class="fd-note">空提交时，错误提示出现在输入框下方。修改时保留原内容，校验通过后清除报错。</p>`],
  rating:['星级评分','社区点评采用五星制。可点击星星或用方向键切换评分。',()=>`
   <div class="fd-section"><h2>写点评</h2><button class="fd-action" data-clear>清空评分</button></div>
   <div class="fd-paper fd-rating">${rating()}</div>
   <div class="fd-section"><h2>只读评分</h2></div><div class="fd-paper fd-inline"><span class="fd-recap" aria-live="polite">${star.repeat(4)}<i>${star}</i>4 星</span><span class="fd-score">${star} 4.78</span></div>
   <p class="fd-note">已选星星、选中评语和评分数字使用警告橙。未选星星和其余文字使用中性色。列表保留总体评分。</p>`],
  loading:['加载中','仅使用单星流光。慢速首屏等待 500 ms 后才显示，页面切换不加全屏遮罩。',()=>`
   <div class="fd-section"><h2>单星流光</h2><button class="fd-action" data-spec="loading">${icon('M14 4h6v6M4 14v6h6M20 4l-6 6M4 20l6-6',16)}查看尺寸与 SVG</button></div>
   <div class="fd-paper fd-motion">${state.block('loading',{...state.preset('loading'),size:'inline'})}</div>
   <div class="fd-section"><h2>使用方式</h2></div><div class="fd-paper fd-lines"><div><strong>首屏</strong><span>内容就绪后立即收起。快速打开时避免短暂闪现。</span></div><div><strong>局部加载</strong><span>列表追加时仅在当前区域提示，保留已加载内容</span></div><div><strong>减少动态效果</strong><span>单次循环 3.6 秒，系统开启减少动态效果时展示静态星形</span></div></div>`]
 };
 function frame(key,content,embedded=false){
  const [group,entries]=[...PWCatalog.categories,...groups].find(([,items])=>items.some(([k])=>k===key));
  const title=entries.find(([k])=>k===key)[1];
  const main=`<div class="fd-main"><div class="fd-bar"><div><a href="#states/kit">PolaWan UI</a> <span>›</span> ${group} <span>›</span> <b>${title}</b></div><a href="#top">查看官网 ${icon('M4 12h16m-6-6 6 6-6 6',15)}</a></div>
   ${content}</div>`;
  if(embedded)return `<div class="fd-shell pk-doc">${main}</div>`;
  return `<div class="fd-shell">
   <aside class="fd-side">
    <div class="fd-top"><a href="#states/kit" class="fd-logo"><span>${icon('m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',21)}</span>PolaWan UI</a>
    <button type="button" data-menu aria-expanded="false" aria-controls="fd-menu">目录 ${icon('M4 6h16M4 12h16M4 18h16')}</button></div>
    <div id="fd-menu"><label class="fd-search">${icon('M16 16l5 5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0')}<input type="search" aria-label="搜索规范" placeholder="搜索控件和规范" id="fd-filter"><kbd>${/Mac/.test(navigator.platform)?'⌘':'Ctrl '}K</kbd></label>
    <nav aria-label="设计规范"><div id="pw-quick-results" hidden></div>${[...PWCatalog.categories,...groups].map(([label,items])=>`<section><h2>${label}</h2>${items.map(([k,v,terms,d])=>`<a href="#states/${k}" data-terms="${terms} ${k}" ${k===key?'aria-current="page"':''}>${icon(d)}${v}</a>`).join('')}</section>`).join('')}<p hidden role="status">未找到相关规范</p></nav>
    </div></aside>
   ${main}</div>`
 }
 function render(key,embedded=false){
  const [title,desc,html]=views[key];
  document.title=title+' · PolaWan UI';
  return frame(key,`<div class="fd-body"><div class="ps-title"><h1>${title}</h1><button class="ps-guide" data-copy-link>${copy}复制链接</button></div><p class="fd-lead">${desc}</p>${html()}</div>`,embedded)
 }
 const query=s=>root.querySelector(s);
 function menu(open){
  query('.fd-side').classList.toggle('is-open',open);
  query('[data-menu]').setAttribute('aria-expanded',String(open))
 }
 function search(q){
  let found=PWCatalog.sideSearch(q);
  root.querySelectorAll('#fd-menu section').forEach(section=>{
   for(const link of section.querySelectorAll('a')){
    link.hidden=!(section.querySelector('h2').textContent+' '+link.textContent+' '+link.dataset.terms).toLowerCase().includes(q.trim().toLowerCase().replace(/^#/,''));
    if(!link.hidden)found++
   }
   section.hidden=!section.querySelector('a:not([hidden])')
  });
  query('#fd-menu [role=status]').hidden=!!found
 }
 function check(){
  const input=query('#fd-input'),valid=!!input.value.trim();
  input.setAttribute('aria-invalid',String(!valid));
  query('#fd-hint').textContent=valid?'标题可用':'请填写帖子标题';
  return valid
 }
 function score(){
  const n=Number(query('.fd-stars :checked')?.value||0);
  query('.fd-recap').innerHTML=star.repeat(n)+'<i>'+star.repeat(5-n)+'</i>'+(n?n+' 星':'未评分')
 }
 async function copyText(value,button){
  try{await navigator.clipboard.writeText(value)}
  catch{
   const input=document.createElement('input');
   input.className='ps-copy-field';input.value=value;input.readOnly=true;
   button.after(input);input.select();
   try{if(!document.execCommand('copy'))throw Error()}
   catch{state.toast('请复制已选中的内容','info');return}
   input.remove();button.focus({preventScroll:true})
  }
  state.toast('已复制 '+value,'success')
 }
 function download(){
  const declarations=colors.map(([id])=>'  --'+id+': '+token(id)+';');
  declarations.push('  --pw-rating: var(--pw-warning);');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([':root {\n'+declarations.join('\n')+'\n}\n'],{type:'text/css'}));
  a.download='PolaWan-colors.css';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }
 root.addEventListener('click',event=>{
  const b=event.target.closest('button');
  if(!b){if(event.target.closest('#fd-menu a'))menu(false);return}
  const d=b.dataset;
  if('menu' in d)menu(b.getAttribute('aria-expanded')!=='true');
  if(d.pcCopy)copyText(d.pcCopy,b);
  if(d.hex||d.token)copyText(d.hex||'var(--'+d.token+')',b);
  if('export' in d)download();
  if('validate' in d){if(check())state.toast('校验通过','success');else{query('#fd-input').focus();state.toast('请填写帖子标题','warning')}}
  if('clear' in d){root.querySelectorAll('.fd-stars input').forEach(r=>r.checked=false);score()}
  if(d.width){
   const w=Number(d.width),x=w<1056?16:Math.max(80,(w-1760)/2);
   root.querySelectorAll('.fd-widths button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
   query('.fd-ruler').style.paddingInline=100*x/w+'%';
   query('.fd-readout').textContent='两侧各 '+x+' px · 内容 '+(w-x*2)+' px'
  }
 });
 root.addEventListener('input',e=>{
  if(e.target.id==='fd-filter')search(e.target.value);
  if(e.target.id==='fd-input'&&e.target.hasAttribute('aria-invalid'))check();
  if(e.target.name==='fd-rating')score()
 });
 document.addEventListener('keydown',e=>{
  if(root.hidden||!query('#fd-filter')||document.querySelector('dialog[open]'))return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();menu(true);query('#fd-filter').select();query('#fd-filter').focus()}
  if(e.target.id==='fd-filter'&&e.key==='Enter'&&!e.isComposing)query('#fd-menu a:not([hidden])')?.click();
  if(e.key==='Escape'){query('#fd-filter').value='';search('');menu(false)}
 });
 window.PWDocs={frame,render,has:key=>Object.hasOwn(views,key)}
})();
