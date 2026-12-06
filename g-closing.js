(() => {
  const publish = document.getElementById('publish');
  if (!publish) return;
  const form = publish.querySelector('form');
  const input = form.elements.brief;
  const error = form.querySelector('[role="alert"]');
  const result = publish.querySelector('.gc-result');
  form.noValidate = true;
  const resultTitle = result.querySelector('h3');
  const status = result.querySelector('[role="status"]');
  const edit = result.querySelector('[data-gc-edit]');
  const copy = result.querySelector('[data-gc-copy]');
  const limit = input.maxLength;
  const draftKey = 'polawan-v7-business-brief';
  const guides = [
    [/对账|库存|单据|采购|入库/, '数据对账', '哪些单据可以关联？遇到数量或金额差异时，由谁复核？'],
    [/知识库|客服|文档|检索/, '知识库客服', '需要检索哪些资料？谁可以查看？回答应怎样标明出处？'],
    [/巡检|整改/, '门店巡检', '现场按哪些标准检查？谁负责复核照片和确认整改结果？'],
    [/合同|法务|条款/, '合同审查', '需要优先复核哪些条款？如何标明原文并记录法务意见？'],
    [/设备|温度|预警/, '设备预警', '有哪些运行记录和告警标准？异常应当通知谁？'],
    [/渠道|营销|文案|推广|品牌/, '营销内容', '使用哪些品牌资料？要交付哪些渠道的内容，由谁审核？']
  ];
  function sync() {
    error.textContent = '';
    input.removeAttribute('aria-invalid');
    try { sessionStorage.setItem(draftKey, input.value); } catch { /* Storage is optional offline. */ }
  }
  try { input.value = sessionStorage.getItem(draftKey) || ''; } catch { /* Private browsing may disable storage. */ }
  sync();
  input.addEventListener('input', sync);

  function editor() {
    result.hidden = true;
    form.hidden = false;
    status.textContent = '';
  }
  window.addEventListener('pola:prefill', event => {
    if (typeof event.detail?.text !== 'string') return;
    editor();
    input.value = event.detail.text.slice(0, limit);
    sync();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = input.value.trim();
    if (Array.from(value).length < 8) {
      error.textContent = '请用至少 8 个字描述业务问题。';
      input.setAttribute('aria-invalid', 'true');
      input.focus({preventScroll:true});
      return;
    }
    const match = guides.find(([pattern]) => pattern.test(value));
    resultTitle.textContent = (match?.[1] || '企业业务需求') + ' · 需求草案';
    result.querySelector('[data-gc-description]').textContent = value;
    result.querySelector('[data-gc-questions]').textContent = match?.[2] || '谁会使用？目前怎样处理？可以用什么结果验证改善？';
    form.hidden = true;
    result.hidden = false;
    resultTitle.focus({preventScroll:true});
  });
  edit.addEventListener('click', () => {
    editor();
    input.focus({preventScroll:true});
  });
  copy.addEventListener('click', async () => {
    const contents = result.querySelector('.gc-result-copy');
    const brief = contents.innerText.trim();
    let copied = false;
    try {
      await navigator.clipboard.writeText(brief);
      copied = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(contents);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try { copied = document.execCommand('copy'); } catch { /* Leave selectable text available. */ }
      if (copied) selection.removeAllRanges();
    }
    status.textContent = copied ? '需求草案已复制。' : '草案已选中，可使用系统复制操作。';
  });

  const partner = document.querySelector('.gc-partners');
  const workspace = partner.querySelector('.gc-workspace-stage');
  const deskLinks = [...partner.querySelectorAll('[data-gc-desk]')];
  const steps = [...partner.querySelectorAll('.gc-step')];
  const pages = [...partner.querySelectorAll('[data-gc-page]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer;
  let visible = false;
  let manual = false;

  function schedule() {
    clearTimeout(timer);
    steps[current].classList.remove('gc-timed');
    if (manual || !visible || reduced.matches || document.hidden || current === steps.length - 1) return;
    steps[current].classList.add('gc-timed');
    timer = setTimeout(() => showStep(current + 1), 5600);
  }

  function showStep(index) {
    current = index;
    steps.forEach((step, i) => {
      const selected = i === index;
      step.classList.toggle('is-current', selected);
      step.classList.remove('gc-timed');
      step.querySelector('button').setAttribute('aria-expanded', String(selected));
      step.querySelector('.gc-step-body').hidden = !selected;
      pages[i].hidden = !selected;
      deskLinks[i].setAttribute('aria-pressed', String(selected));
    });
    schedule();
  }

  function manualStep() {
    manual = true;
    schedule();
  }

  steps.forEach((step, index) => {
    const button = step.querySelector('button');
    button.addEventListener('click', () => {
      manualStep();
      showStep(index);
    });
    button.addEventListener('keydown', event => {
      const next = {ArrowDown:(index + 1) % steps.length, ArrowUp:(index + steps.length - 1) % steps.length, Home:0, End:steps.length - 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      manualStep();
      showStep(next);
      steps[next].querySelector('button').focus();
    });
  });
  deskLinks.forEach((link, index) => link.addEventListener('click', () => {
    manualStep();
    showStep(index);
  }));
  partner.addEventListener('focusin', manualStep, {once:true});
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, {threshold:.35});
    observer.observe(partner);
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('gc-visible');
        reveal.unobserve(entry.target);
      }
    }, {threshold:.15});
    [workspace, document.querySelector('.gc-faq'), publish.querySelector('.gc-publish-grid'), document.querySelector('.gc-footer-grid')].forEach(el => reveal.observe(el));
  }
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);

  const questions = document.querySelectorAll('.gc-questions details');
  questions.forEach(item => item.addEventListener('toggle', () => {
    if (item.open) questions.forEach(other => {
      if (other !== item) other.open = false;
    });
  }));
})();
