"use strict";
const root=document.documentElement;
const themes={a:"琉璃光环",b:"雾面矩阵",c:"极光雪境"};
const hero=$(".hero");

$("#kpis").insertAdjacentHTML("beforeend",'<div class="kpi"><div class="cap">'+ico("grid")+'待处理事项</div><div class="amount"><b>4</b><span>项</span></div><p>3 个能力包 · 1 份账单</p></div>');
document.querySelectorAll('.kpi').forEach((tile,i)=>{
 const m=tile.querySelector('.cap svg').cloneNode(true);
 m.setAttribute('width','34');m.setAttribute('height','34');
 tile.insertAdjacentHTML('beforeend','<div aria-hidden="true" class="prism"><i></i><span>'+m.outerHTML+'</span></div>');
 if(i===0)return;
 const pct=[0,12060/33480,11880/23970,3/4][i];
 tile.insertAdjacentHTML('beforeend','<div class="mini-ratio" aria-hidden="true" style="--percent:'+pct*100+'%"></div>');
});
const periods=()=>document.querySelector('[data-days][aria-pressed="true"]').dataset.days;
const themeNames=document.querySelectorAll("[data-theme-pick]");
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
const sync=(v,animate=false)=>{
  if(!themes[v])return;
  if(drawer.open)drawer.close();
  root.dataset.theme=v;
  document.title=themes[v]+" · 工作概览 · PolaWan";
  themeNames.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.themePick===v)));
  if(animate){window.scrollTo(0,0);if(!reduceMotion.matches){
   document.querySelectorAll(".hero, .tasks, .live, .analytics").forEach((el,i)=>el.animate([{opacity:.3,transform:"translateY(9px)"},{opacity:1,transform:"none"}],{duration:320,delay:i*35,easing:"cubic-bezier(.2,.8,.25,1)",fill:"backwards"}));
  }}
};
themeNames.forEach(b=>b.addEventListener("click",()=>{const v=b.dataset.themePick;if(v!==root.dataset.theme){history.pushState(null,"","#"+v);sync(v,true)}}));
window.addEventListener("hashchange",()=>sync(location.hash.slice(1)||"a",true));
document.querySelectorAll('[href="#overview"]').forEach(a=>a.addEventListener("click",e=>{e.preventDefault();window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'})}));
sync(root.dataset.theme);
const floating=$('.orbit');
hero.addEventListener("pointermove",e=>{
 if(reduceMotion.matches||root.dataset.theme!=="a"||e.pointerType!=="mouse")return;
 const r=hero.getBoundingClientRect();
 floating.style.transform="translate3d("+((e.clientX-r.x)/r.width-.5)*22+"px,"+((e.clientY-r.y)/r.height-.5)*12+"px,0)";
});
hero.addEventListener("pointerleave",()=>{floating.style.transform=""});
function updateBars(){
 document.querySelectorAll('#dist .source').forEach((row,i)=>{row.style.setProperty('--width',counts[i]/total*100+'%');row.style.setProperty('--tone',colors[i]);});
}
updateBars();
new MutationObserver(updateBars).observe($('#dist'),{childList:true});
document.querySelectorAll('#issues .issue').forEach(el=>el.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-act]');if(!trigger)return;
 document.querySelectorAll('#issues .selected').forEach(x=>x.classList.remove('selected'));
 el.classList.add('selected')
}));
drawer.addEventListener('close',()=>document.querySelectorAll('#issues .selected').forEach(x=>x.classList.remove('selected')));
document.querySelectorAll('.kpi').forEach((tile,i)=>{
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
