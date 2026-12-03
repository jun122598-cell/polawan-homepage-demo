import {initExperienceTitle} from './a-experience-title-v20.js?v=a20-flow-title-20261202';
import {initExperienceFlow} from './a-experience-flow-v20.js?v=a20-flow-title-20261202';
import {initDemandComposer} from './a-experience-v18.js?v=a20-flow-title-20261202';
import {initDeliveryJourney} from './a-delivery-v17.js?v=a20-flow-title-20261202';
import {initBusinessFilms} from './a-stories-v15.js?v=a20-flow-title-20261202';
import {initReconciliationFlow} from './a-reconciliation-v13.js?v=a20-flow-title-20261202';
import {initSceneCarousel} from './a-scenes-v23.js?v=a24-fan';
import {initButtonMaterial} from './a-buttons-v6.js?v=a20-flow-title-20261202';
import {initHomepageContent} from './a-content-v3.js?v=a20-flow-title-20261202';
import {initUniverse} from './a-universe.js?v=a20-flow-title-20261202';
const $=(s,r=document)=>r.querySelector(s); const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let motionPaused=reduce.matches,motionManuallyPaused=false;
let deliveryJourney=null,demandComposer=null,experienceFlow=null,experienceTitle=null;
const swap=el=>{if(reduce.matches)return;el.classList.remove('content-swap');void el.offsetWidth;el.classList.add('content-swap')};
$('.menu-toggle').addEventListener('click',e=>{const b=e.currentTarget;const expanded=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(expanded));b.setAttribute('aria-label',expanded?'关闭导航':'打开导航');$('#nav-links').classList.toggle('open',expanded)});
$$('#nav-links a').forEach(a=>a.addEventListener('click',()=>{$('#nav-links').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label','打开导航')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#nav-links').classList.remove('open');$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label','打开导航')}});
function keyboardTabs(elements,choose){elements.forEach((el,index)=>el.addEventListener('keydown',e=>{let n;if(['ArrowRight','ArrowDown'].includes(e.key))n=(index+1)%elements.length;if(['ArrowLeft','ArrowUp'].includes(e.key))n=(index+elements.length-1)%elements.length;if(e.key==='Home')n=0;if(e.key==='End')n=elements.length-1;if(n!==undefined){e.preventDefault();choose(n);elements[n].focus()}}))}
const scenes=[
{video:null,poster:'a-scenes-original/warehouse.jpg',tag:'数据对账 · 业务现场',description:'统一口径，核对差异。',deliver:'跨系统对账、差异追踪，把人留给异常复核。',prompt:'每月要核对采购单、入库单和供应商账单，希望自动找出差异并关联原单，交给财务复核。'},
{video:null,poster:'a-scenes-original/office.jpg',tag:'知识库客服 · 企业知识管理',description:'业务知识，有据可查。',deliver:'整理分散资料，建立权限、引用与转人工规则。',prompt:'公司的制度、产品文档分散在不同文件夹，希望员工提问时能找到带出处的准确答案。'},
{video:null,poster:'a-scenes-original/store.jpg',tag:'门店巡检 · 巡检与整改',description:'留存证据，跟踪整改。',deliver:'围绕陈列标准和现场记录，及时发现并复核问题。',prompt:'我们有多家门店，希望汇总现场巡检照片，按照标准识别问题并跟踪整改。'},
{video:null,poster:'a-scenes-original/desk.jpg',tag:'合同审查 · 风险与复核',description:'整理风险线索，人工复核。',deliver:'辅助定位重点条款，把最终判断交给专业人员。',prompt:'旺季合同积压，希望整理付款、责任等关键条款和风险线索，交由法务人工复核。'},
{video:null,poster:'a-scenes-original/factory.jpg',tag:'设备预警 · 业务现场',description:'提示异常，辅助排查。',deliver:'结合设备数据和业务规则，建立异常提醒与复核流程。',prompt:'希望对设备运行数据建立异常预警，及时提醒值班人员并保留人工排查记录。'},
{video:null,poster:'a-scenes-original/city.jpg',tag:'营销内容 · 内容与审核',description:'辅助生成，人工审核。',deliver:'围绕商品资料与品牌规范，辅助整理日常营销内容。',prompt:'希望根据商品资料和品牌规范辅助生成营销文案，再由运营人员审核发布。'}];
const orbVideo=$('#orb-video');
const orbStage=orbVideo.closest('.orb-stage');
function syncOrbitTrails() {
  orbStage.toggleAttribute('data-trails-idle', orbVideo.paused || document.hidden);
}
orbVideo.addEventListener('playing', syncOrbitTrails);
orbVideo.addEventListener('pause', syncOrbitTrails);
document.addEventListener('visibilitychange', syncOrbitTrails);
syncOrbitTrails();
function playSafe(v){if(!v.getAttribute('src'))return;v.play().catch(()=>{});}
const sceneCarousel=initSceneCarousel({root:$('#scenes'),scenes,reduce,getPaused:()=>motionPaused,onStart(scene){
 $('#demand-input').value=scene.prompt;resetForm();$('#experience').scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
 setTimeout(()=>$('#demand-input').focus({preventScroll:true}),350);
}});
function resetForm(){$('#diagnosis-form').hidden=false;$('#diagnosis-result').hidden=true;$('#input-error').textContent='';$('#demand-input').removeAttribute('aria-invalid');demandComposer?.sync()}
$$('[data-prompt]').forEach(b=>b.addEventListener('click',()=>{resetForm();$('#demand-input').value=b.dataset.prompt;$('#demand-input').focus({preventScroll:true})}));
$('#diagnosis-form').addEventListener('submit',e=>{e.preventDefault();const value=$('#demand-input').value.trim();if(value.length<8){$('#input-error').textContent='请描述至少 8 个字，说明现在的工作和想改善的问题。';$('#demand-input').setAttribute('aria-invalid','true');$('#demand-input').focus();return}$('#input-error').textContent='';$('#demand-input').removeAttribute('aria-invalid');const btn=$('.diagnose-submit');btn.disabled=true;btn.setAttribute('aria-busy','true');btn.firstChild.textContent='正在整理需求';const stage=$('input[name="stage"]:checked').value;demandComposer?.sync();
 setTimeout(()=>{const kind=/采购单|供应商账单/.test(value)?'采购对账':/库存|订单|对账/.test(value)?'库存与订单协同':/质检|缺陷|产线|检测/.test(value)?'视觉检测与质检':/文档|知识|答案|制度/.test(value)?'企业知识检索':'业务流程优化';const questions=kind==='采购对账'?'哪几类单据可以按单号关联？数量、金额有差异时由谁复核？':kind==='库存与订单协同'?'目前使用哪些系统？如何定义差异？哪些异常必须人工处理？':kind==='视觉检测与质检'?'有哪些缺陷类型？能否提供合格与不合格样本？检测环境如何？':kind==='企业知识检索'?'资料存在哪里？哪些内容有访问限制？回答需要怎样标明出处？':'谁会使用？目前怎样处理？用什么具体结果判断改善？';const output=$('#diagnosis-result');output.innerHTML='<span class="result-state">需求草案 · 尚未提交</span><h3 class="result-title"></h3><p class="result-brief"></p><ul class="result-list"><li><b>当前阶段</b><span class="result-stage"></span></li><li><b>接下来，一起问清楚</b><span class="result-questions"></span></li><li><b>第一份交付物</b>业务流程、数据清单与可验收目标。</li></ul><div class="result-actions"><a class="btn primary" href="https://dev.polawan.com/agent" target="_blank" rel="noopener">进入平台继续</a><button type="button" class="text-link" id="edit-demand">修改描述</button></div>';
 $('.result-title',output).textContent=kind;$('.result-brief',output).textContent=value;$('.result-stage',output).textContent=stage;$('.result-questions',output).textContent=questions;$('#diagnosis-form').hidden=true;output.hidden=false;swap(output);$('.result-title',output).tabIndex=-1;$('.result-title',output).focus({preventScroll:true});$('#edit-demand').addEventListener('click',()=>{resetForm();$('#demand-input').focus()});btn.disabled=false;btn.setAttribute('aria-busy','false');btn.firstChild.textContent='整理需求草案';demandComposer?.sync();},reduce.matches?0:650);
});
// Enable submission only after the local preventDefault handler is attached.
document.querySelector('#diagnosis-form [type="submit"]').disabled = false;
function setMotion(paused,manual=false){if(manual)motionManuallyPaused=paused;else if(!paused)motionManuallyPaused=false;motionPaused=paused;document.documentElement.classList.toggle('motion-paused',paused);$('.motion-toggle').setAttribute('aria-pressed',String(paused));$('.motion-toggle').setAttribute('aria-label',paused?'播放动态效果':'暂停动态效果');$('.motion-toggle span:first-child').textContent=paused?'▷':'Ⅱ';$('.motion-label').textContent=paused?'播放动效':'暂停动效';if(paused)orbVideo.pause();else if(heroVisible)playSafe(orbVideo);sceneCarousel.syncMotion();deliveryJourney?.sync();demandComposer?.sync();experienceFlow?.sync();experienceTitle?.sync()}
$('.motion-toggle').addEventListener('click',()=>setMotion(!motionPaused,true));reduce.addEventListener('change',e=>setMotion(e.matches));
let heroVisible=true;
const vis=new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;if(!heroVisible)orbVideo.pause();else if(!motionPaused)playSafe(orbVideo)},{threshold:.05});vis.observe($('#top'));
document.addEventListener('visibilitychange',()=>{if(document.hidden)orbVideo.pause();else if(!motionPaused&&heroVisible)playSafe(orbVideo)});setMotion(motionPaused);

// One rendering surface joins the film, atmosphere and orbital light.
initUniverse({canvas:$('#orb'),video:orbVideo,reduce,getPaused:()=>motionPaused,getVisible:()=>heroVisible});

deliveryJourney=initDeliveryJourney({root:$('#delivery'),reduce,getPaused:()=>motionPaused,onStart:()=>{resetForm();$('#demand-input').value='希望统一库存与订单的对账口径，自动核对差异并保留人工复核，按明确的里程碑交付与验收。';$('#experience').scrollIntoView({behavior:reduce.matches?'instant':'smooth'});setTimeout(()=>$('#demand-input').focus({preventScroll:true}),350)}});

// Fine-pointer depth follows the card, leaving scroll and keyboard navigation native.
initHomepageContent({keyboardTabs});
initBusinessFilms({root:$('#case-study'),reduce,getPaused:()=>motionPaused,getUserPaused:()=>motionManuallyPaused});
initReconciliationFlow({root:$('#teams'),reduce,getPaused:()=>motionPaused,onStart:prompt=>{
 resetForm();$('#demand-input').value=prompt;$('#experience').scrollIntoView({behavior:reduce.matches?'instant':'smooth'});
 setTimeout(()=>$('#demand-input').focus({preventScroll:true}),350);
}});

const fine=matchMedia('(hover:hover) and (pointer:fine)');
$$('[data-tilt]').forEach(card=>{
 let pending=false,px=.5,py=.5;
 card.addEventListener('pointermove',e=>{if(!fine.matches||reduce.matches||motionPaused)return;const r=card.getBoundingClientRect();px=(e.clientX-r.left)/r.width;py=(e.clientY-r.top)/r.height;
  if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;card.style.setProperty('--tilt-x',`${(py-.5)*-5}deg`);card.style.setProperty('--tilt-y',`${(px-.5)*6}deg`);card.style.setProperty('--pointer-x',`${px*100}%`);card.style.setProperty('--pointer-y',`${py*100}%`)})}
 });
 const reset=()=>{card.style.setProperty('--tilt-x','0deg');card.style.setProperty('--tilt-y','0deg')};card.addEventListener('pointerleave',reset);card.addEventListener('focusin',reset);reduce.addEventListener('change',reset);
});

experienceTitle=initExperienceTitle({root:$('#experience'),reduce,getPaused:()=>motionPaused});
experienceFlow=initExperienceFlow({root:$('#experience'),reduce,getPaused:()=>motionPaused});
demandComposer=initDemandComposer({root:$('#experience'),reduce,getPaused:()=>motionPaused,onReset:resetForm});
initButtonMaterial();
