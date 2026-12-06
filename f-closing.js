(() => {
  const publish = document.getElementById('publish');
  if (!publish) return;
  const form = publish.querySelector('form');
  const input = form.elements.brief;
  const error = form.querySelector('[role="alert"]');
  const result = publish.querySelector('.fc-result');
  const resultTitle = result.querySelector('h3');
  const status = result.querySelector('[role="status"]');
  const edit = result.querySelector('[data-fc-edit]');
  const copy = result.querySelector('[data-fc-copy]');
  const limit = input.maxLength;
  const count = form.querySelector('output');
  const draftKey = 'polawan-v6-business-brief';
  const guides = [
    [/对账|库存|单据|采购|入库/, '数据对账', '哪些单据可以关联？遇到数量或金额差异时，由谁复核？'],
    [/知识库|客服|文档|检索/, '知识库客服', '需要检索哪些资料？谁可以查看？回答应怎样标明出处？'],
    [/巡检|整改/, '门店巡检', '现场按哪些标准检查？谁负责复核照片和确认整改结果？'],
    [/合同|法务|条款/, '合同审查', '需要优先复核哪些条款？如何标明原文并记录法务意见？'],
    [/设备|温度|预警/, '设备预警', '有哪些运行记录和告警标准？异常应当通知谁？'],
    [/渠道|营销|文案|推广|品牌/, '营销内容', '使用哪些品牌资料？要交付哪些渠道的内容，由谁审核？']
  ];
  function sync() {
    count.value = input.value.length + ' / ' + limit;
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
    result.querySelector('[data-fc-description]').textContent = value;
    result.querySelector('[data-fc-questions]').textContent = match?.[2] || '谁会使用？目前怎样处理？可以用什么结果验证改善？';
    form.hidden = true;
    result.hidden = false;
    resultTitle.focus({preventScroll:true});
  });
  edit.addEventListener('click', () => {
    editor();
    input.focus({preventScroll:true});
  });
  copy.addEventListener('click', async () => {
    const contents = result.querySelector('.fc-result-copy');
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
  const slider = document.getElementById('fc-compare-range');
  const compare = slider.closest('.fc-compare');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const caption = document.getElementById('fc-compare-desc');
  const verdict = document.createElement('span');
  verdict.className = 'ft-verdict';
  verdict.textContent = caption.firstChild.textContent;
  caption.replaceChild(verdict, caption.firstChild);
  const splitButtons = [...document.querySelectorAll('[data-fc-split]')];
  let manual = false;
  let frame = 0;
  function compareAt(value, message = '拖动对比') {
    slider.value = value;
    compare.style.setProperty('--fc-split', value + '%');
    slider.setAttribute('aria-valuetext', '合作前占 ' + value + '%，合作后占 ' + (100 - value) + '%');
    splitButtons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.fcSplit) === Number(value))));
    if (verdict.textContent !== message) {
      verdict.textContent = message;
      window.polaTextRise?.(verdict, 0, 8);
    }
  }
  function useManual() {
    manual = true;
    compare.classList.remove('ft-split-story');
  }
  function syncSplit() {
    frame = 0;
    compare.classList.toggle('ft-split-story', !manual && !reduced.matches);
    if (manual || reduced.matches) return;
    const q = (innerHeight - compare.getBoundingClientRect().top) / (innerHeight * .9);
    const position = q < .55 ? 89 : q < .95 ? 50 : 11;
    if (Number(slider.value) === position) return;
    compareAt(position, position === 89 ? '合作前 · 逐店核对' : position === 11 ? '合作后 · 按商品汇总' : '拖动对比');
  }
  const requestSplit = () => {if (!frame) frame = requestAnimationFrame(syncSplit);};
  slider.addEventListener('pointerdown', useManual);
  slider.addEventListener('input', () => {useManual(); compareAt(slider.value);});
  splitButtons.forEach(button => button.addEventListener('click', () => {
    useManual();
    const before = button.dataset.fcSplit === '100';
    compareAt(button.dataset.fcSplit, before ? '合作前 · 逐店核对' : '合作后 · 按商品汇总');
  }));
  window.addEventListener('scroll', requestSplit, {passive:true});
  window.addEventListener('resize', requestSplit, {passive:true});
  reduced.addEventListener('change', requestSplit);
  compareAt(slider.value);
  syncSplit();
  const invite = document.querySelector('.fc-invite');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        invite.classList.add('is-visible');
        observer.disconnect();
      }
    }, {threshold: 0.35});
    observer.observe(invite);
  } else {
    invite.classList.add('is-visible');
  }
})();
