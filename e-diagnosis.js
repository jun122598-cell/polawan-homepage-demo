(() => {
// The animated heading and question input use the shared PolaWan composer behavior.
const examples = [
  ['数据对账', '每天要核对多个门店的库存和订单，能不能自动找出差异？'],
  ['知识库客服', '公司的文档太多，能不能快速给出带出处的答案？'],
  ['门店巡检', '门店巡检照片越来越多，能不能自动整理问题并跟进整改？'],
  ['合同审查', '合同积压了，能不能先找出风险条款，再交给法务复核？'],
  ['设备预警', '设备记录里出现异常，能不能及时提醒并提供排查依据？'],
  ['营销内容', '根据品牌资料，能不能先生成内容初稿，再由运营审核发布？'],
];

// The animated question is decorative. Only an explicit "use" action fills the field.
function initDemandComposer({root, reduce, getPaused = () => false, onReset = () => {}}) {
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
      && !getPaused() && (!menu || menu.hidden);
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
    length = isReduced() || getPaused() ? Array.from(examples[index][1]).length : 6;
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

// Color moves through the heading; its text and layout remain fixed.
function initExperienceTitle({root, reduce, getPaused = () => false}) {
  const title = root?.querySelector('#experience-title');
  if (!title) return {sync() {}};
  if (!title.dataset.titlePrepared) {
    const label = title.innerText.replace(/\s+/g, '');
    let index = 0;
    for (const node of [...title.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const fragment = document.createDocumentFragment();
      for (const character of Array.from(node.textContent)) {
        const letter = document.createElement('span');
        letter.className = 'experience-title-letter';
        letter.textContent = character;
        letter.setAttribute('aria-hidden', 'true');
        letter.style.setProperty('--letter-delay', `${index++ * .12}s`);
        fragment.append(letter);
      }
      node.replaceWith(fragment);
    }
    title.setAttribute('aria-label', label);
    title.dataset.titlePrepared = 'true';
  }
  const rect = root.getBoundingClientRect();
  let visible = rect.bottom > 0 && rect.top < innerHeight;
  const sync = () => {
    title.dataset.titleMotion = visible && !document.hidden && !reduce?.matches && !getPaused() ? 'running' : 'paused';
  };
  new IntersectionObserver(entries => {visible = entries[0].isIntersecting;sync();}, {threshold: .05}).observe(root);
  document.addEventListener('visibilitychange', sync);
  reduce?.addEventListener('change', sync);
  sync();
  return {sync};
}

const root = document.getElementById('experience');
if (!root) return;
const form = root.querySelector('#diagnosis-form');
const input = form.querySelector('#demand-input');
const error = form.querySelector('#input-error');
const output = root.querySelector('#diagnosis-result');
const resultTitle = output.querySelector('.result-title');
const status = output.querySelector('.result-status');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const draftKey = 'polawan-enterprise-brief';
const stageKey = 'polawan-enterprise-stage';

function saveDraft() {
  try {
    sessionStorage.setItem(draftKey, input.value);
    sessionStorage.setItem(stageKey, form.elements.stage.value);
  } catch { /* The form also works when browser storage is unavailable. */ }
}
try {
  input.value = sessionStorage.getItem(draftKey) || '';
  const previousStage = sessionStorage.getItem(stageKey);
  if (Array.from(form.elements.stage).some(option => option.value === previousStage)) {
    form.elements.stage.value = previousStage;
  }
} catch { /* Offline browsers may disable storage for local files. */ }

function showEditor() {
  form.hidden = false;
  output.hidden = true;
  error.textContent = '';
  input.removeAttribute('aria-invalid');
  status.textContent = '';
}
const composer = initDemandComposer({root, reduce, onReset: showEditor});
initExperienceTitle({root, reduce});
input.addEventListener('input', () => {
  error.textContent = '';
  input.removeAttribute('aria-invalid');
  saveDraft();
});
form.addEventListener('change', saveDraft);
window.addEventListener('pola:prefill', event => {
  if (typeof event.detail?.text !== 'string') return;
  showEditor();
  input.value = event.detail.text;
  input.dispatchEvent(new Event('input', {bubbles:true}));
});
output.querySelector('#edit-demand').addEventListener('click', () => {
  showEditor();
  input.focus({preventScroll:true});
  composer.sync();
});

const directions = [
  [/采购单|供应商账单|入库单|对账|库存|订单/, '数据对账', '哪些单据可以关联？数量或金额有差异时由谁复核？'],
  [/文档|知识库|知识检索|出处的答案/, '知识库客服', '资料存在哪里？谁可以访问？回答需要怎样标明出处？'],
  [/门店|巡检|整改/, '门店巡检', '现场按照哪些标准检查？谁负责确认问题和复查整改结果？'],
  [/合同|法务|条款/, '合同审查', '需要优先复核哪些条款？怎样标明原文和记录法务意见？'],
  [/设备|值班|温度|预警/, '设备预警', '有哪些设备记录和异常标准？提醒应发给谁？'],
  [/新品|渠道|营销|文案|推广/, '营销内容', '有哪些产品资料和品牌规范？哪些渠道需要文案，由谁审核？']
];
let briefText = '';
form.addEventListener('submit', event => {
  event.preventDefault();
  const value = input.value.trim();
  if (Array.from(value).length < 8) {
    error.textContent = '请描述至少 8 个字，说明现在的工作和想改善的问题。';
    input.setAttribute('aria-invalid', 'true');
    input.focus({preventScroll:true});
    return;
  }
  saveDraft();
  const direction = directions.find(([match]) => match.test(value));
  const title = direction?.[1] || '企业业务需求';
  const questions = direction?.[2] || '谁会使用？目前怎样处理？用什么具体结果判断改善？';
  const stage = form.elements.stage.value;
  resultTitle.textContent = title;
  output.querySelector('.result-brief').textContent = value;
  output.querySelector('.result-stage').textContent = stage;
  output.querySelector('.result-questions').textContent = questions;
  briefText = [title, value, '当前阶段：' + stage, '待确认事项：' + questions,
    '第一份交付物：业务流程、资料清单与可验收目标。'].join('\n');
  form.hidden = true;
  output.hidden = false;
  status.textContent = '';
  resultTitle.focus({preventScroll:true});
  composer.sync();
});
output.querySelector('[data-copy-brief]').addEventListener('click', async () => {
  let copied = false;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(briefText);
      copied = true;
    } catch { /* In local previews use the browser's selection-based copy. */ }
  }
  if (!copied) {
    const field = document.createElement('textarea');
    field.setAttribute('aria-label', '可复制的需求草案');
    field.value = briefText;
    field.style.cssText = 'position:fixed;left:0;top:0;opacity:0;pointer-events:none';
    output.appendChild(field);
    field.focus({preventScroll:true});
    field.select();
    try { copied = document.execCommand('copy'); } catch {}
    field.remove();
    output.querySelector('[data-copy-brief]').focus({preventScroll:true});
    if (!copied) {
      const range = document.createRange();
      range.setStartBefore(resultTitle);
      range.setEndAfter(output.querySelector('.result-list'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }
  status.textContent = copied ? '需求草案已复制，可前往平台继续。' : '需求草案已选中，请复制后前往平台。';
});
})();
