(() => {
  'use strict';
  const body = document.body;
  const input = document.getElementById('wb-input');
  const entry = input.closest('.wb-entry');
  const hint = document.getElementById('wb-hint');
  const sidebar = document.getElementById('wb-sidebar');
  const narrow = matchMedia('(max-width:760px)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const toggles = [...document.querySelectorAll('[data-wb-toggle]')];
  const prompts = ['例如，每周都要合并几十份门店报表，能自动汇总吗？','例如，客服查产品资料很慢，能直接找到有出处的答案吗？','例如，采购单和入库单对不上，能先帮我找出差异吗？'];
  let timer, example = 0;
  function refreshHint() {
    clearTimeout(timer);
    const show = !input.value && document.activeElement !== input && body.dataset.view === 'welcome' && !document.hidden;
    entry.classList.toggle('is-hinted', show);
    hint.textContent = '';
    if (!show) return;
    const phrase = prompts[example];
    if (reduced.matches) { hint.textContent = phrase; return; }
    let length = 0;
    function tick() {
      hint.textContent = phrase.slice(0, ++length);
      if (length < phrase.length) timer = setTimeout(tick, 53);
      else timer = setTimeout(() => {example = (example + 1) % prompts.length; refreshHint();}, 3900);
    }
    tick();
  }
  function syncPanel() {
    const visible = narrow.matches ? body.classList.contains('is-drawer-open') : !body.classList.contains('is-collapsed');
    sidebar.inert = !visible;
    document.getElementById('wb-main').inert = narrow.matches && visible;
    for (const item of toggles) {
      item.setAttribute('aria-expanded', String(visible));
      const label = visible ? '收起侧栏' : '展开侧栏';
      item.setAttribute('aria-label', label);
      item.title = label;
    }
  }
  function closeDrawer(returnFocus = false) {
    const wasOpen = body.classList.contains('is-drawer-open');
    body.classList.remove('is-drawer-open');
    syncPanel();
    if (wasOpen && returnFocus) document.querySelector('.wb-expand').focus();
  }
  for (const item of toggles) item.addEventListener('click', () => {
    body.classList.toggle(narrow.matches ? 'is-drawer-open' : 'is-collapsed');
    syncPanel();
    document.querySelector(sidebar.inert ? '.wb-expand' : '.wb-collapse').focus();
  });
  document.getElementById('wb-backdrop').addEventListener('click', () => closeDrawer(true));
  document.addEventListener('keydown', event => {if (event.key === 'Escape') closeDrawer(true);});
  narrow.addEventListener('change', () => closeDrawer());
  window.addEventListener('wb:navigate', () => {closeDrawer();refreshHint();});
  for (const event of ['input','focus','blur']) input.addEventListener(event, refreshHint);
  reduced.addEventListener('change', refreshHint);
  document.addEventListener('visibilitychange', refreshHint);
  refreshHint(); syncPanel();
})();
