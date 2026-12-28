/* Handbook-only UI. Never inject links to the handbook into business pages. */
(() => {
 'use strict';
 const {groups,items}=window.PWCatalogData;
 const styles=window.PWStyles;
 const root=document.getElementById('pw-gallery');
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const detailHash=i=>'#states/kit/'+i.id;
 const find=id=>items.find(i=>i.id===id);
 const labels=Object.keys(groups);
 const paths=[
   'M3 5h18v14H3zM3 9h18M7 7h1','M4 4h16v16H4zM4 15l5-5 4 4 2-2 5 5M15 8h1',
   'M3 5h18v14H3zM10 9l5 3-5 3z','M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v5H3zM14 15h7v5h-7z',
   'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5','M6 5h12v14H6zM2 8v8M22 8v8',
   'M6 7h12a5 5 0 0 1 0 10H6A5 5 0 0 1 6 7zM10 12h4','M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zM15 15l6 6',
   'M4 3h16v18H4zM8 8h8M8 12h8M8 16h4','M3 5h18l-7 8v6l-4 2v-8z',
   'M3 5h18v14H3zM3 10h18M16 7.5h1'
 ];
 const categories=[
  ['全站控件',[
    ['kit','交互组件库','组件总览 示例 交互 代码 AI','M8 5L1 12l7 7M16 5l7 7-7 7M14 3l-4 18'],
    ['components','控件总览','组件库 全站 控件 搜索',paths[3]],
    ['styles','共享样式','变量 联动 导出 CSS 主题 样式 编辑','M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 4h4v4H7zM13 10h4v4h-4zM7 16h4v4H7z']
  ]],
  ...[['官网与导航',0,7],['搜索与输入',7,11],['开发者与服务',11,13],['社区与交易',13,18,14],['账户与助手',18,21,19]].map(([title,a,b,iconStart=a])=>
    [title,labels.slice(a,b).map((key,j)=>[key,groups[key],key,paths[(iconStart+j)%paths.length]])])
 ];
 const matching=q=>{
  const terms=q.trim().toLowerCase().split(/\s+/);
  return items.filter(i=>{
   const hay=[i.name,groups[i.group],i.tags,i.id,i.route,i.selector,i.source].join(' ').toLowerCase();
   return terms.every(t=>hay.includes(t))
  })
 };
 function sideSearch(q){
   const area=root.querySelector('#pw-quick-results');
   if(!area)return 0;
   const match=q.trim()?matching(q):[];
   area.innerHTML=match.length?'<h2>控件 · '+match.length+'</h2>'+match.map(i=>
     '<a href="'+detailHash(i)+'">'+esc(i.name)+'</a>').join(''):'';
   area.hidden=!match.length;
   return match.length
 }

 const styleSection=group=>({search:2,filters:2,dialogs:4,auth:4,account:4,assistant:4,community:3,forum:3,products:3,shop:3,requests:3,fields:3})[group]??1;
 function input([id,label,base],values){
   const editable=styles.valid(id,base)||base.startsWith('var(--')&&base!=='var(--brand)';
   const color=base.startsWith('#');
   const v=values[id]||styles.defaults[id];
   const [lo,hi]=styles.limits(id);
   return `<label class="pc-field"><span>${esc(label)}<code>--pw-${id}</code></span>
    ${!editable?'<code>'+esc(v)+'</code>':color?`<input aria-label="${esc(label)}" type="color" data-prop="${id}" value="${esc(v)}">`:
    `<span><input aria-label="${esc(label)}" type="number" data-prop="${id}" min="${lo}" max="${hi}" value="${/^\d+px$/.test(v)?parseInt(v):''}" placeholder="自动"> px</span>`}</label>`
 }
 const header=(title,description)=>`<div class="ps-title"><h1>${esc(title)}</h1><button class="ps-guide" type="button" data-copy-link>复制链接</button></div>
   <p class="fd-lead">${esc(description)}</p>`;
 function editor(item){
   const section=styleSection(item.group);
   draft=styles.read();
   return header('共享样式','预览区使用官网原页面。调整数值后即时预览，保存到此浏览器可同步本机同址页面。')+`
    <div class="pc-tools"><div class="pc-links">
    <button type="button" class="pc-primary" data-pc-save>保存到本机</button>
    ${window.showOpenFilePicker&&location.protocol==='file:'?'<button class="fd-action" data-pc-write>写入项目样式</button>':''}
    <button class="fd-action" data-pc-export>导出共享 CSS</button>
    <button class="fd-action" data-pc-reset>恢复默认</button></div>
    <span class="pc-status" role="status"></span></div>
    <div class="pc-editor">
     <div class="pc-panel">${Object.entries(styles.sections).map(([title,fields],j)=>
       `<details ${section===j?'open':''}><summary>${title}</summary>${fields.map(f=>input(f,draft)).join('')}</details>`).join('')}</div>
     <div class="pc-view"><div class="pc-viewbar"><select id="pc-route" aria-label="预览页面">${labels.map(group=>
       '<optgroup label="'+groups[group]+'">'+items.filter(i=>i.group===group).map(i=>'<option value="'+i.id+'" '+(i===item?'selected':'')+'>'+esc(i.name)+'</option>').join('')+'</optgroup>').join('')}</select>
       <select id="pc-size" aria-label="预览宽度"><option>1440</option><option>390</option><option>1056</option><option>1920</option><option>2560</option></select>
       <a href="${esc(item.route)}">原页 ↗</a></div>
      <div class="pc-screen"><iframe title="官网实时预览" name="pw-style-preview"></iframe></div>
      <p class="pc-caption" role="status">正在打开原页面…</p><a class="pc-ref" href="${detailHash(item)}">查看控件代码与操作说明 →</a></div>
    </div>
    <p class="fd-note">恢复默认后，点击「保存到本机」可清除本机设置。需要团队共用时，将导出的文件更新到设计仓 v2/assets/component-tokens.css，再按项目流程提交。登录、弹窗等状态需在原页面操作。</p>`
 }
 let draft={}, frameObserver;
 const one=s=>root.querySelector(s);
 const status=s=>{one('.pc-status').textContent=s};
 function refresh(){
   const el=one('.pc-screen iframe');
   if(!el)return;
   const {id,group,selector}=find(one('#pc-route').value);
   el.contentWindow?.postMessage({kind:'pw-style',values:draft,id,item:{id,group,selector}},location.protocol==='file:'?'*':location.origin);
 }
 function fit(){
   const host=one('.pc-screen');
   if(!host)return;
   const w=Number(one('#pc-size').value),height=host.clientHeight;
   const scale=Math.min(1,host.clientWidth/w);
   const el=host.querySelector('iframe');
   el.width=w;
   el.height=Math.ceil(height/scale);
   el.style.transform='scale('+scale+')';
   el.style.left=(host.clientWidth-w*scale)/2+'px'
 }
 // A nested #top anchor also scrolls the outer handbook in Chromium.
 const previewURL=route=>location.pathname+(route==='#top'?'':route);
 function connect(){
   frameObserver?.disconnect();
   const iframe=one('.pc-screen iframe');
   if(!iframe)return;
   const i=find(one('#pc-route').value);
   if(i.id==='nav-mobile'||i.id==='dev-mobile')one('#pc-size').value='390';
   frameObserver=new ResizeObserver(fit);
   frameObserver.observe(iframe.parentElement);
   fit();
   iframe.onload=refresh;
   iframe.src=previewURL(i.route)
 }
 window.addEventListener('message',e=>{
   const frame=one('.pc-screen iframe');
   if(!frame||e.source!==frame.contentWindow||(e.origin!==location.origin && !(location.protocol==='file:' && e.origin==='null'))||e.data?.kind!=='pw-target')return;
   one('.pc-caption').textContent=e.data.found?'当前预览使用官网页面和共享样式，可在画面内操作。':'已打开所属页面。请根据控件说明进入相应状态。'
 });
 function sharedCSS(){
   return '/* PolaWan 共享控件样式 */\n:root {\n'+styles.fields.map(([id])=>'  --pw-'+id+': '+(draft[id]||styles.defaults[id])+';').join('\n')+'\n}\n';
 }
 // The file picker is only offered on a local copy. Never overwrite an unrelated stylesheet.
 async function writeCSS(){
   try{
     const [handle]=await window.showOpenFilePicker({multiple:false,types:[{description:'项目共享样式',accept:{'text/css':['.css']}}]});
     if(handle.name!=='component-tokens.css'){status('请选择 assets 目录的 component-tokens.css');return}
     const original=await (await handle.getFile()).text();
     const normalized=raw=>{
       const plain=raw.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,'');
       const body=/^:root\{([^{}]*)\}$/.exec(plain);
       return body?body[1].split(';').filter(Boolean).sort().join(';'):'';
     };
     const expected=':root{'+styles.fields.map(([id])=>'--pw-'+id+':'+styles.defaults[id]+';').join('')+'}';
     const css=sharedCSS();
     const prior=normalized(original);
     if(prior!==normalized(expected)&&prior!==normalized(css)){
       status('文件内容与当前版本不一致，已保留原文件。请刷新或导出 CSS 核对');return
     }
     const file=await handle.createWritable();
     await file.write(css);
     await file.close();
     styles.save(draft);
     status('已写入项目样式。重新打开该项目即可使用')
   }catch(e){if(e.name!=='AbortError')status('无法写入项目文件，请使用导出共享 CSS')}
 }
 function download(){
   const css=sharedCSS();
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([css],{type:'text/css'}));
   a.download='component-tokens.css';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 function update(){
   const fields=Array.from(root.querySelectorAll('[data-prop]'));
   const bad=fields.some(f=>!f.validity.valid);
   for(const el of root.querySelectorAll('[data-pc-save],[data-pc-export],[data-pc-write]'))el.disabled=bad;
   if(bad){status('请输入范围内的数值');return}
   for(const f of fields){
     const id=f.dataset.prop,v=f.type==='color'?f.value:f.value+'px';
     if(f.value&&v.toLowerCase()!==styles.defaults[id]?.toLowerCase()&&styles.valid(id,v))draft[id]=v;
     else delete draft[id]
   }
   status('预览中，尚未保存');
   refresh()
 }
 root.addEventListener('input',e=>{
   if(e.target.matches('[data-prop]'))update();
 });
 root.addEventListener('change',e=>{
   if(e.target.id==='pc-size'){fit();refresh()}
   if(e.target.id==='pc-route'){
     const i=find(e.target.value);
     const frame=one('.pc-screen iframe');
     history.replaceState(history.state,'','#states/styles/'+i.id);
     one('.pc-ref').href=detailHash(i);one('.pc-viewbar a').href=i.route;
     one('.pc-caption').textContent='正在打开原页面…';
     const next=frame.cloneNode(false);
     next.onload=refresh;
     next.src=previewURL(i.route);
     frame.replaceWith(next);
     root.querySelectorAll('.pc-panel details').forEach((s,n)=>s.open=n===styleSection(i.group));
     if(i.id==='nav-mobile'||i.id==='dev-mobile'){one('#pc-size').value='390';fit()}
     fit()
   }
 });
 root.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(!b)return;
   if(b.hasAttribute('data-pc-save')){
     status(styles.save(draft)?'已保存到此浏览器':'浏览器未允许存储，请导出 CSS');
     refresh()
   }
   if(b.hasAttribute('data-pc-export'))download();
   if(b.hasAttribute('data-pc-write'))writeCSS();
   if(b.hasAttribute('data-pc-reset')){
     draft={};
     for(const field of root.querySelectorAll('[data-prop]')){
       const v=styles.defaults[field.dataset.prop];
       field.value=field.type==='color'?v:/^\d+px$/.test(v)?parseInt(v):''
     }
     update()
   }
 });
 function render(key,id){
   const i=find(id);
   document.title='共享样式 · PolaWan UI';
   return '<div class="fd-body pc-body">'+editor(i||items[0])+'</div>'
 }
 window.PWCatalog={categories,has:key=>key==='components'||key==='styles'||Object.hasOwn(groups,key),sideSearch,render,connect,
   leave:()=>frameObserver?.disconnect()}
})();
