const examples = [
  ['数据对账', '每天要核对多个门店的库存和订单，能不能自动找出差异？'],
  ['知识库客服', '公司的文档太多，能不能快速给出带出处的答案？'],
  ['门店巡检', '门店巡检照片越来越多，能不能自动整理问题并跟进整改？'],
  ['合同审查', '合同积压了，能不能先找出风险条款，再交给法务复核？'],
  ['设备预警', '设备记录里出现异常，能不能及时提醒并提供排查依据？'],
  ['营销内容', '根据品牌资料，能不能先生成内容初稿，再由运营审核发布？'],
];

// The animated question is decorative. Only an explicit "use" action fills the field.
export function initDemandComposer({root, reduce, getPaused = () => false, onReset = () => {}}) {
  if (!root) return {sync() {}};
  const find = selector => root.querySelector(selector);
  const input = find('#demand-input');
  const form = find('#diagnosis-form');
  const shell = find('.composer-shell');
  const wrap = find('.composer-input-wrap');
  const overlay = find('[data-example-overlay]');
  const prefix = find('[data-example-prefix]');
  const tail = find('[data-example-tail]');
  const category = find('[data-example-category]');
  const use = find('[data-example-use]');
  const next = find('[data-example-next]');
  const pause = find('[data-example-pause]');
  const toggle = find('[data-example-toggle]');
  const menu = find('#composer-examples');
  const count = find('[data-composer-count]');
  const send = find('.composer-send');
  if (!input || !form || !shell || !overlay || !prefix || !tail) return {sync() {}};

  const placeholder = input.getAttribute('placeholder') || '输入你的业务问题…';
  const isReduced = () => Boolean(reduce?.matches);
  let index = 0;
  let length = isReduced() ? examples[0][1].length : 6;
  let phase = isReduced() ? 'holding' : 'typing';
  let locallyPaused = false;
  let remaining = 80;
  let deadline = 0;
  let timer = null;
  const bounds = root.getBoundingClientRect();
  let visible = bounds.bottom > 0 && bounds.top < window.innerHeight;

  function stopTimer() {
    if (timer === null) return;
    clearTimeout(timer);
    timer = null;
    remaining = Math.max(0, deadline - performance.now());
  }

  function renderExample() {
    const [label, question] = examples[index];
    const characters = Array.from(question);
    const split = Math.max(0, length - 6);
    prefix.textContent = characters.slice(0, split).join('');
    tail.replaceChildren(...characters.slice(split, length).map((character, offset) => {
      const letter = document.createElement('span');
      letter.textContent = character;
      letter.style.animationDelay = `${-(length - split - offset - 1) * 75}ms`;
      return letter;
    }));
    overlay.dataset.phase = phase;
    root.dataset.exampleIndex = String(index);
    if (category) category.textContent = label;
    if (use) use.setAttribute('aria-label', `使用问题：${question}`);
    for (const button of root.querySelectorAll('[data-example-choice]')) {
      button.dataset.selected = String(Number(button.dataset.exampleChoice) === index);
    }
  }

  function resizeInput() {
    // scrollHeight includes padding; the compositor CSS uses border-box sizing.
    if (form.hidden || !input.getClientRects().length) return;
    input.style.height = 'auto';
    const height = Math.max(44, input.scrollHeight);
    input.style.height = `${Math.min(240, height)}px`;
    input.style.overflowY = height > 240 ? 'auto' : 'hidden';
  }

  function canRun() {
    return !overlay.hidden && visible && !document.hidden && !isReduced()
      && !locallyPaused && !getPaused() && (!menu || menu.hidden);
  }

  function schedule() {
    if (timer !== null || !canRun()) return;
    deadline = performance.now() + remaining;
    timer = setTimeout(tick, remaining);
  }

  function tick() {
    timer = null;
    if (!canRun()) return;
    const total = Array.from(examples[index][1]).length;
    if (phase === 'typing') {
      length = Math.min(total, length + 1);
      if (length === total) {
        phase = 'holding';
        remaining = 2200;
      } else {
        remaining = /[，？。]/u.test(examples[index][1][length - 1]) ? 160 : 75;
      }
    } else if (phase === 'holding') {
      phase = 'fading';
      remaining = 220;
    } else {
      index = (index + 1) % examples.length;
      length = 6;
      phase = 'typing';
      remaining = 150;
    }
    renderExample();
    schedule();
  }

  function sync() {
    const focused = document.activeElement === input;
    const hasValue = input.value.length > 0;
    const showExample = !hasValue && !focused && !form.hidden;
    overlay.hidden = !showExample;
    input.placeholder = showExample ? '' : placeholder;
    shell.dataset.exampleVisible = String(showExample);
    shell.dataset.hasValue = String(hasValue);
    shell.dataset.inputFocused = String(focused);
    if (count) {
      count.hidden = !hasValue;
      count.textContent = `${input.value.length} / ${input.maxLength > 0 ? input.maxLength : 600}`;
    }
    const busy = send?.getAttribute('aria-busy') === 'true';
    if (send) send.disabled = !input.value.trim() || busy;
    if (use) use.disabled = busy;
    for (const button of root.querySelectorAll('[data-example-choice]')) button.disabled = busy;
    if (pause) {
      const globalPaused = getPaused();
      pause.disabled = isReduced() || globalPaused;
      pause.setAttribute('aria-pressed', String(locallyPaused || globalPaused || isReduced()));
      pause.textContent = isReduced() ? '静态展示' : globalPaused ? '动效已暂停' : locallyPaused ? '继续展示' : '暂停展示';
      pause.setAttribute('aria-label', isReduced() ? '已按系统设置减少动态效果' : globalPaused ? '全局动态效果已暂停' : locallyPaused ? '继续问题展示' : '暂停问题展示');
    }
    resizeInput();
    const running = canRun();
    if (running) schedule();
    else {
      stopTimer();
      // Pausing a fading question should leave a readable complete example.
      if (showExample && phase === 'fading') {
        length = Array.from(examples[index][1]).length;
        phase = 'holding';
        remaining = 2200;
        renderExample();
      }
    }
    shell.dataset.exampleRunning = String(running);
  }

  function setExample(value) {
    stopTimer();
    index = ((value % examples.length) + examples.length) % examples.length;
    length = isReduced() || locallyPaused || getPaused() ? Array.from(examples[index][1]).length : 6;
    phase = length === Array.from(examples[index][1]).length ? 'holding' : 'typing';
    remaining = phase === 'holding' ? 2200 : 80;
    renderExample();
    sync();
  }

  function setMenu(open, returnFocus = false) {
    if (!menu || !toggle) return;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (returnFocus) toggle.focus({preventScroll: true});
    sync();
  }

  function applyExample(value) {
    if (send?.getAttribute('aria-busy') === 'true') return;
    setMenu(false);
    onReset();
    setExample(value);
    input.value = examples[index][1];
    input.dispatchEvent(new Event('input', {bubbles: true}));
    input.focus({preventScroll: true});
    sync();
  }

  input.addEventListener('focus', sync);
  input.addEventListener('blur', sync);
  input.addEventListener('input', sync);
  input.addEventListener('change', sync);
  // Native form reset updates values after the reset event has been dispatched.
  form.addEventListener('reset', () => queueMicrotask(sync));
  use?.addEventListener('click', () => applyExample(index));
  next?.addEventListener('click', () => setExample(index + 1));
  pause?.addEventListener('click', () => {
    if (isReduced() || getPaused()) return;
    locallyPaused = !locallyPaused;
    sync();
  });
  toggle?.addEventListener('click', () => setMenu(menu.hidden));
  for (const button of root.querySelectorAll('[data-example-choice]')) {
    button.addEventListener('click', () => {
      const choice = Number(button.dataset.exampleChoice);
      if (Number.isInteger(choice) && choice >= 0 && choice < examples.length) applyExample(choice);
    });
  }
  document.addEventListener('pointerdown', event => {
    if (menu && !menu.hidden && !menu.contains(event.target) && !toggle?.contains(event.target)) setMenu(false);
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu && !menu.hidden) {
      event.preventDefault();
      setMenu(false, true);
    }
  });
  document.addEventListener('visibilitychange', sync);
  reduce?.addEventListener('change', () => {
    stopTimer();
    if (isReduced()) {
      index = 0;
      length = Array.from(examples[0][1]).length;
      phase = 'holding';
      remaining = 2200;
      renderExample();
    }
    sync();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      sync();
    }, {threshold: 0}).observe(root);
  }
  if ('ResizeObserver' in window && wrap) {
    let width = 0;
    new ResizeObserver(entries => {
      const nextWidth = entries[0].contentRect.width;
      if (Math.abs(nextWidth - width) < 0.5) return;
      width = nextWidth;
      resizeInput();
    }).observe(wrap);
  } else {
    window.addEventListener('resize', resizeInput);
  }
  new MutationObserver(sync).observe(form, {attributes: true, attributeFilter: ['hidden']});
  renderExample();
  sync();
  return {sync};
}
