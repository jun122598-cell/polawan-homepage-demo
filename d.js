(() => {
  const header = document.querySelector('.mast');
  const menu = header.querySelector('.hamburger');
  function setMenu(open) {
    header.toggleAttribute('data-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
  }
  menu.addEventListener('click', () => setMenu(!header.hasAttribute('data-open')));
  header.querySelector('.site-nav').addEventListener('click', () => setMenu(false));
  document.addEventListener('click', event => {
    if (header.hasAttribute('data-open') && !header.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.hasAttribute('data-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  matchMedia('(min-width:901px)').addEventListener('change', event => {
    if (event.matches) setMenu(false);
  });
  const navLinks = [...header.querySelectorAll('.site-nav a')];
  const navSections = navLinks.map(link => document.querySelector(link.hash));
  function syncSection() {
    const line = header.offsetHeight + window.innerHeight * .3;
    const current = navSections.find(section => {
      const box = section.getBoundingClientRect();
      return box.top <= line && box.bottom > line;
    });
    navLinks.forEach((link, index) => {
      if (navSections[index] === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  const highlights = new IntersectionObserver(syncSection, {rootMargin: '-20% 0px -60% 0px'});
  navSections.forEach(section => highlights.observe(section));
  syncSection();

  const topics = [
    {label: 'PolaWan 企业 AI 服务网络', lines: ['把 AI 落进', '每一家企业。'], intro: ['连接 AI 工具、算力与专业团队。', '从需求诊断到验收交付，让 AI 真正用进业务。'],
      primary: ['发布企业需求', 'https://dev.polawan.com/agent'], secondary: ['查看企业需求', 'https://dev.polawan.com/demand']},
    {label: 'PolaWan 项目协作', lines: ['从业务目标，', '到项目交付。'], intro: ['先确认要做的事，再拆解任务、匹配团队。', '每个阶段都有交付物，企业按约定的标准验收。'],
      primary: ['查看交付流程', '#delivery'], secondary: ['体验需求诊断', '#diagnosis']},
    {label: 'PolaWan 业务现场', lines: ['走进企业的', '每一天。'], intro: ['从制造现场到仓储物流，看看业务如何运转。', '用一个真实案例，了解 AI 如何参与日常工作。'],
      primary: ['查看客户案例', '#cases'], secondary: ['探索业务场景', '#scenes']}
  ];
  const hero = document.querySelector('.d-hero');
  const panel = hero.querySelector('#hero-pane');
  const tabs = [...hero.querySelectorAll('.theme-tab')];
  const artwork = [...hero.querySelectorAll('.hero-art')];
  const label = hero.querySelector('[data-hero-label]');
  const lines = hero.querySelectorAll('[data-hero-line]');
  const description = hero.querySelector('[data-hero-desc]');
  const primary = hero.querySelector('[data-hero-primary]');
  const secondary = hero.querySelector('[data-hero-secondary]');
  const playback = hero.querySelector('.hero-playback');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const compactRail = matchMedia('(max-width:680px)');
  const dwell = 5000;
  const films = artwork.map(art => art.querySelector('video'));
  let active = 0;
  let stopped = reduced.matches;
  let visible = hero.getBoundingClientRect().top < innerHeight;
  let remaining = dwell;
  let startedAt = 0;
  let timer;
  function updateLink(link, [title, href]) {
    link.textContent = title;
    link.setAttribute('href', href);
    if (href.startsWith('#')) link.removeAttribute('target');
    else link.setAttribute('target', '_blank');
  }
  function updatePlayback() {
    const frozen = stopped || !visible || document.hidden;
    const now = performance.now();
    if (timer !== undefined) {
      remaining = Math.max(0, remaining - (now - startedAt));
      clearTimeout(timer);
      timer = undefined;
    }
    hero.dataset.paused = String(frozen);
    playback.dataset.stopped = String(stopped);
    const controlLabel = stopped ? '播放首页轮播' : '暂停首页轮播';
    playback.setAttribute('aria-label', controlLabel);
    playback.title = controlLabel;
    films.forEach((film, index) => {
      if (!film) return;
      if (index === active && !frozen) film.play().catch(() => {});
      else film.pause();
    });
    if (!frozen) {
      startedAt = now;
      timer = setTimeout(() => activate((active + 1) % topics.length), remaining);
    }
  }
  function activate(index) {
    if (active === index) return;
    clearTimeout(timer);
    timer = undefined;
    remaining = dwell;
    const topic = topics[index];
    active = index;
    label.textContent = topic.label;
    lines.forEach((line, position) => { line.textContent = topic.lines[position]; });
    description.replaceChildren(topic.intro[0], document.createElement('br'), topic.intro[1]);
    updateLink(primary, topic.primary);
    updateLink(secondary, topic.secondary);
    panel.setAttribute('aria-labelledby', tabs[index].id);
    artwork.forEach((art, position) => art.classList.toggle('is-shown', position === index));
    tabs.forEach((tab, position) => {
      tab.setAttribute('aria-selected', String(position === index));
      tab.tabIndex = position === index ? 0 : -1;
    });
    if (!reduced.matches) hero.querySelector('.hero-message').animate(
      [{opacity: .2, transform:'translateX(6px)'}, {opacity:1, transform:'translateX(0)'}],
      {duration:300, easing:'ease-out'}
    );
    updatePlayback();
  }
  function orientRail() {
    hero.querySelector('[role="tablist"]').setAttribute('aria-orientation', compactRail.matches ? 'horizontal' : 'vertical');
  }
  orientRail();
  compactRail.addEventListener('change', orientRail);
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(index));
    tab.addEventListener('keydown', event => {
      const next = (index+1) % tabs.length;
      const prior = (index+tabs.length-1) % tabs.length;
      const keys = compactRail.matches
        ? {Home:0, End:tabs.length-1, ArrowRight:next, ArrowLeft:prior}
        : {Home:0, End:tabs.length-1, ArrowDown:next, ArrowUp:prior};
      if (!(event.key in keys)) return;
      event.preventDefault();
      activate(keys[event.key]);
      tabs[keys[event.key]].focus();
    });
  });
  playback.addEventListener('click', () => {
    stopped = !stopped;
    updatePlayback();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(panel);
  document.addEventListener('visibilitychange', updatePlayback);
  reduced.addEventListener('change', event => {
    if (event.matches) stopped = true;
    updatePlayback();
  });
  updatePlayback();

  const form = document.getElementById('diagnosis-form');
  const input = document.getElementById('demand-input');
  const result = document.getElementById('d-draft-result');
  const message = document.getElementById('draft-message');
  const drafts = [
    [/对账|账单|库存|采购单/, '各取一份待核对的原始单据，标明能对应同一笔业务的字段。', '抽取已人工核对的样本，确认匹配规则、差异金额和人工复核方式。'],
    [/知识库|客服|文档|出处/, '选几份常用文档，附上同事最常问的问题和对应答案。', '检查答案能否追溯到原文，以及找不到依据时如何转给人工。'],
    [/巡检|门店照片|整改/, '准备一组巡检照片、检查标准和现有的整改记录。', '对照人工标注核实问题，并确认责任人能收到和关闭整改项。'],
    [/合同|法务|条款/, '准备已脱敏的合同样例、审核清单和历史修改记录。', '用已审合同核实风险提示的位置和依据，由法务确认最终意见。'],
    [/设备|预警|传感/, '提供设备运行记录、告警阈值和已确认的异常样本。', '在历史记录上回放预警，确认提醒对象与排查步骤。'],
    [/营销|内容初稿|品牌|发布文案/, '收集产品资料、品牌表达规范和几份已采用的内容样例。', '由运营对照事实、品牌口径与渠道规格审核初稿。']
  ];
  function showEditor(value, focus) {
    form.hidden = false;
    result.hidden = true;
    message.textContent = '';
    if (value !== undefined) {
      input.value = value;
      input.dispatchEvent(new Event('input', {bubbles: true}));
    }
    input.setCustomValidity('');
    if (focus) input.focus({preventScroll:true});
  }
  document.addEventListener('polawan:scene-demand', event => {
    if (typeof event.detail?.prompt === 'string') showEditor(event.detail.prompt, true);
  });
  document.getElementById('draft-edit').addEventListener('click', () => showEditor(undefined, true));
  input.addEventListener('input', () => input.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const goal = input.value.trim();
    if (!goal) {
      input.setCustomValidity('请写下想解决的业务问题。');
      input.reportValidity();
      return;
    }
    const match = drafts.find(([pattern]) => pattern.test(goal));
    document.getElementById('draft-goal').textContent = goal;
    document.getElementById('draft-stage').textContent = new FormData(form).get('stage');
    document.getElementById('draft-material').textContent = match?.[1] ?? '准备一个实际工作样例，标明当前由谁处理、使用哪些资料，以及处理后的结果。';
    document.getElementById('draft-check').textContent = match?.[2] ?? '约定一项可核对的交付结果，确定验收样本和负责确认的人。';
    form.hidden = true;
    result.hidden = false;
    result.querySelector('h3').focus({preventScroll:true});
  });
  document.getElementById('draft-copy').addEventListener('click', async () => {
    const text = [...result.querySelectorAll('dt,dd')].map(node => node.textContent).join('\n');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard fallback');
      await navigator.clipboard.writeText(text);
      message.textContent = '已复制草案。';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(result.querySelector('dl'));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      if (document.execCommand('copy')) {
        selection.removeAllRanges();
        message.textContent = '已复制草案。';
      } else message.textContent = '已选中草案，可使用系统复制。';
    }
  });
})();
