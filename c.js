import {initLower} from './c-lower.js';

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let globalPaused=reduced.matches;
const cycles=[];
function setGlobalPaused(value){globalPaused=value;document.documentElement.dataset.paused=String(value);$('#motion-toggle').setAttribute('aria-pressed',String(value));$('#motion-toggle').innerHTML=`<span class="pause-glyph" aria-hidden="true">${value?'▷':'Ⅱ'}</span><span>${value?'继续演示':'暂停演示'}</span>`;if(!value)cycles.forEach(c=>c.resume());document.dispatchEvent(new CustomEvent('polawan:motion',{detail:{paused:value}}));syncVideo();}
function keyboardTabs(nodes,onSelect){nodes.forEach((b,i)=>b.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%nodes.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+nodes.length-1)%nodes.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=nodes.length-1;else return;e.preventDefault();nodes[n].focus();onSelect(n)}));}
function cycle({root,count,duration,render,toggle}){
 let index=0,elapsed=0,visible=false,manual=false,hover=false,focused=false,last=0;
 const controller={select(i,pause=true){index=(i+count)%count;elapsed=0;manual=pause;render(index);refresh();},resume(){manual=false;elapsed=0;refresh()},get index(){return index}};
 function refresh(){const paused=globalPaused||manual||reduced.matches||document.hidden||!visible||hover||focused;root.dataset.cyclePaused=String(paused);if(toggle){toggle.setAttribute('aria-pressed',String(manual));toggle.textContent=manual?'▷ 继续演示':'Ⅱ 暂停演示';}return paused;}
 const isReadingControl=el=>el&&el!==toggle&&el.id!=='motion-toggle';
 root.addEventListener('pointerover',e=>{const control=e.target.closest('button,a,input,textarea');hover=Boolean(control&&isReadingControl(control));refresh()});root.addEventListener('pointerout',()=>{hover=false;refresh()});root.addEventListener('focusin',()=>{focused=root.contains(document.activeElement)&&isReadingControl(document.activeElement);refresh()});root.addEventListener('focusout',()=>{setTimeout(()=>{focused=root.contains(document.activeElement)&&isReadingControl(document.activeElement);refresh()},0)});
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()},{threshold:.12}).observe(root);
 if(toggle)toggle.addEventListener('click',()=>{manual=!manual;if(!manual){elapsed=0;globalPaused=false;document.documentElement.dataset.paused='false';setGlobalPaused(false)}refresh();});
 function frame(t){const delta=last?Math.min(t-last,80):0;last=t;if(!refresh()){elapsed+=delta;if(elapsed>=duration){elapsed=0;index=(index+1)%count;render(index)}}root.style.setProperty('--cycle-progress',manual||reduced.matches?1:Math.min(elapsed/duration,1));requestAnimationFrame(frame)}
 render(0);requestAnimationFrame(frame);cycles.push(controller);return controller;
}
function selectTab(buttons,i){buttons.forEach((b,n)=>{b.setAttribute('aria-selected',String(i===n));b.tabIndex=i===n?0:-1})}
function animateChange(el){el.classList.remove('sheet-change');void el.offsetWidth;el.classList.add('sheet-change')}

const heroStages=[
 {status:'需求诊断',label:'从一个具体问题开始',title:'仓储对账数字员工',body:'“12 个仓库每月对账要 3 天。”',items:['梳理数据来源与核对口径','明确差异处理与人工复核'],foot:'让问题，先有清楚的边界'},
 {status:'任务拆解',label:'把业务目标写成项目范围',title:'一份可以执行的方案',body:'数据基线、对账规则与差异清单，分阶段交付。',items:['每项任务对应交付物','验收标准提前约定'],foot:'范围清楚，协作才能开始'},
 {status:'团队协作',label:'让合适的人接手落地',title:'OPC + FDE + 数字员工',body:'业务方案、现场部署与日常执行，各有负责人。',items:['专业团队推进交付','节点进度留痕可查'],foot:'一个项目，共同对成果负责'},
 {status:'节点验收',label:'交付不止于一份方案',title:'按约定成果逐项确认',body:'核对交付清单、回放记录和验收凭证。',items:['关键节点由你确认','按里程碑依约结算'],foot:'成果看得见，交付有依据'}
];
const heroTabs=$$('[data-hero-step]');
const heroCycle=cycle({root:$('.hero'),count:4,duration:6000,render:i=>{const d=heroStages[i];$('#hero-sheet-status').textContent=d.status;$('#hero-sheet-content').innerHTML=`<span class="sheet-label">${d.label}</span><h2>${d.title}</h2><p>${d.body}</p><div class="sheet-items">${d.items.map(t=>`<span><i></i>${t}</span>`).join('')}</div>`;$('#hero-sheet-foot').textContent=d.foot;selectTab(heroTabs,i);animateChange($('#hero-sheet-content'));}});
heroTabs.forEach((b,i)=>b.addEventListener('click',()=>{heroCycle.select(i);setGlobalPaused(true)}));keyboardTabs(heroTabs,i=>{heroCycle.select(i);setGlobalPaused(true)});
$('#motion-toggle').addEventListener('click',()=>setGlobalPaused(!globalPaused));

const video=$('#hero-film');let filmVisible=true,firstSeek=false,playPending=false;
video.muted=true;
function syncVideo(){if(!video)return;if(globalPaused||reduced.matches||document.hidden||!filmVisible){video.pause();return}if(playPending)return;playPending=true;video.play().then(()=>{$('.film-retry').hidden=true}).catch(()=>{$('.film-retry').hidden=false}).finally(()=>{playPending=false});}
function prepareFilm(){if(!firstSeek&&video.duration>5){firstSeek=true;video.currentTime=4.25;}syncVideo()}
video.addEventListener('loadedmetadata',prepareFilm);if(video.readyState>=1)prepareFilm();
video.addEventListener('error',()=>{$('.film-retry').hidden=false;$('.film-retry').textContent='重新播放业务视频'});
$('.film-retry').addEventListener('click',()=>{if(video.error)video.load();setGlobalPaused(false);video.play().then(()=>{$('.film-retry').hidden=true}).catch(()=>{$('.film-retry').hidden=false})});
new IntersectionObserver(([e])=>{filmVisible=e.isIntersecting;syncVideo()},{threshold:.1}).observe($('.film-window'));
document.addEventListener('visibilitychange',()=>{document.documentElement.dataset.pageHidden=String(document.hidden);syncVideo()});reduced.addEventListener('change',()=>setGlobalPaused(reduced.matches));
new IntersectionObserver(([e])=>{$('.scenario-grid').dataset.active=String(e.isIntersecting)},{threshold:.05}).observe($('.scenario-grid'));

let role='enterprise';
$$('[data-role]').forEach(b=>b.addEventListener('click',()=>{role=b.dataset.role;$$('[data-role]').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));const build=role==='builder';$('#hero-title').innerHTML=build?'把你的 AI 能力，<br>带到企业业务现场。':'把企业的 AI 需求，<br>做成可交付的项目。';$('#hero-lead').innerHTML=build?'找到真实需求，组织协作交付。<br>从参与项目，到沉淀可复用的专业能力。':'从说清业务问题，到找到专业团队。<br>把诊断、协作与验收，连成一条完整的路。';$('#hero-action').textContent=build?'查看成长路径':'体验需求诊断';animateChange($('.hero-copy'));}));
$('#hero-action').addEventListener('click',e=>{if(role==='builder'){e.stopImmediatePropagation();$('#growth')?.scrollIntoView({behavior:reduced.matches?'auto':'smooth'});} },true);

const navButton=$('.menu-toggle'),nav=$('#main-nav');
function closeNav(){nav.classList.remove('is-open');navButton.setAttribute('aria-expanded','false');navButton.setAttribute('aria-label','打开导航');}
navButton.addEventListener('click',()=>{const open=navButton.getAttribute('aria-expanded')!=='true';nav.classList.toggle('is-open',open);navButton.setAttribute('aria-expanded',String(open));navButton.setAttribute('aria-label',open?'关闭导航':'打开导航')});
$$('a',nav).forEach(a=>a.addEventListener('click',closeNav));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){closeNav();navButton.focus()}});

const workScenarios=[
 {question:'12 个仓库，<br>每月对账要 3 天。',context:'把对账规则、数据来源和差异处理方式，整理成同一套口径。',goal:'统一仓储与结算数据口径，形成差异清单与复核流程。',boundary:'确认现有数据来源、规则版本和人工复核责任。',outputs:['数据口径说明','对账规则配置','差异清单与回放记录'],tasks:['梳理数据与业务口径','搭建核对规则与流程','回放验证并记录差异'],team:'对账小队',city:'苏州'},
 {question:'86 家门店的陈列，<br>怎样每天看一遍？',context:'把现场记录、检查标准和整改跟进，接进同一条业务流程。',goal:'整理巡检标准，留存现场证据，跟踪异常与整改结果。',boundary:'确认采集方式、巡检规则和现场复核责任。',outputs:['巡检规则清单','现场证据记录','整改跟进流程'],tasks:['明确门店巡检口径','配置采集与异常提醒','联调复核与整改跟进'],team:'巡检小队',city:'成都'},
 {question:'合同积压两周，<br>法务只有两个人。',context:'先整理合同风险线索和引用依据，再交由法务做最终判断。',goal:'辅助筛出待复核条款，保留法务判断与审批节点。',boundary:'明确合同类型、审查关注点和人工复核边界。',outputs:['审查关注清单','风险线索与依据','法务复核记录'],tasks:['整理合同类型与规范','配置风险线索提取','联调法务复核流程'],team:'法务 AI 小队',city:'深圳'},
 {question:'设备温度异常，<br>怎样及时提醒值班人？',context:'让异常监测、通知和现场排查形成闭环，保留每次处理记录。',goal:'监测设备状态变化，推送异常提示，辅助值班人员排查。',boundary:'确认设备数据接入、预警口径和现场响应责任。',outputs:['预警规则配置','异常通知流程','现场处理记录'],tasks:['梳理设备与预警口径','部署监测与通知链路','回放异常并确认响应'],team:'冷链值守小队',city:'天津'}
];
let workScenario=0;
const stageMeta=[['先把问题说清楚','需求说明书','范围梳理','范围与验收标准，经你确认后再推进。'],['把范围变成具体工作','交付任务清单','任务拆解','每个任务都对应交付物和负责人。'],['由合适的人接手落地','团队协作记录','推进交付','现场联调、业务复核与数字员工执行，共同推进。'],['以约定标准确认成果','节点验收清单','等待确认','验收后依约结算，留存成果与验收凭证。']];
const workTabs=$$('[data-work-step]'),scenarioTabs=$$('[data-work-scenario]');
function renderWork(i){const d=workScenarios[workScenario],m=stageMeta[i];$('#work-question').innerHTML=d.question;$('#work-context').textContent=d.context;$('#work-team').textContent=d.team;$('#work-city').textContent=d.city;$('#work-stage-label').textContent=m[0];$('#work-document-title').textContent=m[1];$('#work-state').textContent=m[2];$('#work-proof-text').textContent=m[3];$('.workbench').dataset.stage=i;selectTab(workTabs,i);selectTab(scenarioTabs,workScenario);$$('[data-owner]').forEach((e,n)=>e.classList.toggle('is-active',i===2||n===(i===0?0:i===1?1:2)));
 let html='';if(i===0)html=`<div class="document-section"><span>业务目标</span><p>${d.goal}</p></div><div class="document-section"><span>范围与边界</span><p>${d.boundary}</p><div class="document-tags">${d.outputs.slice(0,2).map(t=>`<span>${t}</span>`).join('')}</div></div>`;
 if(i===1)html=d.tasks.map((t,n)=>`<div class="task-line"><i>${n+1}</i>${t}<span>${['OPC 负责','FDE 负责','团队复核'][n]}</span></div>`).join('')+`<p class="document-stage-note">按项目约定范围、周期与交付责任。</p>`;
 if(i===2)html=`<div class="document-section"><span>协作方式</span><p>OPC 明确业务方案，FDE 推进现场部署，数字员工执行日常任务。</p></div>${d.outputs.slice(0,2).map((t,n)=>`<div class="task-line"><i>✓</i>${t}<span>${['联调中','复核中'][n]}</span></div>`).join('')}`;
 if(i===3)html=d.outputs.map(t=>`<div class="task-line"><i>✓</i>${t}<span>待验收</span></div>`).join('')+`<p class="document-stage-note">你确认交付结果；需要完善的事项继续跟进。</p>`;
 $('#work-document').innerHTML=html;animateChange($('#work-document'));}
const workCycle=cycle({root:$('.workbench'),count:4,duration:7000,render:renderWork,toggle:$('#workbench-pause')});
workTabs.forEach((b,i)=>b.addEventListener('click',()=>workCycle.select(i)));keyboardTabs(workTabs,i=>workCycle.select(i));
scenarioTabs.forEach((b,i)=>b.addEventListener('click',()=>{workScenario=i;workCycle.select(0,false)}));keyboardTabs(scenarioTabs,i=>{workScenario=i;workCycle.select(0,false)});

const scenes=[
 {title:'数据对账',problem:'12 个仓库每月对账要 3 天，希望统一口径，减少重复核对。',output:'数据口径说明、对账规则、差异清单与复核流程。',image:'warehouse.jpg',detail:'对齐仓储、费用与结算数据，差异留痕，重要结果由人工复核。'},
 {title:'知识库客服',problem:'客服每天回答同样的问题，希望业务知识可以快速检索。',output:'企业知识库、回答依据与人工复核流程。',image:'desk.jpg',detail:'从企业业务文档检索依据，辅助整理回答，重要信息保留人工确认。'},
 {title:'门店巡检',problem:'86 家门店陈列没人盯，希望记录现场、发现问题并跟进整改。',output:'巡检规则、现场证据与整改跟进流程。',image:'a-case-store.jpg',detail:'统一巡检标准，留存现场记录，按责任跟进整改结果。'},
 {title:'合同审查',problem:'合同积压，法务审不过来，希望先整理风险线索和引用依据。',output:'风险线索、引用依据与法务复核记录。',image:'a-case-contract.jpg',detail:'辅助法务识别关注点；审查意见与最终判断由专业人员确认。'},
 {title:'设备预警',problem:'冷链设备温度异常，希望及时提醒值班人员并留存处理记录。',output:'设备预警规则、异常通知与现场处理记录。',image:'a-case-cold.jpg',detail:'接入设备状态，提示异常变化，帮助现场人员排查与响应。'},
 {title:'营销内容',problem:'希望把产品资料变成适合不同渠道的营销内容，再由负责人审核。',output:'内容草稿、品牌口径与审核流程。',image:'store.jpg',detail:'根据业务资料辅助生成内容，品牌说法与发布内容由人工审核。'}
];
const dialogMarkup=`<dialog id="diagnosis-dialog" class="demo-dialog" aria-labelledby="diagnosis-title"><button type="button" class="dialog-close" aria-label="关闭需求诊断">×</button><p class="section-kicker">从一个业务问题开始</p><h2 id="diagnosis-title">梳理你的 AI 项目</h2><p class="dialog-intro">写下你现在遇到的问题，先看看怎样形成一份需求范围。</p><form method="post" id="diagnosis-form"><label for="diagnosis-input">你的业务问题</label><textarea id="diagnosis-input" required minlength="8" placeholder="例如：12 个仓库每月对账要 3 天，希望统一口径、减少重复核对。"></textarea><p class="dialog-field-note">本地交互演示，不会发布需求或联系团队。</p><p class="dialog-error" id="diagnosis-error" hidden>请补充至少 8 个字，描述具体业务问题。</p><div class="dialog-actions"><button class="btn btn-outline" type="button" data-dialog-cancel>取消</button><button class="btn btn-primary" type="submit" disabled>生成需求草案</button></div></form><div id="diagnosis-results" class="diagnosis-results" hidden><div class="result-summary"><span>你的业务问题</span><p id="diagnosis-original"></p></div><h3 id="diagnosis-kind"></h3><p>进一步诊断时，可以一起确认这些内容：</p><ul id="diagnosis-points"></ul><p>这是一份本地示例草案。正式范围、报价和交付团队需在平台确认。</p><div class="dialog-actions"><button class="btn btn-outline" type="button" id="diagnosis-edit">返回修改</button><a class="btn btn-primary" href="https://dev.polawan.com/agent" target="_blank" rel="noopener">进入正式诊断</a></div></div></dialog><dialog id="scenario-dialog" class="demo-dialog" aria-labelledby="scenario-dialog-title"><button type="button" class="dialog-close" aria-label="关闭业务场景">×</button><p class="section-kicker">从业务到交付</p><h2 id="scenario-dialog-title"></h2><p class="dialog-intro" id="scenario-dialog-description"></p><div class="scene-dialog-visual"><img id="scenario-dialog-image" alt="业务场景示意"></div><div class="scene-dialog-output"><strong>对应的交付内容</strong><p id="scenario-dialog-output"></p></div><div class="dialog-actions"><button type="button" class="btn btn-outline" data-dialog-cancel>关闭</button><button type="button" class="btn btn-primary" id="scene-to-diagnosis">梳理这类需求</button></div></dialog>`;
document.body.insertAdjacentHTML('beforeend',dialogMarkup);
const diagnosis=$('#diagnosis-dialog'),scenarioDialog=$('#scenario-dialog');let opener=null,currentScene=0;
function showDialog(dialog,from){opener=from||document.activeElement;dialog.showModal();}
$$('.demo-dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});$$('.dialog-close,[data-dialog-cancel]',d).forEach(b=>b.addEventListener('click',()=>d.close()));d.addEventListener('close',()=>{opener?.focus()})});
function openDiagnosis(prefill='',from){$('#diagnosis-form').hidden=false;$('#diagnosis-results').hidden=true;$('#diagnosis-error').hidden=true;if(prefill)$('#diagnosis-input').value=prefill;showDialog(diagnosis,from);$('#diagnosis-input').focus();}
$$('[data-diagnose]').forEach(b=>b.addEventListener('click',()=>{if(b.id==='hero-action'&&role==='builder')return;openDiagnosis('',b)}));
$$('[data-scene]').forEach(b=>b.addEventListener('click',()=>{currentScene=Number(b.dataset.scene);const d=scenes[currentScene];$('#scenario-dialog-title').textContent=d.title;$('#scenario-dialog-description').textContent=d.detail;$('#scenario-dialog-output').textContent=d.output;$('#scenario-dialog-image').src=`assets/${d.image}`;showDialog(scenarioDialog,b)}));
$('#scene-to-diagnosis').addEventListener('click',()=>{const from=opener;scenarioDialog.close();openDiagnosis(scenes[currentScene].problem,from)});
$('#diagnosis-form').addEventListener('submit',e=>{e.preventDefault();const input=$('#diagnosis-input').value.trim();if(input.length<8){$('#diagnosis-error').hidden=false;$('#diagnosis-input').focus();return}let n=0;if(/客服|知识|问答|回答/.test(input))n=1;else if(/巡检|门店|陈列/.test(input))n=2;else if(/合同|法务|审查/.test(input))n=3;else if(/设备|温度|预警|冷链/.test(input))n=4;else if(/营销|内容|品牌|创作/.test(input))n=5;const d=scenes[n];$('#diagnosis-original').textContent=input;$('#diagnosis-kind').textContent=`${d.title} · 需求草案`;$('#diagnosis-points').replaceChildren(...['确认现有流程、数据来源和主要参与人',`明确交付内容：${d.output}`,'约定任务负责人、验收方式与交付边界'].map(t=>{const li=document.createElement('li');li.textContent=t;return li}));$('#diagnosis-form').hidden=true;$('#diagnosis-results').hidden=false;$('#diagnosis-results').tabIndex=-1;$('#diagnosis-results').focus();});
// Enable submission only after the local preventDefault handler is attached.
document.querySelector('#diagnosis-form [type="submit"]').disabled = false;
$('#diagnosis-edit').addEventListener('click',()=>{$('#diagnosis-form').hidden=false;$('#diagnosis-results').hidden=true;$('#diagnosis-input').focus()});

if(matchMedia('(pointer:fine)').matches){const stage=$('#hero-display');stage.addEventListener('pointermove',e=>{if(globalPaused||reduced.matches)return;const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;$('.film-window').style.transform=`perspective(1500px) rotateY(${-7+x*4}deg) rotateX(${3-y*3}deg)`;$('.project-sheet').style.transform=`perspective(1200px) rotateY(${-5+x*3}deg) rotateX(${2-y*2}deg)`;});stage.addEventListener('pointerleave',()=>{$('.film-window').style.transform='';$('.project-sheet').style.transform=''});}
initLower();setGlobalPaused(globalPaused);syncVideo();
