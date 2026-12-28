/* The same standalone document powers the sandbox, source view, clipboard and download. */
(() => {
 'use strict';
 const root=document.querySelector('#pw-gallery'),{escape:esc,toast}=PWState;
 const base='#states/kit',catalog=PWCatalogData.items,groups=PWCatalogData.groups;
 const sections=[['web','官网与导航',0,7],['forms','搜索与输入',7,11],['dev','开发者与服务',11,13],['community','社区与交易',13,18],['account','账户与助手',18,21],['feedback','状态与反馈',21,22]];
 const names={...groups,feedback:'状态与反馈'};
 const byGroup=Object.fromEntries(sections.flatMap(([id,,start,end])=>Object.keys(names).slice(start,end).map(key=>[key,id])));
 const defs=Object.fromEntries(sections.map(([id,name])=>[id,name]));
 const first=['action-cw','ac-prompts','co-request-hero','ac-composer','co-hero','star-loading','industry-dali','model-single','dev-snow','co-popular','co-creators','co-loading'];
 const cleanCSS=css=>css.includes('data-part')?css.replace(/\{([^\n{}]+)\}/g,(match,line)=>' {\n  '+line.replace(/;(?=[\w-]+:)/g,';\n  ')+';\n}'):css;
 function buttonHalo(){
  const btn=document.querySelector('.cw-actions a');
  btn.onpointermove=e=>{
   const b=btn.getBoundingClientRect();
   btn.style.setProperty('--mx',(e.clientX-b.x)+'px');
   btn.style.setProperty('--my',(e.clientY-b.y)+'px')
  }
 }
 function originalExample(i,id,title){
  const [width,height,html,css]=PWParts[id];
  const action=id==='action-cw'?buttonHalo:id==='co-hero'?PWKitBanner:window.PWLiveActions?.[id];
  const js=action?'('+String(action)+')();':'';
  const sample={title,hint:i.behavior,width,height,html,css,js};
  if(id.startsWith('apps-'))return PWKitApps(sample,id);
  if(i.group==='workbench')return PWKitCenter(sample,id);
  if(i.group==='ecosystem'){
   const live=id==='dev-features'?PWKitBenefits(sample,id):PWKitEco(PWKitPartners(sample,id),id);
   if(!live.html.includes('href="#'))return live;
   const links='if(window!==parent) ('+routeDeveloperLinks.toString()+')();';
   return {...live,js:[live.js,links].filter(Boolean).join('\n')}
  }
  if(id.startsWith('ac-'))return PWKitAccountLayout(PWKitLogin(sample,id),id);
  // The stage already provides the outer gutters of the original page.
  if(id.startsWith('co-')&&html.trimStart().startsWith('<dialog'))sample.css+='\n.stage > dialog[data-part]{max-width:100%;max-height:none}';
  if(id==='co-featured'||id==='co-tasks')sample.css+='\n.stage > section > .row.hd:first-child{margin-top:0}';
  if(id==='co-actions'||id==='co-post')sample.css+='\n.stage .actions button{white-space:nowrap;width:auto}\n.stage .actions .views{margin-left:auto;white-space:nowrap}';
  if(id==='co-thread')sample.css+='\n.stage .rt-log :is(.rt-line,.rt-line > div,.rt-line > p){width:auto;height:auto;overflow-wrap:anywhere}';
  if(id.startsWith('nav-'))return PWKitNavigation(sample,id);
  if(id==='action-docs')sample.css+='\n.pw-cloud-guide[data-part]{background:#233766d4;white-space:nowrap;transition:background .2s}\n.pw-cloud-guide[data-part]:is(:hover,:focus-visible){background:#142548}';
  if(id==='action-industry')sample.css+='\n.stage > [data-part]{box-shadow:0 3px 14px #1a3c8a1a;transition:translate .2s}\n.stage > [data-part]:hover{translate:0 -2px}';
  if(id==='action-hero'||id.startsWith('banner-')||id.startsWith('media-'))return PWKitStudio(PWKitHero(sample,id),id);
  return sample
 }
 const all=catalog.map(i=>{
  const sample=originalExample(i,i.id,i.id==='ac-prompts'?'全屏对话':'官网控件');
  const demo=i.id==='co-loading'?PWKitLoading(sample):sample;
  const examples=i.id==='ac-prompts'?[originalExample(i,'ac-prompts-side','侧栏对话'),demo]:[demo];
  return {...i,examples,category:i.group,group:byGroup[i.group],en:names[i.group],desc:i.id==='co-loading'?'官网需求广场默认先展示 24 条。滚动至列表末尾自动追加，加载完毕后显示「已显示全部」。':i.use}
 });
 const states=PWState.kinds.map(kind=>{
  const loading=kind==='loading',id=loading?'star-loading':'state-'+kind;
  const [w,h,svg]=PWParts[id],preset=PWState.preset(kind);
  const name=loading?'单星加载':preset.title;
  const desc=loading?'沿用官网圆角四角星，蓝紫流光与星体每 3.6 秒完成一轮旋转。':preset.description;
  const size=loading?'inline':'panel';
  const html=`<div class="feedback" role="status">${svg}
  <strong>${esc(preset.title)}</strong>${loading?'':'<p>'+esc(preset.description)+'</p>'}
</div>`;
  return {id,name,desc,en:'状态与反馈',category:'feedback',group:'feedback',route:loading?'#states/notice/loading':PWState.kinds.indexOf(kind)<6?'#states/empty':'#states/errors',selector:'[data-pw-state="'+kind+'"]',source:'assets/states.js',layout:'插图 '+w+' × '+h+' px。'+(loading?'系统开启减少动态效果时保留静态星形。':'标题和说明居中排列。'),behavior:desc,usage:`PWState.block('${kind}', { ...PWState.preset('${kind}'), size: '${size}' })`,
   examples:[{title:name,hint:desc,width:loading?210:360,height:loading?119:184,html,css:`.feedback { text-align:center; color:#1b2a43; font:14px/1.55 "PingFang SC",sans-serif }
.feedback > svg { display:block; width:${w}px; height:${h}px; margin:0 auto 10px }
.feedback strong { font-weight:500; font-size:${loading?15:17}px }
.feedback p { color:#62718a; margin-top:6px }`}]}
 });
 const items=[...all,...states],lookup=id=>items.find(v=>v.id===id);
 const ordered=[...first.map(lookup),...items.filter(v=>!first.includes(v.id))];
 window.PWKitItems=items;
 const paths={
  stack:'m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
  all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  search:'M17 17l4.5 4.5M19 10.8a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  intro:'M12 6Q8 3 3 5v14q5-2 9 1 4-3 9-1V5q-5-2-9 1v14',
  specs:'M4 4h16v16H4zM4 10h16M10 10v10',ui:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
  ext:'M4 5h5a3 3 0 1 1 6 0h5v5a3 3 0 1 0 0 6v4h-6a3 3 0 1 0-6 0H4z',
  pw:'M3 4h18v13H3zM9 21h6M12 17v4M4 9h16',fx:'M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9M19 2v5m-2.5-2.5h5M19 17v4m-2-2h4',
  charts:'M4 20V9M11 20V4M18 20v-8',samples:'M3 4h18v16H3zM3 9h18M8 9v11',
  code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',moon:'M20.8 14.5A9 9 0 0 1 9.5 3.2 9 9 0 1 0 20.8 14.5Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5 20 20M20 4l-1.5 1.5M5.5 18.5 4 20',
  link:'M10 14a5 5 0 0 0 7 .4l3-3a5 5 0 0 0-7-7l-2 2M14 10a5 5 0 0 0-7-.4l-3 3a5 5 0 0 0 7 7l2-2',
  copy:'M8 8h13v13H8zM16 5V3H3v13h2',up:'M5 19 19 5M6 5h13v13',next:'m9 5 7 7-7 7',down:'m5 9 7 7 7-7',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',menu:'M3 5h18M3 12h18M3 19h18',reset:'M4 4v6h6M4 10a8 8 0 1 1 1 7',
  view:'M2 12Q12-3 22 12 12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',close:'M5 5l14 14M19 5 5 19'
 };
 const icon=(name,n=17)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
 Object.assign(paths,{react:paths.code,web:paths.pw,forms:paths.specs,dev:paths.ui,community:paths.ext,account:paths.intro,feedback:paths.fx});
 const docs={
  intro:['快速入门',[['start','开始使用'],['develop','开发接入'],['patterns','页面样板']]],
  react:['React 组件',[['button','按钮','PwButton'],['state-block','内容状态','StateBlock'],['message','消息提示','Message']]],
  specs:['基础规范',[['#states/colors','颜色'],['#states/type','字体与排版'],['#states/layout','布局与间距'],['#states/controls','按钮与表单'],['#states/rating','星级评分'],['#states/guide','状态与反馈'],['#states/styles','共享样式']]],
  ...Object.fromEntries(sections.map(([section,label,start,end])=>[section,[label,Object.keys(names).slice(start,end).map(key=>['group-'+key,names[key],String(items.filter(i=>i.category===key).length)])]]))
 };
 const kitRoute=id=>id.startsWith('#')?id:id?base+'/'+id:base;
 const results=[['','组件总览','PolaWan UI'],...Object.values(docs).flatMap(([kind,links])=>links.map(([id,title,en])=>[id,title,kind,en||'',id==='message'?'顶部 反馈 消息 通知 Toast':id==='state-block'?'状态 空 异常 加载':''])),...items.map(i=>[i.id,i.name,i.en,[i.tags,i.selector,i.id,i.source,i.desc].join(' ')])];
 let dark=false,active='',group='',mode='',category='',openGroups=new Set(['intro','react','web']),menuScroll=0;
 const narrow=matchMedia('(max-width:900px)');
 try{dark=localStorage.getItem('pw-kit-mode')==='dark'}catch{}
 const basic=`* { box-sizing:border-box; margin:0; padding:0 }
body { background:transparent; font-family:"PingFang SC","Microsoft YaHei",sans-serif }
button,input,select,textarea { font:inherit; color:inherit; background:none; border:none }
textarea { scrollbar-width:none }
textarea::-webkit-scrollbar { display:none }
button, a { cursor:pointer }
a { text-decoration:none; color:inherit }
:focus-visible { outline:2px solid #2450ff; outline-offset:2px }
[hidden] { display:none!important }`;
 function source(ex,previewCSS=''){
  const script=[ex.js,ex.flow?'if(window!==parent) ('+watchContent.toString()+')();':''].filter(Boolean).join('\n');
  const tag=(t,v)=>'<'+t+'>\n'+v+'\n</'+t+'>';
  const style=basic+`\nbody { display:grid; ${ex.flow?'grid-template-columns:minmax(0,1fr); ':''}place-items:center; min-height:100vh; background:transparent }
.stage { isolation:isolate; position:relative; width:${ex.flow?'min(100%, '+ex.width+'px)':ex.width+'px'}; height:${ex.flow?'auto':ex.height+'px'} }\n`+cleanCSS(ex.css)+previewCSS;
  return ['<!doctype html>','<html lang="zh-CN">','<head>','<meta charset="utf-8">','<meta name="viewport" content="width=device-width,initial-scale=1">',tag('title',esc(ex.title)),tag('style',style),'</head>','<body>','<div class="stage">',ex.html,'</div>',...(script?[tag('script',script)]:[]),'</body>','</html>'].join('\n')
 }
 function properties(i){
  return [['所属分组',i.en],['预览尺寸',i.examples[0].width+' × '+i.examples[0].height+' px'],['布局与样式',i.layout],['状态与交互',i.behavior],['官网页面',i.route],['组件选择器',i.selector],['样式与实现',i.source]]
 }
 const markdown=i=>properties(i).map(([k,v])=>'- '+k+'　'+v).join('\n');
 function exportText(i,what,n=0){
  if(what==='link')return location.href;
  if(what==='intro')return guideText();
  if(!i)return ['# PolaWan UI 组件目录',...Object.entries(defs).filter(([g])=>!mode||g===mode).map(([g,name])=>'## '+name+'\n'+items.filter(v=>v.group===g&&(!category||v.category===category)).map(v=>'- '+v.en+' '+v.name+' '+v.desc+' '+kitRoute(v.id)).join('\n'))].join('\n\n');
  if(what==='code')return source(i.examples[n]);
  if(what==='props')return markdown(i);
  if(what==='usage')return i.usage;
  const fence=String.fromCharCode(96).repeat(3);
  const examples=i.examples.map(ex=>['## '+ex.title,ex.hint,fence+'html',source(ex),fence].join('\n')).join('\n\n');
  if(what==='examples')return examples;
  return ['# '+i.name+' '+i.en,i.desc,examples,'## 控件规范',markdown(i),i.usage?'## 站内调用\n'+fence+'js\n'+i.usage+'\n'+fence:'',...related(i).map(v=>v.name+' · '+kitRoute(v.id))].filter(Boolean).join('\n\n')
 }
 async function copy(text,done){
  try{await navigator.clipboard.writeText(text)}
  catch{
   const t=document.createElement('textarea'),focused=document.activeElement;
   t.className='pk-clip';t.readOnly=true;t.value=text;root.append(t);t.select();
   let ok=false;try{ok=document.execCommand('copy')}catch{}
   t.remove();focused?.focus({preventScroll:true});
   if(!ok){
    const d=document.createElement('dialog');d.className='pk-manual';
    d.innerHTML='<button>关闭</button><p>浏览器未允许自动复制，请复制已选中的内容。</p>';d.append(t);t.className='';
    root.append(d);d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal();t.select();return
   }
  }
  if(done)done();else toast('已复制到剪贴板','success')
 }
 function nav(){
  return `<aside class="pk-side">
   <div class="pk-brand"><a href="${base}"><span>${icon('stack',22)}</span>PolaWan UI</a>
    <button data-pk="menu" aria-expanded="false" aria-controls="pk-list">目录 ${icon('menu')}</button></div>
   <div id="pk-list">
    <label class="pk-query">${icon('search')}<input id="pk-filter" type="search" aria-label="搜索组件和规范" placeholder="搜索组件和规范" autocomplete="off"><kbd>${/Mac/.test(navigator.platform)?'⌘':'Ctrl '}K</kbd></label>
    <div class="pk-results" hidden></div>
    <nav aria-label="组件库目录"><a class="pk-index" href="${base}">${icon('all',18)}组件总览</a>
    ${Object.entries(docs).map(([id,[name,links]])=>`<details class="pk-group" data-group="${id}" ${openGroups.has(id)?'open':''}>
      <summary>${icon(id,18)}${name}<small>${defs[id]?items.filter(i=>i.group===id).length:links.length}</small>${icon('down',14)}</summary>
      ${links.map(([key,text,en])=>`<a href="${kitRoute(key)}">${text}${en?'<small>'+en+'</small>':''}</a>`).join('')}
     </details>`).join('')}</nav>
   </div>
  </aside>`
 }
 function bar(title,crumb){
  return `<header class="pk-bar"><div><a href="${base}">PolaWan UI</a>${crumb?icon('next',13)+`<a href="${kitRoute(crumb)}">${defs[crumb]}</a>`:''}${icon('next',13)}<b>${title}</b></div>
   <div><button data-pk="theme" aria-label="切换至${dark?'浅':'深'}色模式" title="切换至${dark?'浅':'深'}色模式">${icon(dark?'sun':'moon',19)}</button><a href="#top">查看官网 ${icon('up',16)}</a></div></header>`
 }
 const related=i=>items.filter(v=>v.category===i.category&&v.id!==i.id).slice(0,4);
 function frame(i,n,mini=false){
  const live=mini&&i.examples[n].thumbnail;
  const ex=live||i.examples[n];
  return `<iframe class="pk-frame" data-id="${i.id}" data-n="${n}" height="${ex.height+40}" title="${esc(i.name)} · ${esc(ex.title)}" sandbox="allow-scripts${!mini&&i.group==='dev'&&ex.html.includes('target="_blank"')?' allow-popups allow-popups-to-escape-sandbox':''}" referrerpolicy="no-referrer" ${live?'data-live':mini?'tabindex="-1" inert aria-hidden="true"':''}></iframe>`
 }
 function card(i){
  const miniature=`<div class="pk-mini">${frame(i,0,true)}</div>`;
  const caption=`<h2>${esc(i.name)}${icon('up',17)}</h2><p>${esc(i.en)}</p>`;
  const target=kitRoute(i.id);
  // An interactive preview must not be nested in the link to its detail page.
  const body=i.examples[0].thumbnail?
   `<div class="pk-card">${miniature}<a class="pk-caption" href="${target}">${caption}</a></div>`:
   `<a class="pk-card" href="${target}">${miniature}<div class="pk-caption">${caption}</div></a>`;
  return `<article class="pk-entry">${body}<a class="pk-direct" href="${target}/code" aria-label="${esc(i.name)} · 查看代码">${icon('code',14)} 查看代码</a></article>`
 }
 function overview(){
  const shown=ordered.filter(i=>(!mode||i.group===mode)&&(!category||i.category===category));
  const label=names[category]||defs[mode]||'组件总览';
  return bar(label)+`<div class="pk-hero">
   <h1>${mode?label:'PolaWan 2.0 组件库'}</h1><p>${mode?shown.length+' 项 · '+defs[mode]:catalog.length+' 项官网控件，'+states.length+' 种状态与反馈'}。查看原页示例或试用可安装的 React 组件。</p>
   <div class="pk-tools"><a class="pk-btn main" href="#states/kit/button">${icon('code')}试用 React 组件</a><button class="pk-btn" data-copykit="directory">${icon('copy',16)}复制${mode?'分组':'目录'}给 AI</button>
    <a class="pk-btn" href="${kitRoute('patterns')}">页面样板 ${icon('next',14)}</a></div>
  </div>
  <nav class="pk-tabs" aria-label="组件分类">${Object.entries({'':'全部',...defs}).map(([key,name])=>`<a href="${kitRoute(key)}" ${key===mode?'aria-current="page"':''}>${name}</a>`).join('')}</nav>
  <div class="pk-grid">${shown.map(card).join('')}</div>`
 }
 function aiButton(i){
  return `<details class="pk-ai"><summary class="pk-btn main">${icon('copy',16)}复制给 AI ${icon('down',14)}</summary>
   <div>${[['all','整页 Markdown'],['examples','全部示例'],...(i.usage?[['usage','站内调用']]:[]),['props','控件规范']].map(([key,label])=>`<button data-copykit="${key}">${label}</button>`).join('')}</div></details>`
 }
 function highlight(code){
  return code.split(/(<!--[\s\S]*?-->|"[^"\n]*"|'[^'\n]*'|<\/?[\w-]+|\b(?:const|let|function|return|if|else|true|false|new|class|async|await|for|of|while|false)\b|#[a-f\d]{3,8}\b)/gi).map((t,k)=>k%2?`<span class="pk-${t.startsWith('<')?'tag':/^["']/.test(t)?'str':'keyword'}">${esc(t)}</span>`:esc(t)).join('')
 }
 function example(i,ex,n){
  return `<section class="pk-example" data-n="${n}">
   <div class="pk-section"><div><h2>${esc(ex.title)}</h2><p>${esc(ex.hint)}</p></div>
    <div class="pk-toggle"><button data-pk="preview" aria-pressed="true">${icon('view')}预览</button><button data-pk="code" aria-pressed="false">${icon('code')}代码</button></div>
   </div>
   <div class="pk-paper">
    <div class="pk-show">${frame(i,n)}</div>
    <pre hidden tabindex="0"><code>${highlight(source(ex))}</code></pre>
    <div class="pk-foot"><button data-pk="reset">${icon('reset',15)}重置</button><span>HTML</span><button data-pk="download">${icon('download',15)}下载示例</button><button data-copykit="code">${icon('copy',15)}复制代码</button></div>
   </div>
  </section>`
 }
 function detail(i){
  const k=ordered.indexOf(i),step=(delta,label)=>{
   const other=ordered[k+delta];
   return other?`<a href="${kitRoute(other.id)}">${label}　<b>${esc(other.name)}</b></a>`:'<span></span>'
  };
  return bar(i.name,i.group)+`<div class="pk-title"><h1>${esc(i.name)}</h1><div class="pk-tools"><button data-copykit="link" class="pk-btn" title="复制链接" aria-label="复制链接">${icon('link')}</button>${aiButton(i)}</div></div>
   <p class="pk-intro">${esc(i.desc)}</p>
   <div class="pk-tools"><a class="pk-btn" href="${i.route}">打开原页 ${icon('up')}</a>
    <a class="pk-btn" href="${kitRoute('group-'+i.category)}">${esc(i.en)} ${icon('next',14)}</a>${i.group==='feedback'?'':'<a class="pk-btn" href="#states/styles/'+i.id+'">调整共享样式</a>'}</div>
   ${i.category==='feedback'||i.category==='actions'?'<div class="pk-tools"><a class="pk-btn main" href="#states/kit/'+(i.category==='feedback'?'state-block':'button')+'">查看 React 组件</a></div>':''}
   ${i.examples.map((ex,n)=>example(i,ex,n)).join('')}
   <p class="pk-footnote">复制的代码沿用官网 assets 相对路径。下载示例后可单独打开，完整业务流程请在原页体验。</p>
   <div class="pk-section"><h2>控件规范</h2><button data-copykit="props">${icon('copy',15)}复制规范</button></div>
   <div class="pk-paper pk-notes">${properties(i).map(([key,v])=>`<p><b>${key}</b>${esc(v)}</p>`).join('')}</div>
   ${i.usage?`<div class="pk-section"><h2>官网内调用</h2><button data-copykit="usage">${icon('copy',15)}复制调用</button></div><div class="pk-paper"><pre><code>${highlight(i.usage)}</code></pre></div>`:''}
   <div class="pk-section"><h2>同组控件</h2></div>
   <div class="pk-tools">${related(i).map(v=>`<a class="pk-btn" href="${kitRoute(v.id)}">${esc(v.name)} ${icon('next',14)}</a>`).join('')}<a class="pk-btn" href="${base}">组件总览</a></div>
   <div class="pk-pager">${step(-1,'上一个')}${step(1,'下一个')}</div>`
 }
 const guide=[
  ['找到官网控件','输入中文名称、所在页面或 CSS 选择器。按 ⌘ K 或 Ctrl K 搜索，按回车进入首个结果。'],
  ['直接浏览','控件按官网区域分组。向下滚动即可连续查看，左侧目录可以直达指定分组。'],
  ['查看代码','预览和代码来自同一份 HTML。使用「打开原页」进入完整业务流程；在「复制给 AI」中选择说明、代码或整页 Markdown。']
 ];
 const develop=[
  ['使用 React 组件','按钮、内容状态和消息提示共用一个本地安装包。下载后按页面说明安装，选择 TypeScript 或 JavaScript，再复制完整示例。需要 React 和 React DOM 18.2 或 19。'],
  ['先看原页','根据控件详情的页面、文件和选择器定位实际实现。需要跨页面数据、服务请求或登录时，复用现有页面的业务逻辑。'],
  ['使用原页示例','预览按官网已有 DOM、对应视口的样式和局部交互整理。示例使用原生 HTML、CSS 和 JavaScript。复制代码时请保留 assets 相对路径。点击「下载示例」会把配图嵌入 HTML，可单独打开。'],
  ['处理等待','首屏未就绪超过 500 毫秒再显示单星。社区已知结构的区域保留骨架，追加列表在末尾直接加载，保留已读内容。']
 ];
 const guideText=()=>(active==='start'?guide:develop).map(([title,text])=>'## '+title+'\n'+text).join('\n\n');
 function manual(){
  const start=active==='start',title=start?'开始使用':'开发接入';
  return bar(title)+`<div class="pk-title"><h1>${title}</h1><button class="pk-btn" data-copykit="intro">${icon('copy')}复制说明</button></div>
   <div class="pk-steps">${(start?guide:develop).map(([a,b])=>`<section><h2>${a}</h2><p>${b}</p></section>`).join('')}</div>
   <div class="pk-tools"><a href="#states/colors" class="pk-btn">品牌色</a><a href="#states/kit/button" class="pk-btn main">试用按钮</a><a href="${kitRoute('star-loading')}" class="pk-btn">查看单星加载</a><a href="${kitRoute('patterns')}" class="pk-btn">页面样板</a></div>`
 }
 function samples(){
  return bar('页面样板')+`<div class="pk-title"><h1>页面样板</h1></div><p class="pk-intro">选择页面中的控件查看对应代码，也可以直接打开官网原页。</p><div class="pk-samples">${[
   ['官网首页','#top','banner-call',['action-cw','media-switch','industry-dali','model-single']],
   ['开发者生态','#ecosystem','dev-film',['dev-features','dev-partner-switch','dev-lookup']],
   ['社区首页','#community','co-hero',['co-popular','co-creators','co-actions']],
   ['需求广场','#requests','co-request-hero',['co-request-selects','co-request-card','co-loading']],
   ['开发者中心','#workbench','dev-snow',['dev-enter','dev-docs','dev-insights']],
   ['积分商城','#shop','co-shop-guest',['co-goods','co-buy','co-rules']]
  ].map(([name,href,id,components])=>`<section class="pk-paper"><a href="${href}"><div class="pk-mini">${frame(lookup(id),0,true)}</div><h2>${name} ${icon('up')}</h2></a><div class="pk-tools">${components.map(id=>`<a href="${kitRoute(id)}">${lookup(id).name}</a>`).join('')}</div></section>`).join('')}</div>`
 }
 const $=sel=>root.querySelector(sel);
 function frameExample(f){
  const ex=lookup(f.dataset.id).examples[Number(f.dataset.n)];
  return f.hasAttribute('data-live')?ex.thumbnail:ex
 }
 function measure(f){
  const host=f.parentElement,mini=host.classList.contains('pk-mini');
  const ex=frameExample(f);
  // Keep navigation and footer examples readable by using their responsive layouts.
  const w=f.hasAttribute('data-live')?Math.max(260,Math.min(ex.width+36,host.clientWidth)):
   ex.flow&&!mini?Math.min(ex.width+36,Math.max(320,host.clientWidth)):ex.width+36;
  const h=(Number(f.dataset.contentHeight)||ex.height)+40;
  if(f.height!==String(h))f.height=String(h);
  const factor=Math.min(1,host.clientWidth/w,(mini?host.clientHeight:ex.flow?h:640)/h);
  if(!mini)host.style.height=Math.max(176,Math.ceil(h*factor)+28)+'px';
  f.style.width=w+'px';f.style.transform=`translate(-50%, -50%) scale(${factor})`
 }
 const resizer=new ResizeObserver(entries=>entries.forEach(({target})=>{if(target.firstElementChild)measure(target.firstElementChild)}));
 const assetToken=/\.\/assets\/[\w.\/-]+\.(?:png|webp|jpe?g|svg|mp4)(?:\?rev=[\da-f]+)?/ig;
 function resolveAssets(html,assets){
  if(!assets)return html;
  return html.replace(assetToken,
    file=>assets[file.split('?')[0]]||file)
 }
 // Keep copyable paths readable. Only embed this example's local media on download.
 async function standalone(html){
  const assets=window.PWOfflineAssets||{};
  const files=[...new Set(html.match(assetToken)||[])];
  await Promise.all(files.map(async file=>{
   const key=file.split('?')[0];
   if(assets[key])return;
   if(file.includes('..'))throw Error('asset');
   const response=await fetch(file,{mode:'same-origin'});
   if(!response.ok)throw Error('asset');
   const image=await response.blob();
   if(!image.type.startsWith('image/')&&image.type!=='video/mp4')throw Error('media');
   assets[key]=await new Promise((ok,fail)=>{
    const r=new FileReader();
    r.onload=()=>ok(r.result);r.onerror=()=>fail(r.error);
    r.readAsDataURL(image)
   })
  }));
  return resolveAssets(html,assets)
 }
 async function download(button,i,n){
  button.disabled=true;button.setAttribute('aria-busy','true');
  try{
   const html=await standalone(source(i.examples[n]));
   if(!button.isConnected)return;
   const a=document.createElement('a');a.download=`polawan-${i.id}-${n+1}.html`;
   a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
  }catch{
   toast('示例素材未能加载，请稍后重试或使用组件库离线包。','error')
  }finally{
   button.disabled=false;button.removeAttribute('aria-busy')
  }
 }
 // Measure the natural block size inside an opaque sandbox, never its viewport height.
 function watchContent(){
  const stage=document.querySelector('.stage');
  new ResizeObserver(()=>parent.postMessage({type:'pw-kit-height',height:Math.ceil(stage.getBoundingClientRect().height)},'*')).observe(stage,{box:'border-box'})
 }
 function routeDeveloperLinks(){
  document.addEventListener('click',e=>{
   const link=e.target.closest('a[href^="#"]');
   if(!link?.hash||e.defaultPrevented)return;
   e.preventDefault();
   parent.postMessage({type:'pw-kit-link',hash:link.hash},'*')
  })
 }
 window.addEventListener('message',e=>{
  if(e.data?.type==='pw-kit-link'){
   const frame=root.querySelector('.pk-show iframe[data-id^="dev-"]');
   const hash=e.data.hash;
   if(frame&&frame.contentWindow===e.source&&typeof hash==='string'&&/^#(?:ep-(?:dev|dis|rights|partner-dev|partner-dis)|account\/identity|community)$/.test(hash))location.hash=hash;
   return
  }
  if(e.data?.type==='pw-kit-studio'&&root.querySelector('.pk-show iframe[data-id="action-hero"]')?.contentWindow===e.source){
   location.hash='studio';return
  }
  if(e.data?.type!=='pw-kit-height'||!Number.isSafeInteger(e.data.height)||e.data.height<1||e.data.height>5000)return;
  const frame=[...root.querySelectorAll('.pk-frame[data-flow]')].find(f=>f.contentWindow===e.source);
  if(!frame||Number(frame.dataset.contentHeight)===e.data.height)return;
  frame.dataset.contentHeight=String(e.data.height);measure(frame)
 });
 function fill(f){
  const fresh=f.cloneNode(false),ex=frameExample(f);
  delete fresh.dataset.contentHeight;
  const mini=f.closest('.pk-mini');
  let previewCSS='';
  if(ex.flow){
   fresh.dataset.flow='';
   // The frame follows the stage. Avoid a flashing gutter while its size message is in flight.
   previewCSS+='\n:root{scrollbar-width:none}:root::-webkit-scrollbar{display:none}'
  }
  if(mini&&f.dataset.id==='co-loading')previewCSS+='\n.request-stream{scrollbar-width:none}.request-stream::-webkit-scrollbar{display:none}';
  let html=source(ex,previewCSS);
  // Thumbnails show the actual layout without downloading multiple full-length videos.
  if(mini)html=html.replace(/\s(?:src|data-movie)="\.\/assets\/[^"]+\.mp4"/g,'');
  fresh.srcdoc=resolveAssets(html,window.PWOfflineAssets);
  f.replaceWith(fresh);measure(fresh);return fresh
 }
 const viewport=new IntersectionObserver(entries=>{
  for(const {target, isIntersecting} of entries){
   if(!target.isConnected)continue;
   const old=target.firstElementChild;
   if(isIntersecting&&!old.hasAttribute('srcdoc'))fill(old);
   if(!isIntersecting&&old.hasAttribute('srcdoc')){
    const light=old.cloneNode(false);light.removeAttribute('srcdoc');old.replaceWith(light)
   }
  }
 },{rootMargin:'750px 0px'});
 // The menu owns its scroll position. Replacing the examples must not replace the menu.
 function selectLink(href){
  const side=$('.pk-side');
  side.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const link=[...side.querySelectorAll('nav a')].find(a=>a.hash===href);
  if(!link)return;
  const details=link.closest('details');
  if(details)details.open=true;
  link.setAttribute('aria-current','page');
  revealLink()
 }
 function revealLink(){
  const side=$('.pk-side'),link=side.querySelector('[aria-current]');
  if(!link||!link.getClientRects().length)return;
  const item=link.getBoundingClientRect(),box=side.getBoundingClientRect();
  // Only reveal an offscreen destination (e.g. a deep link or a search result).
  const top=narrow.matches?side.querySelector('.pk-brand').getBoundingClientRect().bottom+6:box.top+side.clientTop;
  if(item.bottom<=top)side.scrollTop+=item.top-top;
  else if(item.top>=box.bottom)side.scrollTop+=item.bottom-box.bottom+side.clientTop
 }
 function render(id='',doc=''){
  window.PWReactDocs?.unmount();
  const component=docs.react[1].find(([route])=>route===id);
  const i=lookup(id);
  category=i?.category||(id.startsWith('group-')&&Object.hasOwn(names,id.slice(6))?id.slice(6):'');
  mode=Object.hasOwn(defs,id)?id:category?byGroup[category]:'';
  active=(component||doc||i||['start','develop','patterns'].includes(id))?id:'';
  group=component?'react':doc?'specs':i?.group||mode||(active?'intro':'');
  if(group)openGroups.add(group);
  if(!doc)document.title=(i?i.name+' '+i.en:defs[mode]||results.find(r=>r[0]===active)?.[1]||'组件总览')+' · PolaWan UI';
  resizer.disconnect();viewport.disconnect();
  root.classList.add('pk-host');root.classList.toggle('pk-dark',dark);
  if(!$('.pk-shell')){
   root.innerHTML=`<div class="wrap pk-shell">${nav()}<div class="pk-main"></div></div>`;
   root.querySelectorAll('.pk-group').forEach(d=>d.addEventListener('toggle',()=>{
    if(d.isConnected)d.open?openGroups.add(d.dataset.group):openGroups.delete(d.dataset.group)
   }));
   const side=$('.pk-side');
   if(!narrow.matches)side.scrollTop=menuScroll;
   // The site router hides the gallery before leave(), when scrollTop already reads zero.
   side.addEventListener('scroll',()=>{
    if(!root.hidden&&(!narrow.matches||side.classList.contains('is-open')))menuScroll=side.scrollTop
   })
  }else if($('#pk-filter').value){
   $('#pk-filter').value='';search('');menu(false)
  }
  const main=$('.pk-main');
  main.classList.toggle('pk-content',!doc);
  if(component){
   main.classList.remove('pk-content');
   main.innerHTML='<div class="pk-content">'+bar(component[1])+'</div><div class="pr-root"></div>';
   PWReactDocs.mount(main.querySelector('.pr-root'),id,copy)
  }else main.innerHTML=doc|| (i?detail(i):active==='patterns'?samples():active?manual():overview());
  const current=category?'group-'+category:active;
  selectLink(mode&&!current?'':kitRoute(current));
  main.querySelectorAll('.pk-show,.pk-mini').forEach(el=>{resizer.observe(el);if(el.classList.contains('pk-mini'))viewport.observe(el);else fill(el.firstElementChild)});
  if(i&&location.hash===kitRoute(id)+'/code') $('.pk-example [data-pk="code"]')?.click()
 }
 function leave(){
  window.PWReactDocs?.unmount();
  if(!root.classList.contains('pk-host'))return;
  resizer.disconnect();viewport.disconnect();
  const side=$('.pk-side');
  if(side&&!root.hidden&&(!narrow.matches||side.classList.contains('is-open')))menuScroll=side.scrollTop;
  root.replaceChildren();root.classList.remove('pk-host','pk-dark')
 }
 function search(term){
  const words=term.trim().toLowerCase().split(/\s+/),out=$('.pk-results');
  out.hidden=!term.trim();$('.pk-side nav').hidden=!out.hidden;
  if(out.hidden){out.replaceChildren();return}
  const list=results.filter(r=>words.every(w=>r.join(' ').toLowerCase().includes(w)));
  out.innerHTML=`<p role="status">${list.length?'找到 '+list.length+' 项':'没有找到匹配项，请换个关键词'}</p>`+list.map(([id,name,sub])=>`<a href="${kitRoute(id)}">${esc(name)}<small>${esc(sub)}</small></a>`).join('')
 }
 function menu(on){
  const side=$('.pk-side');
  if(!on&&narrow.matches&&side.classList.contains('is-open'))menuScroll=side.scrollTop;
  side.classList.toggle('is-open',on);$('[data-pk="menu"]').setAttribute('aria-expanded',String(on));
  if(on&&narrow.matches){side.scrollTop=menuScroll;revealLink()}
 }
 root.addEventListener('input',e=>{if(e.target.id==='pk-filter')search(e.target.value)});
 document.addEventListener('keydown',e=>{
  if(!$('.pk-shell')||e.isComposing||document.querySelector('dialog[open]'))return;
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
   e.preventDefault();menu(true);$('#pk-filter').select();$('#pk-filter').focus()
  }
  if(e.key==='Enter'&&e.target.id==='pk-filter')$('.pk-results a')?.click();
  if(e.key==='Escape'){
   if($('.pk-ai[open]')){$('.pk-ai').open=false;$('.pk-ai summary').focus();return}
   $('#pk-filter').value='';search('');menu(false)
  }
 });
 root.addEventListener('click',e=>{
  if(!e.target.closest('.pk-shell'))return;
  const list=$('.pk-ai[open]');
  if(list&&!e.target.closest('.pk-ai'))list.open=false;
  if(e.target.closest('.pk-side a')){
   menu(false);$('#pk-filter').value='';search('');return
  }
  const b=e.target.closest('button');if(!b)return;
  const {pk,copykit}=b.dataset,area=b.closest('.pk-example'),i=lookup(active),n=+(area?.dataset.n||0);
  if(copykit){
   if(list){list.open=false;list.querySelector('summary').focus()}
   copy(exportText(i,copykit,n));return
  }
  if(pk==='menu')menu(b.getAttribute('aria-expanded')!=='true');
  if(pk==='theme'){
   dark=!dark;try{localStorage.setItem('pw-kit-mode',dark?'dark':'light')}catch{}
   root.classList.toggle('pk-dark',dark);b.innerHTML=icon(dark?'sun':'moon',19);
   b.title='切换至'+(dark?'浅':'深')+'色模式';b.setAttribute('aria-label',b.title);
   root.querySelectorAll('.pk-show .pk-frame').forEach(f=>{
    const fresh=fill(f),code=fresh.closest('.pk-example')?.querySelector('code');
    if(code)code.innerHTML=highlight(source(lookup(f.dataset.id).examples[Number(f.dataset.n)]))
   })
  }
  if(!area)return;
  if(pk==='reset')fill(area.querySelector('iframe'));
  if(pk==='code'||pk==='preview'){
   if(n===0&&location.hash.startsWith(kitRoute(i.id)))history.replaceState(history.state,'',kitRoute(i.id)+(pk==='code'?'/code':''));
   area.querySelectorAll('.pk-toggle button').forEach(v=>v.setAttribute('aria-pressed',String(v===b)));
   area.querySelector('.pk-show').hidden=pk==='code';
   area.querySelector('pre').hidden=pk!=='code';
   area.querySelector('[data-pk="reset"]').disabled=pk==='code'
  }
  if(pk==='download')download(b,i,n)
 });
 window.PWKit={render,leave,hasDoc:key=>docs.specs[1].some(([href])=>href==='#states/'+key)}
})();
