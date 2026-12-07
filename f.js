(() => {
  const header = document.querySelector('.f-header');
  const menu = document.querySelector('.f-menu');
  const toggle = document.querySelector('.f-menu-toggle');
  const setMenu = open => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    menu.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  header.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width:901px)').addEventListener('change', () => setMenu(false));
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const sections = [...document.querySelectorAll('main > section[id], footer[id]')];
  let scheduled = false;
  const syncHeader = () => {
    scheduled = false;
    header.classList.toggle('is-scrolled', window.scrollY > 2);
    let activeId = '';
    const anchorLine = header.offsetHeight + 65;
    for (const section of sections) {
      if (section.getBoundingClientRect().top > anchorLine) break;
      activeId = section.id;
    }
    if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) activeId = 'help';
    links.forEach(link => {
      if (link.hash === '#' + activeId) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const requestHeader = () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(syncHeader);
    }
  };
  window.addEventListener('scroll', requestHeader, {passive: true});
  syncHeader();

  const stage = document.querySelector('.f-stage');
  const panel = document.getElementById('f-case-view');
  const tabs = [...document.querySelectorAll('.f-cases [role=tab]')];
  const fields = [...panel.querySelectorAll('[data-case]')];
  const first = Object.fromEntries(fields.map(el => [el.dataset.case, el.textContent]));
  const cases = [
    first,
    {category:'企业知识管理', title:'客服知识库', request:'客服回答退换货问题时，希望能快速找到有出处的答案。', sourceA:'售后制度',useA:'核对退换条件',sourceB:'客服工单',useB:'整理常见问法',diagnosis:'梳理高频问题与资料来源',team:'匹配知识检索与客服团队',check:'抽查答复及引用出处',plan:'资料整理、检索接入、答复验证'},
    {category:'连锁运营',title:'门店巡检复核',request:'希望按门店汇总巡检照片，提前标出需要复核的问题。',sourceA:'巡检照片',useA:'核对现场情况',sourceB:'检查清单',useB:'确认巡检标准',diagnosis:'明确检查项目与判定条件',team:'匹配图像识别服务团队',check:'核对问题照片和整改记录',plan:'标准梳理、图片识别、门店试点'},
    {category:'法务合规',title:'合同条款审查',request:'在签约前定位交付和责任条款，交给法务逐项复核。',sourceA:'合同原文',useA:'定位约定条款',sourceB:'审查清单',useB:'标记待核事项',diagnosis:'明确需核对的合同类型',team:'匹配文档处理服务团队',check:'核查提示对应的原文条款',plan:'样本标注、规则配置、法务复核'},
    {category:'生产运维',title:'设备异常预警',request:'设备记录出现异常时，提醒值班人员并给出排查依据。',sourceA:'运行记录',useA:'定位异常时段',sourceB:'工单记录',useB:'核对处置结果',diagnosis:'梳理告警阈值与处置流程',team:'匹配设备数据服务团队',check:'复核异常样本与告警记录',plan:'指标接入、阈值配置、现场验证'},
    {category:'品牌运营',title:'多渠道营销内容',request:'希望把商品资料整理成不同渠道的文案，交由运营审核。',sourceA:'商品资料',useA:'提取产品卖点',sourceB:'品牌规范',useB:'核对渠道表达',diagnosis:'明确发布渠道与审核标准',team:'匹配品牌内容服务团队',check:'运营按品牌规范审核初稿',plan:'素材整理、文案生成、渠道审核'}
  ];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rotation = stage.querySelector('.f-rotation');
  const interval = 8000;
  let remaining = interval;
  let deadline = 0;
  let timer = 0;
  let visible = false;
  let paused = motion.matches;
  let selected = 0;
  const showCase = index => {
    if (index === selected) return;
    const entry = cases[index];
    selected = index;
    stage.classList.remove('is-playing');
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    fields.forEach(el => { el.textContent = entry[el.dataset.case]; });
    panel.querySelectorAll('.f-paperbody,.f-ticket,.f-case-result').forEach((node,i) => {
      window.polaTextRise?.(node, i * 75, 8);
    });
  };
  function stopClock() {
    if (!timer) return;
    clearTimeout(timer);
    timer = 0;
    remaining = Math.max(0, deadline - performance.now());
  }
  function startClock() {
    if (timer || paused || !visible || document.hidden) return;
    deadline = performance.now() + remaining;
    timer = setTimeout(() => {
      timer = 0;
      if (paused || !visible || document.hidden) return;
      showCase((selected + 1) % tabs.length);
      remaining = interval;
      startClock();
    }, remaining);
  }
  function choose(index) {
    stopClock();
    showCase(index);
    remaining = interval;
    startClock();
  }
  function setPaused(value) {
    paused = value;
    rotation.textContent = paused ? '继续' : '暂停';
    rotation.setAttribute('aria-label', paused ? '继续案例轮播' : '暂停案例轮播');
    if (paused) stopClock();
    else startClock();
  }
  rotation.hidden = false;
  setPaused(paused);
  rotation.addEventListener('click', () => setPaused(!paused));
  motion.addEventListener('change', () => { if (motion.matches) setPaused(true); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopClock();
    else startClock();
  });
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => choose(index));
    tab.addEventListener('keydown', event => {
      const target = {ArrowRight:(selected + 1) % tabs.length,ArrowLeft:(selected + tabs.length - 1) % tabs.length,Home:0,End:tabs.length - 1}[event.key];
      if (target === undefined) return;
      event.preventDefault();
      choose(target);
      tabs[target].focus({preventScroll:true});
    });
  });
  document.querySelector('.f-case-action').addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('pola:prefill', {detail:{text:cases[selected].request}}));
  });
  const play = () => {
    if (motion.matches) return;
    stage.classList.add('is-playing');
    const number = stage.querySelector('.f-number b');
    const start = performance.now() + (innerWidth > 760 ? 2460 : 0);
    const tick = now => {
      if (!stage.classList.contains('is-playing') || motion.matches) {
        number.textContent = '03';
        return;
      }
      const t = Math.min(1,Math.max(0,(now - start) / 1000));
      number.textContent = String(Math.round((1 - (1 - t) ** 3) * 3)).padStart(2,'0');
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    let entered = false;
    const observer = new IntersectionObserver(entries => {
      const entry = entries[entries.length - 1];
      visible = entry.isIntersecting && entry.intersectionRatio >= .13;
      if (!visible) { stopClock(); return; }
      if (!entered) { entered = true; play(); }
      startClock();
    }, {threshold:.13});
    observer.observe(stage);
  } else {
    visible = true;
    play();
    startClock();
  }
})();
