/* Navbar, footer and FAQ retain their original markup. Let the browser lay out each open state. */
window.PWKitNavigation = function (example, id) {
  if (!id.startsWith('nav-')) return example;
  const standalone = id === 'nav-faq', footer = id === 'nav-footer' || standalone;
  const tools = ['nav-header','nav-community','nav-mobile','nav-tools'].includes(id);
  const small = id === 'nav-mobile';
  const search = id === 'nav-community';
  const sample = { ...example, flow:true, html:example.html.replace(/ data-part="\d+"/g,'') };
  const core = `
.stage { color:#17191d; font:400 14px/20px "PingFang SC","Helvetica Neue",Arial,"Microsoft YaHei",sans-serif; --blue:#2450ff; }
.brand { display:inline-block; vertical-align:middle; }
.brand img { display:block; width:117px; max-width:100%; height:auto; }
a, summary, button { transition:color .18s, background .18s, border-color .18s, box-shadow .18s; }
a:is(:hover,:focus-visible,[aria-current=page]), summary:is(:hover,:focus-visible) { color:var(--blue); }
:focus-visible { border-radius:4px; }
@media (prefers-reduced-motion:reduce) { .stage * { transition:none!important; animation:none!important; } }`;
  if (footer) {
    sample.hint='移到问题上查看高亮，点击标题或按回车键展开、收起。多条回答可同时展开。';
    sample.css = core + `
h3 { font-size:15px; line-height:1.3; letter-spacing:-.025em; font-weight:400; margin-bottom:17px; }
.foot-faq { min-width:0; }
.foot-faq details { display:flow-root; }
.foot-faq summary { display:flex; align-items:center; gap:5px; padding:5px 0; cursor:pointer; list-style:none; color:#535860; font-size:14px; line-height:20px; }
.foot-faq summary::-webkit-details-marker { display:none; }
.foot-faq summary::before { content:""; flex:none; width:5px; height:5px; border:solid currentColor; border-width:1.3px 1.3px 0 0; transform:rotate(45deg); margin:0 5px 0 1px; transition:transform .2s; }
.foot-faq details[open] summary::before { transform:rotate(135deg) translate(-1px,1px); }
.foot-faq summary:is(:hover,:focus-visible), .foot-faq details[open] summary { color:var(--blue); }
.foot-faq p { color:#656b70; font:400 13px/1.7 "PingFang SC",sans-serif; padding:5px 0 9px 16px; max-width:26em; overflow-wrap:anywhere; }
`;
    if (!standalone) sample.css += `
footer { padding:64px 80px 22px; background:#fff; }
.footgrid { display:grid; grid-template-columns:1.6fr .85fr 1.15fr .9fr minmax(184px,1fr); gap:32px; }
.footgrid a:not(.brand) { display:flex; gap:5px; color:#535860; margin:10px 0; width:fit-content; }
.footgrid a:not(.brand):is(:hover,:focus-visible) { color:var(--blue); }
.footbrand p,.legal { font-size:13px; color:#656b70; }
.footbrand p { margin-top:16px; }
.legal { padding-top:20px; margin-top:50px; border-top:1px solid #dcdfe2; }
@media (max-width:1055px) { footer { padding:36px 16px 22px; } .footgrid { gap:24px 16px; grid-template-columns:repeat(4,1fr); } .footbrand { grid-column:1/-1; } }
@media (max-width:760px) { .footgrid { grid-template-columns:1fr minmax(158px,1.3fr); } .foot-faq { grid-column:1/-1; } }
`;
    return sample;
  }
  sample.css = core;
  if (id === 'nav-logo') return sample;
  if (id === 'nav-site') sample.width = 200;
  if (id === 'nav-tools') sample.width = 318;
  sample.css += `
.nav { background:white; border-bottom:1px solid #15181d12; }
.navin, nav, .userlinks { display:flex; align-items:center; white-space:nowrap; }
.navin { height:64px; gap:52px; margin:0 80px; }
nav { gap:31px; }
.userlinks { margin-left:auto; gap:23px; }
.account { border:1px solid #d8dade; border-radius:50px; padding:9px 17px; }
.account:is(:hover,:focus-visible,[aria-expanded=true]) { color:var(--blue); border-color:#98b6ff; background:#f7faff; }
#pw-copilot-toggle { color:var(--blue); height:36px; display:inline-flex; align-items:center; gap:7px; padding:0 13px 0 7px; font-weight:500; border-radius:99px; border:1px solid #cfdeff; background:linear-gradient(105deg,#eefaff,#edf1ff 64%,#f2efff); }
#pw-copilot-toggle:is(:hover,:focus-visible,[aria-expanded=true]) { box-shadow:0 3px 14px #4f74fc27; border-color:#97b5ff; }
.pw-north { display:grid; place-items:center; height:25px; width:25px; border-radius:50%; background:radial-gradient(ellipse at 73% 30%,#ffabcf,transparent 50%),radial-gradient(ellipse at 25% 72%,#46e4ff,transparent 55%),linear-gradient(135deg,#32bdff,#3654fb,#8b47ff); }
.pw-north svg { width:78%; height:78%; transition:transform .4s; }
#pw-copilot-toggle:hover svg { transform:rotate(90deg); }
`;
  if(small||id==='nav-header'||search)sample.css+=`
@media (max-width:1055px) { .navin { margin:0 16px; gap:30px; } .userlinks { gap:14px; } }
@media (max-width:680px) {
 .navin { height:auto; flex-wrap:wrap; gap:10px 8px; padding:14px 0 9px; }
 .navin nav { order:3; width:100%; justify-content:space-between; gap:8px; padding:7px 0 1px; font-size:12px; }
 .brand img { width:95px; }
 .userlinks { gap:8px; font-size:12px; }
 #pw-copilot-toggle { height:32px; padding:0 7px 0 4px; gap:4px; }
 .pw-north { width:22px; height:22px; }
 .account { padding:6px 10px; }
}
@media (max-width:380px) { .pw-ai-label { display:none; } }
`;
  if (search) {
    sample.css += `
.search { position:relative; display:flex; align-items:center; gap:9px; width:302px; height:38px; padding:0 14px; border:1px solid transparent; border-radius:30px; background:#f4f6fa; color:#6c7688; }
.search:focus-within { background:white; border-color:var(--blue); }
.search input { flex:1; min-width:0; outline:none; color:#191c22; }
.qs-submit { display:grid; place-items:center; }
#pw-suggestions { position:absolute; top:calc(100% + 12px); left:0; width:100%; padding:10px; border:1px solid #e7ecf5; border-radius:16px; background:white; box-shadow:0 6px 20px #243b6820; }
#pw-suggestions button { display:block; width:100%; padding:9px 12px; text-align:left; color:#222e46; border-radius:8px; }
#pw-suggestions button:is(:hover,[aria-selected=true]) { background:#eef3ff; color:var(--blue); }
#pw-suggestions p { padding:6px 12px; color:#657187; font-size:13px; }
@media (max-width:1210px) { .search { width:180px; } .navin { gap:24px; } }
@media (max-width:860px) { .search { width:150px; } .navin { gap:12px; } nav { gap:9px; } }
@media (min-width:681px) and (max-width:760px) { .navin { height:auto; flex-wrap:wrap; padding-block:12px; } .userlinks { width:100%; } .search { flex:1; } }
@media (max-width:680px) { .userlinks { flex-wrap:wrap; width:100%; } .search { flex:1 0 100%; z-index:1; } }
`;
  }
  if(tools) sample.css+=`
.nav-panel { position:relative; width:min(390px,100%); margin:12px 0 0 auto; padding:22px; border:1px solid #e1e7f5; border-radius:16px; background:linear-gradient(125deg,#fff,#f1f6ff); box-shadow:0 5px 14px #102e6312; white-space:normal; }
.nav-panel h3 { margin:0 30px 10px 0; font-size:17px; }
.nav-panel p { color:#51617a; line-height:1.65; }
.nav-panel .dismiss { position:absolute; right:13px; top:12px; width:30px; height:30px; font-size:22px; }
.nav-panel [data-prompt] { display:block; border:1px solid #d7e2ff; border-radius:10px; text-align:left; padding:10px 12px; width:100%; background:white; margin:10px 0; }
.nav-panel button:hover { color:var(--blue); }
.nav-panel .join { margin:16px 0 0; border-radius:24px; padding:9px 15px; color:white; background:var(--blue); }
.nav-panel .join:hover { color:white; background:#163cce; }
`;
  function switchSection(){
    const stage=document.querySelector('.stage');
    stage.addEventListener('click',e=>{
      const link=e.target.closest('a[href^="#"]');
      if(!link)return;
      e.preventDefault();
      const href=link.getAttribute('href');
      stage.querySelectorAll('a[aria-current]').forEach(a=>a.removeAttribute('aria-current'));
      stage.querySelector('a:not(.brand)[href="'+href+'"]')?.setAttribute('aria-current','page');
    });
  }
  function toolsPreview(){
    const stage=document.querySelector('.stage');
    const ai=stage.querySelector('#pw-copilot-toggle'),login=stage.querySelector('.account');
    const panel=document.createElement('section');
    panel.className='nav-panel';panel.hidden=true;panel.id='pw-copilot';
    stage.append(panel);
    const answers=[
      ['帮我比较 CallWan 和 MaaSWan','CallWan 用于制作营销内容与拓展客户，MaaSWan 面向开发者，提供多种模型的统一调用入口。'],
      ['企业认证在哪里办理？','打开个人设置，进入身份认证，选择企业认证。'],
      ['如何发布需求？','进入社区的需求广场，点击「发布需求」，填写需求后提交审核。']
    ];
    let active;
    function close(focus){
      panel.hidden=true;active?.setAttribute('aria-expanded','false');
      if(focus)active?.focus({preventScroll:true});
      active=null;
    }
    function open(btn){
      if(active===btn)return close(false);
      close(false);active=btn;
      btn.setAttribute('aria-expanded','true');
      panel.innerHTML='<button class="dismiss" aria-label="关闭">×</button><h3>'+(btn===ai?'今天想了解什么？':'登录 PolaWan')+'</h3>';
      if(btn===ai){
        answers.forEach(([label,reply])=>{
          const button=document.createElement('button');
          button.dataset.prompt='';button.textContent=label;
          button.onclick=()=>panel.querySelector('p').textContent=reply;
          panel.append(button);
        });
        panel.insertAdjacentHTML('beforeend','<p role="status"></p>');
      }else{
        panel.insertAdjacentHTML('beforeend','<p>极光 · 万大圣账号</p><button class="join">使用此账号登录</button>');
        panel.querySelector('.join').onclick=()=>{login.textContent='极光';login.disabled=true;close(false)};
      }
      panel.hidden=false;
      panel.querySelector('.dismiss').onclick=()=>close(true);
    }
    ai.onclick=()=>open(ai);login.onclick=()=>open(login);
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close(true)});
    document.addEventListener('click',e=>{if(!panel.contains(e.target)&&!e.target.closest('#pw-copilot-toggle,.account'))close(false)});
  }
  function siteSearch(){
    const field=document.querySelector('#query'), scope=field.closest('.search');
    const list=document.createElement('div');
    list.id='pw-suggestions';list.setAttribute('role','listbox');list.hidden=true;
    scope.append(list);
    const terms=['CallWan 海报制作','MaaSWan 模型接入','AI 营销工具','开发者认证','产品口碑排行'];
    let cursor=-1;
    function clear(){
      list.hidden=true;field.setAttribute('aria-expanded','false');field.removeAttribute('aria-activedescendant');
      document.querySelector('.stage').style.paddingBottom='';
    }
    function results(done=false){
      const text=field.value.trim().toLowerCase();
      const matches=terms.filter(t=>t.toLowerCase().includes(text));
      list.replaceChildren();cursor=-1;
      const title=document.createElement('p');
      title.textContent=done?'搜索结果 · '+matches.length+' 条':text?(matches.length?'搜索建议':'暂无匹配内容'):'热门搜索';
      list.append(title);
      matches.forEach((word,i)=>{
        const option=document.createElement('button');
        option.id='suggestion-'+i;option.type='button';option.textContent=word;
        option.setAttribute('role','option');
        option.onclick=()=>{field.value=word;clear()};
        list.append(option);
      });
      list.hidden=false;field.setAttribute('aria-expanded','true');
      document.querySelector('.stage').style.paddingBottom=list.offsetHeight+16+'px';
    }
    field.oninput=field.onfocus=()=>results();
    field.onkeydown=e=>{
      const rows=[...list.querySelectorAll('button')];
      if(e.key==='Escape')return clear();
      if(e.key==='Enter'){
        e.preventDefault();
        if(rows[cursor])rows[cursor].click();else results(true);
      }
      if(!rows.length||!['ArrowDown','ArrowUp'].includes(e.key))return;
      e.preventDefault();
      cursor=(cursor+(e.key==='ArrowDown'?1:rows.length-1))%rows.length;
      rows.forEach((r,i)=>r.setAttribute('aria-selected',String(cursor===i)));
      field.setAttribute('aria-activedescendant',rows[cursor].id);
    };
    scope.querySelector('.qs-submit').onclick=()=>results(true);
    document.addEventListener('click',e=>{if(!scope.contains(e.target))clear()});
    scope.addEventListener('focusout',e=>{if(!scope.contains(e.relatedTarget))clear()});
  }
  const init=[switchSection];
  if(tools)init.push(toolsPreview);
  if(search)init.push(siteSearch);
  sample.js=init.map(fn=>'('+fn.toString()+')();').join('\n');
  return sample;
};
