import {initDeliveryFluid} from './a-delivery-fluid-v17.js?v=a17-polawan-blue-20261202';

const steps=['需求诊断','方案与里程碑','协同交付','阶段验收','结算归档'];
const result=(label,value)=>`<div class="journey-result"><span>${label}</span><strong>${value}</strong></div>`;
const row=(a,b,c='')=>`<div class="journey-data-row"><span>${a}</span><strong>${b}</strong>${c?`<small>${c}</small>`:''}</div>`;
const head=(kicker,title,intro)=>`<p class="journey-card-kicker">${kicker}</p><h3>${title}</h3><p class="journey-card-intro">${intro}</p>`;

export function initDeliveryJourney({root,reduce,getPaused,onStart}){
 if(!root)return null;
 const tabs=[...root.querySelectorAll('[data-journey-step]')],content=root.querySelector('[data-journey-content]');
 const card=root.querySelector('#delivery-card'),play=root.querySelector('[data-journey-play]'),next=root.querySelector('[data-journey-next]');
 const first=content.innerHTML;
 let index=0,paused=reduce.matches,effectsPaused=reduce.matches,visible=false,accepted=false,elapsed=0,last=0,frame=0,fluid,enterAnimation;
 const duration=7200;
 function render(i){
  if(i===0)return first;
  if(i===1)return head('交付计划','把目标拆成可验收的成果。','每项工作都有交付物，付款安排与里程碑共同确认。')+
   '<div class="journey-data-list">'+row('01 · 诊断与数据基线','规则清单','¥20,000')+row('02 · 规则搭建与联调','可运行流程','¥30,000')+row('03 · 3 个月回放验证','测试与复核记录','¥30,000')+row('04 · 上线与维保','使用说明与交接','¥20,000')+'</div>'+
   result('本项目演示金额','¥100,000 · 按 4 个里程碑安排');
  if(i===2)return head('项目协作','每一项工作，都有负责人。','资料、任务与进展在同一工作台留痕。')+
   '<div class="journey-people">'+row('<b>OPC</b> 超级个体','业务与方案','需求、规则、验收标准')+row('<b>FDE</b> 现场交付工程师','实施与联调','数据接入、部署、测试')+row('<b>AI</b> 数字员工','辅助核对','差异识别、记录整理')+'</div>'+
   '<div class="journey-work"><span>当前里程碑</span><strong>规则搭建与联调</strong><div class="journey-work-meter"><i></i></div><small>数据接入已确认 · 对账规则待联调</small></div>';
  if(i===3)return head('验收工作台',accepted?'本阶段成果，已模拟确认。':'成果已就绪，等待你的确认。','对照约定标准核对成果，确认后再进入节点结算。')+
   '<div class="journey-review"><div><span>✓</span><strong>数据导入与规则确认</strong><small>已核对</small></div><div><span>✓</span><strong>异常识别与人工复核</strong><small>已核对</small></div><div><span>'+(accepted?'✓':'○')+'</span><strong>使用说明与完整交接</strong><small>'+(accepted?'已确认':'待你确认')+'</small></div></div>'+
   '<details class="journey-evidence"><summary>查看本阶段交付清单</summary><p>规则清单 · 测试记录 · 差异清单 · 复核记录 · 使用说明</p></details>'+
   '<button class="journey-approve" type="button" data-journey-approve>'+(accepted?'查看结算记录':'演示验收确认')+' <span aria-hidden="true">✓</span></button>';
  return head('结算与归档',accepted?'验收已确认，结算有记录。':'验收后结算，每一笔都有据。','资金状态与交付节点对应，成果与复核记录一同归档。')+
   '<div class="journey-balance"><span>托管余额</span><strong>'+(accepted?'¥80,000':'¥100,000')+'</strong><small>'+(accepted?'首期已模拟放款':'等待首期验收')+'</small></div>'+
   '<div class="journey-money"><span>企业付入<strong>¥100,000</strong></span><span>已放款给团队<strong>'+(accepted?'¥20,000':'¥0')+'</strong></span></div>'+
   '<div class="journey-data-list journey-settled">'+row('诊断与数据基线','¥20,000',accepted?'已模拟放款':'待验收')+row('剩余 3 个里程碑','¥80,000','按约定推进')+'</div>'+
   '<div class="journey-files"><span>项目归档</span><strong>交付物 · 验收记录 · 结算记录</strong></div>'+
   '<div class="journey-final-actions"><button type="button" data-journey-start>梳理我的项目</button>'+(!accepted?'<button type="button" data-journey-review>返回验收</button>':'')+'</div>';
 }
 function updateLabel(){
  const global=getPaused();
  play.innerHTML=global?'<span aria-hidden="true">Ⅱ</span> 全局动效已暂停':paused?'<span aria-hidden="true">▷</span> 继续演示':'<span aria-hidden="true">Ⅱ</span> 暂停演示';
  play.disabled=global;play.setAttribute('aria-pressed',String(paused||global));
 }
 function show(i,{manual=false,animate=true}={}){
  i=(i+steps.length)%steps.length;
  const wasFocused=card.contains(document.activeElement);
  index=i;elapsed=0;root.dataset.journeyStage=String(i);
  tabs.forEach((b,n)=>{b.setAttribute('aria-selected',String(n===i));b.tabIndex=n===i?0:-1;b.style.setProperty('--journey-progress','0')});
  card.setAttribute('aria-labelledby',tabs[i].id);
  enterAnimation?.cancel();content.innerHTML=render(i);
  root.querySelector('[data-journey-counter]').textContent=`0${i+1} / 05 · ${steps[i]}`;
  next.innerHTML=(i===4?'回到需求诊断':'查看下一步')+' <span aria-hidden="true">＋</span>';
  if(manual){paused=true;root.querySelector('.journey-announcement').textContent=`${steps[i]}：${content.querySelector('h3').textContent}`;if(wasFocused){card.tabIndex=-1;card.focus({preventScroll:true})}}
  // Only the new layer enters; there is never an outgoing text clone.
  if(animate&&!reduce.matches&&!getPaused())enterAnimation=content.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
  sync();
 }
 function canRun(){return visible&&!document.hidden&&!getPaused()&&!paused&&!reduce.matches}
 function tick(now){
  frame=0;const dt=last?Math.min(now-last,64):0;last=now;
  if(canRun()){
   if(!root.contains(document.activeElement)&&!card.matches(':hover')){elapsed+=dt;if(elapsed>=duration)show(index+1)}
   tabs[index].style.setProperty('--journey-progress',String(elapsed/duration));
   if(!frame)frame=requestAnimationFrame(tick);
  }
 }
 function sync(){
  updateLabel();root.dataset.journeyPaused=String(effectsPaused||getPaused()||reduce.matches||!visible||document.hidden);
  fluid?.sync();
  if(canRun()){if(!frame){last=0;frame=requestAnimationFrame(tick)}}else{cancelAnimationFrame(frame);frame=0;last=0}
  if(getPaused()||reduce.matches)enterAnimation?.finish();
 }
 tabs.forEach((b,n)=>{
  b.addEventListener('click',()=>show(n,{manual:true}));
  b.addEventListener('keydown',e=>{let v;if(['ArrowDown','ArrowRight'].includes(e.key))v=n+1;if(['ArrowUp','ArrowLeft'].includes(e.key))v=n-1;if(e.key==='Home')v=0;if(e.key==='End')v=4;if(v!==undefined){e.preventDefault();v=(v+5)%5;show(v,{manual:true});tabs[v].focus()}});
 });
 next.addEventListener('click',()=>show(index+1,{manual:true}));
 play.addEventListener('click',()=>{if(getPaused())return;paused=!paused;effectsPaused=paused;elapsed=0;sync()});
 content.addEventListener('click',e=>{
  if(e.target.closest('[data-journey-approve]')){if(accepted)show(4,{manual:true});else{accepted=true;show(3,{manual:true})}}
  if(e.target.closest('[data-journey-review]'))show(3,{manual:true});
  if(e.target.closest('[data-journey-start]'))onStart();
 });
 content.addEventListener('toggle',()=>{if(content.querySelector('details[open]')){paused=true;sync()}},true);
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.12});observer.observe(root);
 document.addEventListener('visibilitychange',sync);
 reduce.addEventListener('change',()=>{if(reduce.matches){paused=true;effectsPaused=true}sync()});
 // Local pause holds both the sequence and the fluid, but individual steps stay selectable.
 fluid=initDeliveryFluid({canvas:root.querySelector('canvas'),root:root.querySelector('.journey-stage'),reduce,getPaused:()=>effectsPaused||getPaused(),getStage:()=>index});
 show(0,{animate:false});
 return{sync,select:i=>show(i,{manual:true})};
}
