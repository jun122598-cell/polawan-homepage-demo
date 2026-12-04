import {initDeliveryFluid} from './a-delivery-fluid-v17.js?v=a17-polawan-blue-20261202';

const steps=['需求诊断','方案与里程碑','协同交付','阶段验收','结算归档'];
const result=(label,value)=>`<div class="journey-result"><span>${label}</span><strong>${value}</strong></div>`;
const row=(a,b,c='')=>`<div class="journey-data-row"><span>${a}</span><strong>${b}</strong>${c?`<small>${c}</small>`:''}</div>`;
const head=(kicker,title,intro)=>`<p class="journey-card-kicker">${kicker}</p><h3>${title}</h3><p class="journey-card-intro">${intro}</p>`;

export function initDeliveryJourney({root,reduce,getPaused,onStart}){
 if(!root)return null;
 const tabs=[...root.querySelectorAll('[data-journey-step]')],content=root.querySelector('[data-journey-content]');
 const card=root.querySelector('#delivery-card'),next=root.querySelector('[data-journey-next]');
 const first=content.innerHTML;
 let index=0,paused=reduce.matches,effectsPaused=reduce.matches,visible=false,accepted=false,elapsed=0,last=0,frame=0,fluid,enterAnimation;
 const duration=7200;
 function render(i){
  if(i===0)return first;
  if(i===1)return head('交付方案','先定分工，再排里程碑。','需求发布后，PolaWan 按已确认的需求拆解任务，为企业推荐交付团队、工具和数字员工。')+
   '<div class="journey-data-list">'+row('任务清单','做什么、谁负责')+row('资源推荐','可对接的团队与工具')+row('里程碑计划','交付时间与验收标准')+'</div>'+
   result('双方确认','交付方案与里程碑计划');
  if(i===2)return head('协作工作台','按里程碑提交成果。','交付团队按计划推进任务，企业和团队在工作台留下可追溯的记录。')+
   '<div class="journey-data-list">'+row('任务进展','负责人、状态与更新时间')+row('协作记录','反馈、变更与双方确认')+row('交付记录','成果文件、版本与提交说明')+'</div>'+
   result('提交验收','本节点成果及协作记录');
  if(i===3)return head('节点验收',accepted?'企业已确认本节点成果。':'按约定的标准逐项验收。','企业对照里程碑计划核验成果；有待补充的内容，交回团队修订后再确认。')+
   '<div class="journey-review"><div><span>✓</span><strong>交付内容与约定范围一致</strong><small>已核对</small></div><div><span>✓</span><strong>成果逐项符合验收标准</strong><small>已核对</small></div><div><span>'+(accepted?'✓':'○')+'</span><strong>企业确认本节点成果</strong><small>'+(accepted?'已确认':'待确认')+'</small></div></div>'+
   '<details class="journey-evidence"><summary>查看本阶段交付清单</summary><p>阶段成果、验收标准、逐项核验记录及双方确认的变更说明。</p></details>'+
   '<button class="journey-approve" type="button" data-journey-approve>'+(accepted?'查看节点结算':'确认本节点验收')+' <span aria-hidden="true">✓</span></button>';
  return head('节点结算',accepted?'本节点可按约定结算。':'验收通过后，按节点结算。','结算对应已验收的里程碑。双方可从结算记录回查交付物与验收意见。')+
   '<div class="journey-data-list">'+row('本节点成果','交付文件与版本')+row('验收记录',accepted?'企业已确认':'待企业确认')+row('结算状态',accepted?'待按约定结算':'等待节点验收')+'</div>'+
   '<div class="journey-files"><span>归档内容</span><strong>交付成果 · 验收记录 · 节点结算记录</strong></div>'+
   '<div class="journey-final-actions"><button type="button" data-journey-start>梳理我的项目</button>'+(!accepted?'<button type="button" data-journey-review>返回验收</button>':'')+'</div>';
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
  if(manual){root.querySelector('.journey-announcement').textContent=`${steps[i]}：${content.querySelector('h3').textContent}`;if(wasFocused){card.tabIndex=-1;card.focus({preventScroll:true})}}
  // Only the new layer enters; there is never an outgoing text clone.
  if(animate&&!reduce.matches&&!getPaused())enterAnimation=content.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
  sync();
 }
 function canRun(){return visible&&!document.hidden&&!getPaused()&&!paused&&!reduce.matches}
 function tick(now){
  frame=0;const dt=last?Math.min(now-last,64):0;last=now;
  if(canRun()){
   if(!root.contains(document.activeElement)&&!content.querySelector('details[open]')){elapsed+=dt;if(elapsed>=duration)show(index+1)}
   tabs[index].style.setProperty('--journey-progress',String(elapsed/duration));
   if(!frame)frame=requestAnimationFrame(tick);
  }
 }
 function sync(){
  root.dataset.journeyPaused=String(effectsPaused||getPaused()||reduce.matches||!visible||document.hidden);
  fluid?.sync();
  if(canRun()){if(!frame){last=0;frame=requestAnimationFrame(tick)}}else{cancelAnimationFrame(frame);frame=0;last=0}
  if(getPaused()||reduce.matches)enterAnimation?.finish();
 }
 tabs.forEach((b,n)=>{
  b.addEventListener('click',()=>show(n,{manual:true}));
  b.addEventListener('keydown',e=>{let v;if(['ArrowDown','ArrowRight'].includes(e.key))v=n+1;if(['ArrowUp','ArrowLeft'].includes(e.key))v=n-1;if(e.key==='Home')v=0;if(e.key==='End')v=4;if(v!==undefined){e.preventDefault();v=(v+5)%5;show(v,{manual:true});tabs[v].focus()}});
 });
 next.addEventListener('click',()=>show(index+1,{manual:true}));

 content.addEventListener('click',e=>{
  if(e.target.closest('[data-journey-approve]')){if(accepted)show(4,{manual:true});else{accepted=true;show(3,{manual:true})}}
  if(e.target.closest('[data-journey-review]'))show(3,{manual:true});
  if(e.target.closest('[data-journey-start]'))onStart();
 });

 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.12});observer.observe(root);
 document.addEventListener('visibilitychange',sync);
 reduce.addEventListener('change',()=>{paused=reduce.matches;effectsPaused=reduce.matches;sync()});
 // Local pause holds both the sequence and the fluid, but individual steps stay selectable.
 fluid=initDeliveryFluid({canvas:root.querySelector('canvas'),root:root.querySelector('.journey-stage'),reduce,getPaused:()=>effectsPaused||getPaused(),getStage:()=>index});
 show(0,{animate:false});
 return{sync,select:i=>show(i,{manual:true})};
}
