(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('keydown', e => { if (e.key === 'Tab') document.documentElement.classList.add('keyboard-nav'); });
  document.addEventListener('pointerdown', () => document.documentElement.classList.remove('keyboard-nav'));
  const scenes = {
    inventory: {
      title: '门店库存核对与补货提醒',
      prompt: '门店库存每天靠人工核对，希望自动识别缺货并提醒补货。',
      service: '我可以为零售企业提供数据接入、库存核对和自动提醒服务。',
      image: 'assets/warehouse.jpg', alt: 'PolaWan 原站仓储场景', tag: '零售与供应链', imageTitle: '让每一次补货，有据可依。',
      heading: '库存每天在变化，<br>不用每天从头核对。', description: '连接销售与库存数据，识别异常和缺货风险，让门店人员把时间留给现场。',
      input: '库存台账、销售记录、补货规则', output: '异常清单、补货建议、消息提醒',
      questions: ['库存和销售记录目前存在哪里，能否导出或通过接口读取？', '缺货、积压和异常分别按什么业务规则判断？', '由谁接收提醒，以什么数据集和结果确认验收？'],
      deliverable: '库存核对流程、异常与补货清单、消息提醒，以及部署和使用说明。'
    },
    knowledge: {
      title: '企业内部知识检索与问答',
      prompt: '公司的产品资料和流程文档很分散，希望员工能直接提问，并找到有来源的答案。',
      service: '我可以提供企业知识库搭建、资料治理和有出处的智能问答服务。',
      image: 'assets/desk.jpg', alt: 'PolaWan 原站办公人员查阅资料场景', tag: '企业知识管理', imageTitle: '找到答案，也找到它的出处。',
      heading: '资料不再四处找，<br>答案回到业务里。', description: '将产品资料、业务流程和内部文档组织起来，按权限检索，让答案能够追溯到原始内容。',
      input: '业务文档、权限范围、常见问题', output: '知识索引、引用来源、问答入口',
      questions: ['哪些知识来源可以接入，现有资料是否完整且可读取？', '员工之间的资料访问权限有什么差异？', '用哪些真实业务问题检查答案和引用是否准确？'],
      deliverable: '资料整理与接入方案、权限检索流程、带出处的问答入口，以及知识维护说明。'
    },
    contract: {
      title: '合同关键信息提取与核对',
      prompt: '业务合同数量多，希望提取关键条款，按公司规则检查遗漏，并汇总待人工复核的问题。',
      service: '我可以提供合同结构化提取、条款比对和人工复核工作流服务。',
      image: 'assets/desk.jpg', alt: 'PolaWan 原站文档工作场景', tag: '合同与文档处理', imageTitle: '重复的核对，留给流程。',
      heading: '先梳理关键信息，<br>再把判断交给人。', description: '提取合同中的核心条款，按约定规则比对，集中呈现需要人工复核的内容和原文位置。',
      input: '合同文件、核对规则、参考模板', output: '结构化信息、差异清单、原文引用',
      questions: ['需要处理哪些合同类型和文件格式？', '哪些条款、字段和业务规则必须核对？', '哪些结果必须交给人工复核，如何确认遗漏率？'],
      deliverable: '合同解析与字段提取流程、规则核对清单、人工复核入口，以及验收样本集。'
    },
    generic: {
      title: '业务需求梳理草案',
      questions: ['目前由谁完成这项工作，最耗时或最容易出错的环节是什么？', '可以提供哪些数据和系统接口，需要遵守哪些权限边界？', '期望交付什么成果，以及如何判断这个成果可用？'],
      deliverable: '需求说明书、任务边界、候选实施路径和验收条件。具体方案需在正式诊断中进一步确认。'
    }
  };
  Object.assign(scenes, {
    inspection:{ title:'门店巡检与整改跟踪',prompt:'希望每天核查门店陈列与现场情况，留存证据，并跟踪问题整改。',service:'我可以搭建门店巡检、证据归档和整改跟踪流程。',image:'assets/store.jpg',alt:'原站门店场景示意',tag:'门店巡检',imageTitle:'留存证据，跟踪整改。',heading:'每一家门店，<br>都在同一套标准里。',description:'围绕陈列、环境和运营标准检查现场，保留问题证据，跟踪整改与复核。',input:'巡检照片、检查标准、门店资料',output:'问题证据、整改清单、复检记录',questions:['有哪些巡检标准？','现场素材如何采集？','谁负责整改与复检？'],deliverable:'巡检流程、证据归档、整改闭环与使用说明。'},
    equipment:{title:'设备异常预警',prompt:'希望及时发现设备运行异常，提醒现场人员排查，并留存处理记录。',service:'我可以接入设备数据并建立异常预警与排查流程。',image:'assets/factory.jpg',video:'assets/factory.mp4',alt:'原站设备运行场景',tag:'设备预警',imageTitle:'提示异常，辅助排查。',heading:'问题发生之前，<br>先看到异常信号。',description:'结合设备数据与现场规则识别异常，及时通知相关人员，辅助排查和后续处理。',input:'设备数据、阈值规则、告警记录',output:'异常提醒、排查线索、处理记录',questions:['哪些设备可以提供数据？','什么情况需要触发告警？','由谁响应与关闭告警？'],deliverable:'数据接入、告警规则、通知流程与运行记录。'},
    marketing:{title:'营销内容辅助生成',prompt:'希望根据商品资料快速生成营销内容初稿，保留运营人员审核与修改。',service:'我可以提供营销内容工作流与人工审核配置。',image:'assets/city.jpg',alt:'原站城市商业场景示意',tag:'营销内容',imageTitle:'辅助生成，人工审核。',heading:'把重复的起稿，<br>交给熟悉业务的流程。',description:'连接商品资料与内容规范，生成文案或脚本初稿，由运营人员完成审核与发布。',input:'商品资料、内容规范、参考素材',output:'文案初稿、脚本提纲、审核清单',questions:['内容投放在哪些渠道？','有哪些品牌规范？','发布前如何人工审核？'],deliverable:'内容生成工作流、模板与人工审核入口。'}
  });
  scenes.inventory.video='assets/warehouse.mp4';scenes.inventory.tag='数据对账';scenes.inventory.imageTitle='统一口径，核对差异。';scenes.knowledge.tag='知识库客服';scenes.knowledge.imageTitle='业务知识有据可查。';scenes.contract.tag='合同审查';scenes.contract.imageTitle='整理风险线索，人工复核。';
  const sceneFilm=$('#scene-film');let sceneInView=false,filmUserPaused=false;
  function syncSceneFilm(){
    const canPlay=sceneInView&&!filmUserPaused&&!reduced.matches&&!document.hidden&&document.documentElement.dataset.motion!=='paused'&&!!sceneFilm.getAttribute('src');
    if(canPlay)sceneFilm.play().catch(()=>{});else sceneFilm.pause();
  }
  $('.scene-film-control').addEventListener('click',()=>{filmUserPaused=!filmUserPaused;syncSceneFilm()});
  function filmLabel(){const paused=sceneFilm.paused;$('.scene-film-control').innerHTML=`<svg class="icon"><use href="#b-${paused?'play':'pause'}"/></svg><span>${paused?'播放':'暂停'}</span>`;$('.scene-film-control').setAttribute('aria-label',`${paused?'播放':'暂停'}场景视频`)}
  sceneFilm.addEventListener('pause',filmLabel);sceneFilm.addEventListener('play',filmLabel);
  new IntersectionObserver(es=>{sceneInView=es[0].isIntersecting;syncSceneFilm()},{threshold:.15}).observe($('#scene-panel'));
  document.addEventListener('visibilitychange',syncSceneFilm);document.addEventListener('polawan-motion',syncSceneFilm);reduced.addEventListener('change',syncSceneFilm);
  let role = 'demand';
  let currentScene = 'inventory';
  let currentStep = 0;
  let draft = null;

  function scrollToTarget(el) {
    el.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
  }
  function animate(el) {
    el.classList.remove('panel-changing');
    void el.offsetWidth;
    el.classList.add('panel-changing');
  }
  function activateTab(button, all) {
    all.forEach(b => { const selected = b === button; b.setAttribute('aria-selected', String(selected)); b.tabIndex = selected ? 0 : -1; });
  }
  function bindKeyboardTablist(selector) {
    $$(selector).forEach(list => list.addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
      const tabs = $$('[role=tab]', list), selected = tabs.indexOf(document.activeElement);
      if (selected < 0) return;
      e.preventDefault();
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (selected + (['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1) + tabs.length) % tabs.length;
      tabs[next].click(); tabs[next].focus();
    }));
  }
  function changeRole(next) {
    role = next;
    const tab = $(`[data-role="${next}"]`);
    activateTab(tab, $$('[data-role]'));
    $('#role-panel').setAttribute('aria-labelledby', tab.id);
    $('#hero-title').innerHTML = next === 'demand' ? '让 AI 项目，<br class="mobile-break">从想法走到交付。' : '让你的 AI 能力，<br class="mobile-break">找到真正的业务。';
    $('#hero-lead').textContent = next === 'demand' ? '连接 AI 工具、算力与专业团队，从需求诊断到验收交付，让 AI 真正用进业务。' : '对接明确的任务，加入合适的团队。让专业能力，在真实项目中被看见。';
    $('#prompt-label').textContent = next === 'demand' ? '你想用 AI 解决什么问题？' : '你能为企业提供什么服务？';
    $('#demand-input').placeholder = next === 'demand' ? '例如：门店库存每天靠人工核对，希望自动识别缺货并提醒补货。' : '例如：我擅长数据接入与流程自动化，可以提供库存核对、异常提醒等服务。';
    $('#demand-input').value = '';
    $('#prompt-help').textContent = next === 'demand' ? '从一个具体问题开始，先看看需求如何被梳理。' : '说说能力与经验，先看看如何参与项目协作。';
    $('#submit-label').textContent = next === 'demand' ? '体验需求诊断' : '预览协作路径';
    $('#prompt-error').hidden = true;
    $('#diagnosis').hidden = true;
    animate($('#role-panel'));
  }
  $$('[data-role]').forEach(b => b.addEventListener('click', () => changeRole(b.dataset.role)));
  $$('[data-example]').forEach(b => b.addEventListener('click', () => {
    const scene = scenes[b.dataset.example];
    $('#demand-input').value = role === 'demand' ? scene.prompt : scene.service;
    $('#prompt-error').hidden = true;
    $('#demand-input').focus();
  }));
  $('#diagnose-form').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#demand-input').value.trim();
    if (input.length < 8) {
      $('#prompt-error').textContent = '请再补充一点具体工作内容，至少填写 8 个字。';
      $('#prompt-error').hidden = false;
      $('#demand-input').setAttribute('aria-invalid', 'true');
      $('#demand-input').focus();
      return;
    }
    $('#prompt-error').hidden = true;
    $('#demand-input').removeAttribute('aria-invalid');
    const key = /巡检|陈列|整改/.test(input) ? 'inspection' : /设备|告警|预警|温控/.test(input) ? 'equipment' : /营销|文案|脚本|商品资料/.test(input) ? 'marketing' : /合同|条款|审查/.test(input) ? 'contract' : /库存|补货|对账|零售|供应/.test(input) ? 'inventory' : /知识|资料|文档|问答|检索/.test(input) ? 'knowledge' : 'generic';
    const data = scenes[key];
    draft = {
      title: role === 'demand' ? data.title : '服务方协作准备清单',
      input,
      questions: role === 'demand' ? data.questions : ['明确你能独立完成的任务、技术范围和交付形式。', '准备能说明能力的项目材料，确认可投入的时间与协作方式。', '进入正式资源广场查看任务边界，沟通里程碑和验收条件。'],
      deliverable: role === 'demand' ? data.deliverable : '能力介绍、项目证明、可参与的任务范围与交付方式。正式匹配需要登录 PolaWan。'
    };
    $('#draft-name').textContent = draft.title;
    $('#draft-input').textContent = input;
    $('#draft-questions').replaceChildren(...draft.questions.map(q => { const li = document.createElement('li'); li.textContent = q; return li; }));
    $('#draft-output').textContent = draft.deliverable;
    $('#copy-status').textContent = '';
    $('#diagnosis').hidden = false;
    $('#diagnosis-title').textContent = role === 'demand' ? '先把问题说清楚。' : '让能力与任务接起来。';
    scrollToTarget($('#diagnosis'));
  });
// Enable submission only after the local preventDefault handler is attached.
document.querySelector('#diagnose-form [type="submit"]').disabled = false;
  $('#edit-demand').addEventListener('click', () => { scrollToTarget($('#top')); $('#demand-input').focus({ preventScroll: true }); });
  $('#copy-draft').addEventListener('click', async () => {
    if (!draft) return;
    const content = `${draft.title}\n\n原始描述：${draft.input}\n\n待确认：\n${draft.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}\n\n建议交付：${draft.deliverable}\n\n此草案来自首页本地交互演示，未调用模型或提交需求。`;
    try { await navigator.clipboard.writeText(content); $('#copy-status').textContent = '需求草案已复制，可以继续补充和修改。'; }
    catch { $('#copy-status').textContent = '浏览器未开放剪贴板权限，请直接选中上方草案文字复制。'; }
  });
  function changeScene(key) {
    currentScene = key;
    const scene = scenes[key], button = $(`[data-scene="${key}"]`);
    activateTab(button, $$('[data-scene]'));
    $('#scene-panel').setAttribute('aria-labelledby', button.id);
    sceneFilm.pause();filmUserPaused=false;
    sceneFilm.hidden=!scene.video;$('.scene-film-control').hidden=!scene.video;$('#scene-image').hidden=!!scene.video;
    if(scene.video){sceneFilm.src=scene.video;sceneFilm.poster=scene.image;sceneFilm.load();syncSceneFilm()}else {sceneFilm.removeAttribute('src');sceneFilm.load()}
    $('#scene-image').src = scene.image; $('#scene-image').alt = scene.alt; $('#scene-image').style.objectPosition = key === 'knowledge' ? '35% center' : key === 'contract' ? '75% center' : 'center';
    $('#scene-image-tag').textContent = scene.tag;
    $('#scene-image-title').textContent = scene.imageTitle;
    $('#scene-title').innerHTML = scene.heading;
    $('#scene-description').textContent = scene.description;
    $('#scene-outcomes').innerHTML = `<div><dt>业务输入</dt><dd>${scene.input}</dd></div><div><dt>交付成果</dt><dd>${scene.output}</dd></div>`;
    $('.scene-start').dataset.startScene = key;
    animate($('.scene-copy'));
    if(!reduced.matches)(scene.video?sceneFilm:$('#scene-image')).animate([{opacity:.25,transform:'scale(1.015)'},{opacity:1,transform:'scale(1)'}],{duration:850,easing:'cubic-bezier(.2,.7,.2,1)'});
  }
  $$('[data-scene]').forEach(b => b.addEventListener('click', () => changeScene(b.dataset.scene)));
  $('.scene-start').addEventListener('click', () => {
    changeRole('demand');
    $('#demand-input').value = scenes[currentScene].prompt;
    scrollToTarget($('#top'));
    $('#demand-input').focus({ preventScroll: true });
  });
  const escrowStates=[{name:'待付款',balance:0,paid:0,released:0,rows:['待开始','待开始','待开始','待开始'],intro:'共同确认交付物、里程碑和付款安排。'}, {name:'托管中',balance:100000,paid:100000,released:0,rows:['进行中','待开始','待开始','待开始'],intro:'款项进入托管，团队按里程碑协同推进。'}, {name:'验收中',balance:100000,paid:100000,released:0,rows:['验收中','待开始','待开始','待开始'],intro:'按约定标准核对成果，确认阶段验收。'}, {name:'已放款',balance:80000,paid:100000,released:20000,rows:['已放款','进行中','待开始','待开始'],intro:'首期验收放款，后续里程碑继续推进。'}];
  const milestones=[['诊断与数据基线',20000],['规则搭建与联调',30000],['3个月回放验证',30000],['上线与维保',20000]];
  const money=n=>'¥'+n.toLocaleString('en-US');
  const stepViews=escrowStates.map(state=>`<div class="product-topline"><h3>仓储对账数字员工</h3><span class="pill">${state.name}</span></div><p class="product-objective">${state.intro}</p><div class="escrow-metrics"><div><span>托管余额</span><b>${money(state.balance)}</b></div><div><span>企业已付入</span><b>${money(state.paid)}</b></div><div><span>已放款给团队</span><b>${money(state.released)}</b></div></div><div class="escrow-row escrow-th"><span>里程碑</span><span>金额</span><span>状态</span></div>${milestones.map((m,i)=>`<div class="escrow-row ${state.rows[i]!=='待开始'?'current':''}"><span>${m[0]}</span><b>${money(m[1])}</b><small>${state.rows[i]}</small></div>`).join('')}<p class="escrow-disclaimer">原站流程示例 · 金额、里程碑及结算安排按具体项目约定。</p>`);
 const captions=['明确交付物、里程碑和付款安排。','项目范围、负责人和进度一同推进。','按约定标准，分阶段确认成果。','结算与成果归档，完整保留过程记录。'];
  function setStep(index) {
    currentStep = index;
    activateTab($(`[data-step="${index}"]`), $$('[data-step]'));
    $('#workflow-panel').setAttribute('aria-labelledby', `step-${index}`);
    $('#workflow-content').innerHTML = stepViews[index];
    $('#workflow-caption').textContent = captions[index];
    $('#next-step').setAttribute('aria-label', index === 3 ? '返回需求诊断阶段' : '查看下一交付阶段');
    animate($('#workflow-content'));
  }
  $$('[data-step]').forEach(b => b.addEventListener('click', () => setStep(Number(b.dataset.step))));
  $('#next-step').addEventListener('click', () => setStep((currentStep + 1) % 4));
  setStep(0);
  bindKeyboardTablist('[role=tablist]');
  $('#close-start')?.addEventListener('click', () => { changeRole('demand'); scrollToTarget($('#top')); $('#demand-input').focus({ preventScroll: true }); });
  $('#close-service')?.addEventListener('click', () => { changeRole('service'); scrollToTarget($('#top')); $('#demand-input').focus({ preventScroll: true }); });
  const menu = $('.mobile-menu');
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    $('#mobile-nav').hidden = !open;
  });
  $$('#mobile-nav a').forEach(a => a.addEventListener('click', () => { menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', '打开导航'); $('#mobile-nav').hidden = true; }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { menu.click(); menu.focus(); } });
  // Auto demonstrations disclose every scene without a click. A person's input takes priority.
  const demonstrations = [
    {root:$('#scenarios'), button:$('#scene-auto'), duration:7200, label:'场景',
      advance:()=>{const keys=['inventory','knowledge','inspection','contract','equipment','marketing'];changeScene(keys[(keys.indexOf(currentScene)+1)%keys.length]);}},
    {root:$('#workflow'), button:$('#workflow-auto'), duration:6400, label:'流程',advance:()=>setStep((currentStep+1)%4)}
  ];
  demonstrations.forEach(demo=>{
    demo.elapsed=0;demo.visible=false;demo.paused=reduced.matches;demo.hover=false;
    function update(){
      const globalPaused=document.documentElement.dataset.motion==='paused';
      const stopped=demo.paused||reduced.matches||globalPaused;
      demo.button.setAttribute('aria-pressed',String(stopped));
      demo.button.setAttribute('aria-label',`${stopped?'播放':'暂停'}${demo.label}自动演示`);
      demo.button.innerHTML=`<svg class="icon"><use href="#b-${stopped?'play':'pause'}"/></svg><span>${reduced.matches?'静态预览':globalPaused?'动效已暂停':stopped?'继续演示':'自动演示'}</span>`;
      demo.button.disabled=reduced.matches||globalPaused;
      demo.root.dataset.autoPaused=String(stopped);
    }
    const pause=()=>{demo.paused=true;update();};
    demo.button.addEventListener('click',()=>{demo.paused=!demo.paused;update();});
    demo.root.addEventListener('click',event=>{if(event.target.closest('button,a,input,textarea')&&!demo.button.contains(event.target))pause();});
    demo.root.addEventListener('focusin',event=>{if(!demo.button.contains(event.target))pause();});
    demo.root.addEventListener('keydown',event=>{if(!demo.button.contains(event.target))pause();});
    const frame=demo.root.querySelector('.scene-panel,.workflow-stage');
    frame.addEventListener('pointerover',event=>{demo.hover=matchMedia('(hover: hover) and (pointer:fine)').matches&&!!event.target.closest('button,a,input,textarea');});
    frame.addEventListener('pointerleave',()=>{demo.hover=false;});
    new IntersectionObserver(entries=>entries.forEach(entry=>{demo.visible=entry.isIntersecting;}),{threshold:.2}).observe(frame);
    reduced.addEventListener('change',()=>{if(reduced.matches)demo.paused=true;update();});
    document.addEventListener('polawan-motion',update);
    update();
  });
  let previous=0;
  function autoFrame(now){
    const delta=previous?Math.min(now-previous,100):0;previous=now;
    demonstrations.forEach(demo=>{
      const active=demo.visible&&!demo.paused&&!demo.hover&&!document.hidden&&!reduced.matches&&document.documentElement.dataset.motion!=='paused';
      if(active){demo.elapsed+=delta;if(demo.elapsed>=demo.duration){demo.elapsed=0;demo.advance();}demo.root.style.setProperty('--auto-progress',Math.min(demo.elapsed/demo.duration,1));}
      if(demo.root.id==='scenarios')$('#scene-panel').dataset.sceneLive=String(active);
    });
    requestAnimationFrame(autoFrame);
  }
  requestAnimationFrame(autoFrame);
})();
