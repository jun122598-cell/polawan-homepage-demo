(() => {
  const menu = document.querySelector('.g-menu');
  const toggle = document.querySelector('.g-burger');
  const header = document.querySelector('.g-header');
  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', () => setMenu(false));
  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width:751px)').addEventListener('change', () => setMenu(false));

  const panel = document.querySelector('#g-case-visual');
  const feature = panel.querySelector('.g-feature');
  const tabs = [...document.querySelectorAll('.g-cases button')];
  const fields = [...panel.querySelectorAll('[data-g-field]')];
  const initial = Object.fromEntries(fields.map(el => [el.dataset.gField, el.textContent]));
  const cases = [
    initial,
    {source:'产品文档、工单',deliverable:'可引用的客服答复',category:'企业知识管理',title:'让客服回答有据可查',description:'整理制度和产品资料，按客户问题检索答案，并附上可供客服核对的原文出处。',step1:'整理资料',step2:'接入检索',step3:'抽查答复'},
    {source:'巡检照片、清单',deliverable:'门店整改记录',category:'连锁运营',title:'集中复核门店巡检',description:'按门店汇总现场照片，找出需要人工复核的问题，记录整改结果。',step1:'明确标准',step2:'识别照片',step3:'复核整改'},
    {source:'合同、审查清单',deliverable:'条款复核清单',category:'企业法务',title:'定位合同里的关键条款',description:'从合同中提取交付、付款和责任约定，标出原文位置，交由法务逐项复核。',step1:'整理样本',step2:'提取条款',step3:'法务复核'},
    {source:'运行日志、工单',deliverable:'设备异常告警',category:'生产运维',title:'及时发现设备异常',description:'识别运行记录中的异常变化，提醒值班人员，保留现场排查和处置依据。',step1:'接入指标',step2:'配置告警',step3:'现场验证'},
    {source:'商品资料、规范',deliverable:'多渠道文案初稿',category:'品牌运营',title:'从商品资料生成营销文案',description:'结合品牌规范生成适合不同渠道的内容，交给运营人员审核后发布。',step1:'整理素材',step2:'生成文案',step3:'品牌审核'},
    {source:'门店要货单、商品清单',deliverable:'总部采购汇总表',category:'门店运营',title:'把门店要货汇成采购清单',description:'汇总各门店的要货记录，总部按商品生成采购清单，也能按门店和日期核对数量。',step1:'门店填报',step2:'总部汇总',step3:'核对数量'}
  ];
  const motion = window.matchMedia('(prefers-reduced-motion:reduce)');
  const graph = panel.querySelector('.g-spark');
  const curve = graph.querySelector('.g-chart-line');
  const tooltip = graph.querySelector('.g-probe b');
  const labels = [...panel.querySelectorAll('[data-g-label]')];
  const counters = [...panel.querySelectorAll('[data-g-number]')];
  const money = new Intl.NumberFormat('zh-CN', {style:'currency',currency:'CNY',currencyDisplay:'narrowSymbol'});
  const length = curve.getTotalLength();
  const samples = Array.from({length:151}, (_,i) => curve.getPointAtLength(length*i/150));
  const rotation = document.querySelector('.g-rotation');
  const interval = 8000;
  let paused = motion.matches;
  let remaining = interval;
  let deadline = 0;
  let timer = 0;
  let selected = 0;
  let frame = 0;
  let userPosition = null;
  let inView = false;
  let hasEntered = false;
  let finishCards = null;
  let probeStep = -1;
  function showProbe(ratio) {
    const point = samples.find(p => p.x >= ratio*250) || samples[samples.length-1];
    graph.style.setProperty('--probe-x', (point.x/250*100)+'%');
    graph.style.setProperty('--probe-y', (point.y/72*100)+'%');
    const index = Math.min(2,Math.floor(ratio*3));
    if (index === probeStep) return;
    probeStep = index;
    const label = cases[selected]['step'+(index+1)];
    tooltip.textContent = label;
    graph.setAttribute('aria-valuenow', index+1);
    graph.setAttribute('aria-valuetext', label);
  }
  function inspectAt(clientX) {
    const box = graph.getBoundingClientRect();
    userPosition = Math.max(.10,Math.min(.90,(clientX-box.left)/box.width));
    showProbe(userPosition);
  }
  graph.addEventListener('pointermove', event => {
    if (event.pointerType !== 'touch') inspectAt(event.clientX);
  });
  graph.addEventListener('pointerdown', event => inspectAt(event.clientX));
  graph.addEventListener('keydown', event => {
    const keys={ArrowLeft:Math.max(0,probeStep-1),ArrowRight:Math.min(2,probeStep+1),Home:0,End:2};
    if (!(event.key in keys)) return;
    event.preventDefault();
    userPosition = (keys[event.key]+.5)/3;
    showProbe(userPosition);
  });
  function cardMetrics() {
    if (selected === 0) return {
      labels:['供应商账单','核对流水','流水金额'],
      values:[2680,2600,2600],
      note:'待复核差额 '+money.format(80),
      format:number=>money.format(number)
    };
    const sources=cases[selected].source.split('、');
    return {
      labels:['业务资料','预期交付','交付计划'],
      values:[sources.length,1,3],
      note:sources.join('、'),
      format:(number,i)=>Math.round(number)+[' 类',' 项',' 个里程碑'][i]
    };
  }
  function playCards() {
    cancelAnimationFrame(frame);
    userPosition=null;
    probeStep=-1;
    const item=cardMetrics();
    labels.forEach((el,i)=>{el.textContent=item.labels[i]});
    panel.querySelector('.g-metric-note').textContent=item.note;
    const easeOut = n => 1-(1-n)**3;
    const paint = elapsed => {
      counters.forEach((el,i)=>{
        const start=i===2 ? 740 : 340;
        const t=Math.max(0,Math.min(1,(elapsed-start)/1860));
        const value=item.format(item.values[i]*easeOut(t),i);
        if (el.textContent!==value) el.textContent=value;
      });
      if (userPosition===null) {
        const scan=Math.max(0,Math.min(1,(elapsed-950)/2200));
        showProbe(.08+.30*easeOut(scan));
      }
    };
    if (motion.matches || !inView || document.hidden) {paint(Infinity);finishCards=null;return}
    finishCards = () => {
      cancelAnimationFrame(frame);
      paint(Infinity);
      finishCards = null;
    };
    const started=performance.now();
    paint(0);
    const tick=now=>{
      paint(now-started);
      if(now-started<3160) frame=requestAnimationFrame(tick);
      else finishCards=null;
    };
    frame=requestAnimationFrame(tick);
  }
  function select(index) {
    if (index===selected) return;
    selected=index;
    tabs.forEach((tab,i)=>{
      tab.setAttribute('aria-selected',String(index===i));
      tab.tabIndex=index===i ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby',tabs[index].id);
    fields.forEach(el=>{el.textContent=cases[index][el.dataset.gField]});
    feature.setAttribute('aria-label','梳理'+tabs[index].textContent+'需求');
    if (!motion.matches) {
      panel.classList.remove('g-changing');
      void feature.offsetWidth;
      panel.classList.add('g-changing');
    }
    playCards();
  }
  function scheduleRotation() {
    if (timer) {
      clearTimeout(timer);
      timer = 0;
      remaining = Math.max(0, deadline - performance.now());
    }
    if (paused || !inView || document.hidden) return;
    deadline = performance.now() + remaining;
    timer = setTimeout(() => {
      timer = 0;
      if (paused || !inView || document.hidden) return;
      select((selected + 1) % cases.length);
      remaining = interval;
      scheduleRotation();
    }, remaining);
  }
  function choose(index) {
    select(index);
    clearTimeout(timer);
    timer = 0;
    remaining = interval;
    scheduleRotation();
  }
  function setPaused(value) {
    paused = value;
    rotation.dataset.paused = String(value);
    rotation.querySelector('span').textContent = value ? '继续' : '暂停';
    rotation.setAttribute('aria-label', value ? '继续案例轮播' : '暂停案例轮播');
    scheduleRotation();
  }
  rotation.hidden = false;
  setPaused(paused);
  rotation.addEventListener('click', () => setPaused(!paused));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) finishCards?.();
    scheduleRotation();
  });
  tabs.forEach((tab,index) => {
    tab.addEventListener('click',()=>choose(index));
    tab.addEventListener('keydown',event => {
      const keys={ArrowLeft:(selected+tabs.length-1)%tabs.length,ArrowRight:(selected+1)%tabs.length,Home:0,End:tabs.length-1};
      if (!(event.key in keys)) return;
      event.preventDefault();
      choose(keys[event.key]);
      tabs[keys[event.key]].focus({preventScroll:true});
    });
  });
  feature.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('pola:prefill',{detail:{text:cases[selected].description}}));
  });
  function updateVisibility(visible) {
    if (visible === inView) return;
    inView=visible;
    if (visible && !hasEntered) {
      hasEntered = true;
      if (!motion.matches) panel.classList.add('g-play');
      playCards();
    } else if (!visible) {
      finishCards?.();
      panel.classList.remove('g-play','g-changing');
    }
    scheduleRotation();
  }
  if ('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(([entry])=>updateVisibility(entry.isIntersecting));
    observer.observe(panel);
  } else {
    updateVisibility(true);
  }
  motion.addEventListener('change',()=>{
    if (motion.matches) {
      setPaused(true);
      finishCards?.();
      panel.classList.remove('g-play','g-changing');
    }
  });
})();
