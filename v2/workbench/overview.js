/* The home router is the sole owner of navigation and browser history. */
(() => {
'use strict';
const host=document.getElementById('pw-board');
const picks=document.querySelectorAll('#work-styles [data-theme-pick]');
picks.forEach(b=>b.addEventListener('click',()=>{
 const v=b.dataset.themePick;
 const target='#workbench'+(v==='base'?'':'-'+v);
 if(location.hash!==target){
   history.pushState(null,'',target);
   window.dispatchEvent(new Event('pw-stylechange'));
 }
}));
let active=false, setView;
function mount(){
const tree=host.attachShadow({mode:'open'});
host.style.visibility='hidden';
const ready=()=>host.style.removeProperty('visibility');
tree.addEventListener('load', e=>{if(e.target.localName==='link')ready()},true);
tree.addEventListener('error', e=>{if(e.target.localName==='link')ready()},true);
tree.innerHTML=`<link rel="stylesheet" href="./workbench/overview.css?v=wb1718">
<div class="canvas"><div class="backdrop" aria-hidden="true"></div>
<aside><h2>开发者工作台</h2><nav id="side" aria-label="工作台栏目"></nav><div class="level"><b>认证开发者 <span id="cert"></span></b><p>收益分成 80%</p></div></aside>
<main id="overview">
<section class="hero"><div class="scenery" aria-hidden="true"><div class="orbit"></div><div class="sky"></div></div><div class="top"><h1>工作概览</h1><button class="primary" data-act="new">提交能力包</button></div>
<div class="kpis" id="kpis"></div></section>
<div class="columns">
<div class="left"><section class="card tasks"><div class="heading"><h2>需要你处理 <em>4</em></h2><p>3 个能力包待修改　·　1 份账单待确认</p></div><div id="issues"></div></section>
<section class="card live"><div class="heading"><h2>在架能力包</h2><p>近 30 天 · 按能力包汇总</p></div><div id="online"></div></section></div>
<section class="card analytics"><div class="heading"><h2>调用来源</h2><div class="switch" aria-label="选择调用来源统计周期"><button data-days="7" aria-pressed="false">近 7 天</button><button data-days="30" aria-pressed="true">近 30 天</button></div></div>
<div class="dial"><svg id="arcs" viewBox="0 0 240 240" role="img" aria-label="各来源成功调用占比"></svg><div aria-live="polite" class="total"><strong id="sum"></strong><p id="metricName">成功调用（次）</p></div></div>
<div class="source-head"><span>调用来源</span><span>成功调用</span><span>占比</span></div><div id="dist"></div></section>
</div></main>
<dialog id="drawer" aria-labelledby="drawerTitle"></dialog>
</div>`;
"use strict";
const todos=[{"key":"resume","name":"简历匹配","ver":"v0.9","state":"拆包失败","why":"未找到 manifest.yaml，入口函数 handler.run 不存在","icon":"user","color":"#396BF4","bg":"#EDF3FF","fix":"补齐 manifest.yaml，核对入口路径与函数名，确认 handler.run 可以调用后重新打包。","logs":["12-07 11:26"],"next":"v0.9.1"},{"key":"invoice","name":"发票识别 · 报销","ver":"v1.2","state":"审核未通过","why":"二维码识别 2 组失败、1 组超时，未达 95% 通过门槛","icon":"invoice","color":"#7955EB","bg":"#F3EFFF","fix":"修复二维码识别与超时问题，重跑 20 组样例，确认通过率达到 95% 后再提交。","logs":["12-06 09:30","12-07 08:10"],"next":"v1.2.1"},{"key":"contract","name":"合同风险审查","ver":"v1.4","state":"组装失败","why":"园区企业服务台联调超时，risks[].level 缺少枚举值「中」","icon":"contract","color":"#098E92","bg":"#E6F8F6","fix":"在输出 Schema 和实际返回值中补齐风险等级「中」，复测联调超时的请求后再提交。","logs":["12-03 10:02","12-04 09:40","12-05 15:18"],"next":"v1.4.1"},{"key":"bill","name":"11 月收益账单","ver":"","state":"待确认","why":"本期实得 ¥15,760，请核对调用流水和分成明细","icon":"wallet","color":"#C47A16","bg":"#FFF4E2"}];
const paths={
 overview:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 abilities:'m3 7 9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
 analytics:'M3 3v18h18M7 16v-4m5 4V6m5 10V9',
 billing:'M3 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2l12-2v4 M21 11h-5a2 2 0 0 0 0 4h5',
 resume:'M14 2H5v20h14V7z M14 2v5h5 M9 17q3-4 6 0M14 11a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 invoice:'M5 2h14v20l-3.5-2-3.5 2-3.5-2L5 22z M9 6l3 4 3-4m-6 5h6m-6 3h6m-3-4v7',
 contract:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6z M8 12l3 3 5-6',
 cs:'M4 15v-4a8 8 0 1 1 16 0v5q0 5-7 5M7 11H3v6h4zM17 11h4v6h-4z',
 bill:'M4 3h16v18H4z M8 8h8 M8 12h8 M8 16h4',
 plus:'M12 5v14M5 12h14',down:'m6 9 6 6 6-6',up:'m6 15 6-6 6 6',right:'M4 12h16m-6-6 6 6-6 6',check:'m5 12 4 4 10-10',cross:'m6 6 12 12M6 18 18 6',dash:'M6 12h12',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2'
};
function svg(id,w=18){return `<svg width="${w}" height="${w}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w<15?2.4:1.75}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]||paths.abilities}"/></svg>`}

const $=s=>tree.querySelector(s);
Object.assign(paths,{grid:paths.overview,pack:paths.abilities,wallet:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM2 10h20',activity:'M2 12h5l3-9 4 18 3-9h5',user:'M4 21v-2q0-5 8-5t8 5v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',upload:'M7 17a6 6 0 1 1 9-9 5 5 0 0 1 2 9M12 22V11m-4 4 4-4 4 4',cert:'M20 10a9 9 0 1 1-6-7M8 11l4 4 9-11',upRight:'M5 19 19 5M6 5h13v13',next:'m9 6 6 6-6 6',contract:'M12 2 4 6v6q0 6 8 10 8-4 8-10V6Z',invoice:'M14 2H5v20h14V7z M14 2v5h5 M8 12h8M8 16h6M8 8h2'});
const ico=svg;
const side=['工作概览','我的能力包','调用分析','收益结算'];
$('#side').innerHTML=side.map((n,i)=>`<button class="${i?'':'on'}" data-act="side${i}">${ico(['grid','pack','activity','wallet'][i],20)}${n}</button>`).join('');
$('#cert').innerHTML=ico('cert',16);
$('.top button').insertAdjacentHTML('afterbegin',ico('plus',18));
$('#kpis').innerHTML=[['在架能力包','2','按能力包去重统计','pack'],['近 30 天成功调用','33,480',`<span class="gain">${ico('upRight',14)} 3.8%</span>较前 30 天`,'activity'],['近 30 天预估收益','¥19,176','调用流水 ¥23,970 × 分成 80%','wallet']].map(([a,b,c,k],i)=>`<div class="kpi"><div class="cap">${ico(k)}${a}</div><div class="amount"><b>${b}</b>${i?'':'<span>个</span>'}</div><p>${c}</p></div>`).join('');
const face=d=>`<span class="icon" style="--color:${d.color};--soft:${d.bg}">${ico(d.icon,22)}</span>`;
const title=d=>`<span class="title">${d.name}${d.ver?`<i>${d.ver}</i>`:''}${d.key==='contract'?'<span class="tag">v1.3 在架</span>':''}</span>`;
const badge=d=>`<span class="badge ${d.key==='bill'?'pending':''}">${d.state}</span>`;
$('#issues').innerHTML=todos.map((d,i)=>`<article class="issue"><button class="lead" data-act="detail${i}">${face(d)}<span class="name">${title(d)}<small>${d.why}</small></span></button>${badge(d)}<div class="ops">${i===3?`<button class="action" data-act="detail3">核对账单 ${ico("next",16)}</button>`:`<button class="info" data-act="detail${i}">处理详情</button><button class="action" data-act="upload${i}">重新上传 ${ico("upload",16)}</button>`}</div></article>`).join('');
$('#online').innerHTML=[['能力包名称','在架版本','成功调用','成功率','调用流水'],['AI 助手 · 智能客服','v2.3','12,060','99.7%','¥11,880'],['合同风险审查','v1.3','21,420','99.2%','¥12,090']].map((r,i)=>`<div class="lt ${i?'':'thead'}">${r.map((x,j)=>`<span class="${i&&!j?'liveName':''}">${x}</span>`).join('')}</div>`).join('');
const colors=['#345aff','#8162fa','#37b8eb','#26c6ad','#ffb461'],sources=['AI 漫剧工场','园区企业服务台','AI 接待 Agent','企业直连 API','AI 互动游戏工坊'];
const nf=n=>n.toLocaleString('en-US');
let counts,total;
function highlight(index=-1){
 $('#sum').textContent=nf(index===-1?total:counts[index]);$('#metricName').textContent=index===-1?'成功调用（次）':sources[index];
 tree.querySelectorAll('#arcs circle').forEach((c,i)=>{c.style.opacity=index===-1||i===index?1:.35;c.style.strokeWidth=i===index?31:26});
 tree.querySelectorAll('.source').forEach((c,i)=>c.classList.toggle('hot',i===index));
}
function changePeriod(days){
 counts=days===7?[3580,2070,1960,490,250]:[14320,8320,7860,1960,1020];total=counts.reduce((x,y)=>x+y,0);
 tree.querySelectorAll('[data-days]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.days===days)));
 const L=2*Math.PI*104;let offset=0;
 if(!$('#arcs').childElementCount)$('#arcs').innerHTML=colors.map((c,i)=>`<circle data-i="${i}" cx="120" cy="120" r="104" fill="none" stroke="${c}" stroke-width="26"/>`).join('');
 $('#arcs').setAttribute('aria-label',`近 ${days} 天成功调用 ${nf(total)} 次`);
 $('#dist').innerHTML=counts.map((n,i)=>{
  const len=L*n/total,c=$('#arcs').children[i];c.style.strokeDasharray=`${len-3} ${L-(len-3)}`;c.style.strokeDashoffset=String(-offset-1.5);offset+=len;
  return `<button class="source" data-i="${i}"><span><i style="background:${colors[i]}"></i>${sources[i]}</span><b>${nf(n)}</b><span>${(100*n/total).toFixed(1)}%</span></button>`
 }).join('');
 tree.querySelectorAll('[data-i]').forEach(node=>{for(const ev of ['pointerenter','focus','click'])node.addEventListener(ev,()=>highlight(+node.dataset.i));for(const ev of ['pointerleave','blur'])node.addEventListener(ev,()=>highlight())});highlight();
}
changePeriod(30);
const drawer=$('#drawer');
const btn=(t,act,cls='primary')=>`<button class="${cls}" data-act="${act}">${t}</button>`;
const note=(t,s)=>`<div class="note"><b>${t}</b><p>${s}</p></div>`;
const item=d=>`<div class="lead">${face(d)}<div class="name">${title(d)}<small>${badge(d)}</small></div></div>`;
function panel(name,body,act=''){
 drawer.innerHTML=`<div class="sheet"><div class="heading"><h2 id="drawerTitle">${name}</h2><button class="close" data-act="close" aria-label="关闭">×</button></div>${body}<div class="bottom">${btn('返回概览','close','outline')}${act}</div></div>`;
 if(!drawer.open)drawer.showModal();document.documentElement.classList.add('pw-modal');drawer.scrollTop=0;drawer.querySelector('.close').focus({preventScroll:true});
}
function details(i){
 const d=todos[i];if(i===3){panel('账单明细',item(d)+`<div class="note"><p>本期实得</p><div class="amount"><b>¥15,760</b></div><p>2026 年 11 月 1 日 — 11 月 30 日</p></div>`+`<div>${[['成功调用','29,450 次'],['调用流水','¥19,700'],['平台服务费（20%）','− ¥3,940'],['实得收益（80%）','¥15,760']].map(([k,v])=>`<div class="pair line"><p>${k}</p><b>${v}</b></div>`).join('')}</div><h3>按能力包查看</h3><div>${[['能力包','成功调用','流水','实得'],['智能客服','9,850','¥7,840','¥6,272'],['合同风险审查','19,600','¥11,860','¥9,488']].map((r,j)=>`<div class="lt ${j?'':'thead'}" style="grid-template-columns:30% 23% 23% 24%;padding:0 6px">${r.map(v=>`<span>${v}</span>`).join('')}</div>`).join('')}</div>`+note('核对账单','本账期按自然月统计，核对无误后在收益结算中确认账单，等待平台打款。')+'<small>此页仅展示示例账单，不会产生真实交易。</small>');return}
 const success=[[],['已解析 1 个能力块、1 个接口和 4 项依赖。'],['已解析 1 个能力块、1 个接口和 3 项依赖。','沙箱 200 次样例通过 198 次，人工复核通过。']];
 const path=['拆包','审核','组装'].map((step,j)=>`<div class="event ${j<i?'pass':j===i?'bad':''}"><span class="mark">${ico(j<i?'check':j===i?'cross':'dash',16)}</span><div><div class="pair"><b>${step} · ${j<i?j===1?'已通过':'成功':j===i?j===1?'未通过':'失败':'未进入'}</b><small>${d.logs[j]||''}</small></div>${j<=i?`<p>${i===j?d.why+'。':success[i][j]}</p>`:''}</div></div>`).join('');
 panel('处理详情',item(d)+`<h3>处理记录</h3><div>${path}</div>`+note('如何修改',d.fix)+(i===2?'<p class="ok">v1.3 仍在架，可继续被调用。此次失败只影响 v1.4。</p>':'')+'<small>原版本的记录会保留，新版本从拆包开始。</small>',btn(ico('upload',18)+' 修改后重新上传','upload'+i));
}
const field=(k,v)=>`<label class="field">${k}<input readonly value="${v}"></label>`;
function upload(i){
 const d=todos[i],re=!!d;
 const step=`<div><div class="pair"><h3>${re?'代码包':'基本信息'}</h3><span>0${re?2:1} / 05</span></div><br><div class="progress">${[0,1,2,3,4].map(j=>`<i class="${j===(re?1:0)?'active':''}"></i>`).join('')}</div></div>`;
 panel(re?'重新上传能力包':'提交能力包',step+(re?item(d)+note('本次修改',d.fix)+`<div class="fields">${field('新版本号',d.next)}${field('运行环境','Python 3.11')}</div>`+field('入口函数','handler.run')+`<h3>上传修改后的代码包</h3><div class="sample" style="display:flex;align-items:center">${ico('upload',28)}<b>代码包上传区</b><small>支持 .zip、.tar.gz，最大 500 MB</small></div>`:field('能力包名称','填写能力包名称')+field('一句话介绍','说明能力的输入、输出和使用场景')+`<div class="fields">${field('分类','选择能力分类')}${field('标签（选填）','用逗号分隔')}</div><label class="field">能力详情（选填）<textarea rows="4" readonly placeholder="描述适用场景、输入和输出示例、使用限制等"></textarea></label>`+note('提交前准备','准备代码包、接口定义和定价信息。完成安全与合规确认后，能力包将依次进入拆包、审核和组装。'))+`<small>这是工作概览的入口预览。表单为示例，不采集数据，也不会上传文件。</small>`,`<button class="primary" disabled>下一步 · ${re?'接口定义':'代码包'}</button>`);
}
drawer.addEventListener('click',e=>{if(e.target===drawer)drawer.close()});
tree.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.days){changePeriod(Number(b.dataset.days));return}
 const a=b.dataset.act;if(!a)return;
 if(a==='close')return drawer.close();
 if(a==='new'){location.hash='workbench/upload';return}
 if(a.startsWith('detail'))return details(+a.slice(-1));
 if(a.startsWith('upload'))return upload(+a.slice(-1));
 if(a==='side3')return details(3);
 if(a.startsWith('side')){
 if(a==='side0'){window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'});return}
 const target=$(['.hero','.live','.analytics'][+a.slice(-1)]);
 target.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)target.animate([{boxShadow:'0 0 0 3px #496bff66'},{boxShadow:'0 0 0 3px #496bff00'}],{duration:1000});
 }
});


"use strict";
const root=$(".canvas");
const themes={base:"原版",a:"琉璃光环",b:"雾面矩阵",c:"极光雪境"};
const hero=$(".hero");

$("#kpis").insertAdjacentHTML("beforeend",'<div class="kpi"><div class="cap">'+ico("grid")+'待处理事项</div><div class="amount"><b>4</b><span>项</span></div><p>3 个能力包 · 1 份账单</p></div>');
tree.querySelectorAll('.kpi').forEach((tile,i)=>{
 const m=tile.querySelector('.cap svg').cloneNode(true);
 m.setAttribute('width','34');m.setAttribute('height','34');
 tile.insertAdjacentHTML('beforeend','<div aria-hidden="true" class="prism"><i></i><span>'+m.outerHTML+'</span></div>');
 if(i===0)return;
 const pct=[0,12060/33480,11880/23970,3/4][i];
 tile.insertAdjacentHTML('beforeend','<div class="mini-ratio" aria-hidden="true" style="--percent:'+pct*100+'%"></div>');
});
const periods=()=>tree.querySelector('[data-days][aria-pressed="true"]').dataset.days;
const themeNames=picks;
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
const sync=(v,animate=false)=>{
  if(!themes[v])return;
  if(drawer.open)drawer.close();
  root.dataset.theme=v;
  const scenery=$('.scenery');
  (v==='c'?root:hero).prepend(scenery);
  document.title=themes[v]+" · 工作概览 · PolaWan";
  themeNames.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.themePick===v)));
  if(animate){window.scrollTo(0,0);if(!reduceMotion.matches){
   tree.querySelectorAll(".hero, .tasks, .live, .analytics").forEach((el,i)=>el.animate([{opacity:.3,transform:"translateY(9px)"},{opacity:1,transform:"none"}],{duration:320,delay:i*35,easing:"cubic-bezier(.2,.8,.25,1)",fill:"backwards"}));
  }}
};
const floating=$('.orbit');
hero.addEventListener("pointermove",e=>{
 if(reduceMotion.matches||root.dataset.theme!=="a"||e.pointerType!=="mouse")return;
 const r=hero.getBoundingClientRect();
 floating.style.transform="translate3d("+((e.clientX-r.x)/r.width-.5)*22+"px,"+((e.clientY-r.y)/r.height-.5)*12+"px,0)";
});
hero.addEventListener("pointerleave",()=>{floating.style.transform=""});
function updateBars(){
 tree.querySelectorAll('#dist .source').forEach((row,i)=>{row.style.setProperty('--width',counts[i]/total*100+'%');row.style.setProperty('--tone',colors[i]);});
}
updateBars();
new MutationObserver(updateBars).observe($('#dist'),{childList:true});
tree.querySelectorAll('#issues .issue').forEach(el=>el.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-act]');if(!trigger)return;
 tree.querySelectorAll('#issues .selected').forEach(x=>x.classList.remove('selected'));
 el.classList.add('selected')
}));
drawer.addEventListener('close',()=>tree.querySelectorAll('#issues .selected').forEach(x=>x.classList.remove('selected')));
tree.querySelectorAll('.kpi').forEach((tile,i)=>{
 tile.setAttribute("role","button");tile.tabIndex=0;
 const go=()=>{
 if(i===2) {
 const revenue=[['能力包','调用流水','分成','预估收益'],['智能客服','¥11,880','80%','¥9,504'],['合同风险审查','¥12,090','80%','¥9,672']];
 const table=revenue.map((r,j)=>'<div class="lt '+(j?'':'thead')+'">'+r.map(t=>'<span>'+t+'</span>').join('')+'</div>').join('');
 panel('近 30 天预估收益','<div class="note"><p>预估收益</p><div class="amount"><b>¥19,176</b></div><p>调用流水 ¥23,970 × 收益分成 80%</p></div><div class="estimate">'+table+'</div>'+note('结算口径','此处按最近 30 天预估。收益账单按自然月结算，实际金额以对应月份的账单为准。')+'<small>演示数据，不产生真实交易。</small>');
 return
 }
 const target=$(['.live','.analytics','.live','.tasks'][i]);
 if(i===1&&periods()!=='30')changePeriod(30);
 target.scrollIntoView({block:"center",behavior:reduceMotion.matches?'instant':'smooth'});
 if(!reduceMotion.matches)target.animate([{outlineColor:"#4567ff"},{outlineColor:"#4567ff00"}],{duration:1250});
 };
 tile.addEventListener("click",go);tile.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
});

if(tree.querySelector("link").sheet)ready();
drawer.addEventListener("close",()=>{if(!drawer.open)document.documentElement.classList.remove('pw-modal')});
return (v)=>{
  if(!v){
    if(drawer.open)drawer.close();
    document.documentElement.classList.remove('pw-modal');
    return;
  }
  sync(v,active);
};
}
window.pwOverview={route(theme){
  if(theme&&!setView)setView=mount();
  if(setView)setView(theme);
  active=!!theme;
}};
})();
