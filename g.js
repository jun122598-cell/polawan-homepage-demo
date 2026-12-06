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
    {source:'商品资料、规范',deliverable:'多渠道文案初稿',category:'品牌运营',title:'从商品资料生成营销文案',description:'结合品牌规范生成适合不同渠道的内容，交给运营人员审核后发布。',step1:'整理素材',step2:'生成文案',step3:'品牌审核'}
  ];
  const motion = window.matchMedia('(prefers-reduced-motion:reduce)');
  let selected = 0;
  function select(index) {
    if (index === selected) return;
    selected = index;
    tabs.forEach((tab,i) => {
      tab.setAttribute('aria-selected', String(index===i));
      tab.tabIndex = index===i ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby',tabs[index].id);
    const entry = cases[index];
    fields.forEach(el => {el.textContent = entry[el.dataset.gField]});
    feature.setAttribute('aria-label','梳理'+tabs[index].textContent+'需求');
    if (motion.matches || !feature.animate) return;
    [feature.querySelector('h2'),feature.querySelector('.g-feature-bottom'),panel.querySelector('.g-chart-steps')].forEach(el => {
      el.animate([{opacity:.4,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:250,easing:'ease-out'});
    });
  }
  tabs.forEach((tab,index) => {
    tab.addEventListener('click',()=>select(index));
    tab.addEventListener('keydown',event => {
      const keys={ArrowLeft:(index+tabs.length-1)%tabs.length,ArrowRight:(index+1)%tabs.length,Home:0,End:tabs.length-1};
      if (!(event.key in keys)) return;
      event.preventDefault();
      select(keys[event.key]);
      tabs[keys[event.key]].focus({preventScroll:true});
    });
  });
  feature.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('pola:prefill',{detail:{text:cases[selected].description}}));
  });
  if (!motion.matches && 'IntersectionObserver' in window) {
    const value=document.querySelector('.g-figure b');
    const observer=new IntersectionObserver(([entry])=>{
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start=performance.now()+350;
      const tick=now=>{
        const t=motion.matches?1:Math.min(1,Math.max(0,(now-start)/1550));
        value.textContent=String(Math.round(3*t)).padStart(2,'0');
        if (t<1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },{threshold:.2});
    observer.observe(value);
  }
})();
