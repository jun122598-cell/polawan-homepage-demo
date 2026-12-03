export function initLower() {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const bindTabs = (tabs, select) => tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', e => {
      let next = index;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index + tabs.length - 1) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      else return;
      e.preventDefault(); select(next); tabs[next].focus();
    });
  });
  const markTabs = (tabs, index) => tabs.forEach((tab, n) => {
    tab.setAttribute('aria-selected', String(n === index)); tab.tabIndex = n === index ? 0 : -1;
  });

  const stages = [
    { balance: '¥0', incoming: '¥0', out: '¥0', status: '待付款', description: '明确交付物、里程碑和付款安排。', rows: ['待开始', '待开始', '待开始', '待开始'] },
    { balance: '¥100,000', incoming: '¥100,000', out: '¥0', status: '托管中', description: '团队按计划推进，资料与进展留痕。', rows: ['进行中', '待开始', '待开始', '待开始'] },
    { balance: '¥100,000', incoming: '¥100,000', out: '¥0', status: '验收中', description: '对照约定标准，核对每项交付成果。', rows: ['验收中', '待开始', '待开始', '待开始'] },
    { balance: '¥80,000', incoming: '¥100,000', out: '¥20,000', status: '已放款', description: '按节点结算，留存成果与验收凭证。', rows: ['已放款', '进行中', '待开始', '待开始'] }
  ];
  const payTabs = $$('[data-c-pay]');
  const payRoot = $('.c-trust-demo');
  const play = $('#c-payment-auto');
  let stageIndex = 0, manualPause = false, globalPause = document.documentElement.dataset.paused === 'true' || !!window.polaMotion?.paused, visible = false, hover = false, focus = false, elapsed = 0, last = performance.now();
  function showPayment(index) {
    stageIndex = index; const value = stages[index]; markTabs(payTabs, index);
    $('#c-escrow-balance').textContent = value.balance; $('#c-escrow-in').textContent = value.incoming; $('#c-escrow-out').textContent = value.out;
    $('#c-escrow-status').textContent = value.status; $('#c-pay-description').textContent = value.description;
    $('#c-escrow-panel').setAttribute('aria-labelledby', payTabs[index].id);
    $$('[data-c-pay-row]').forEach((row, i) => { row.textContent = value.rows[i]; row.classList.toggle('c-paid', value.rows[i] === '已放款'); });
  }
  function syncPlay() {
    play.disabled = globalPause || reduced.matches;
    play.textContent = reduced.matches ? '减少动态效果已开启' : globalPause ? '已随页面暂停' : manualPause ? '继续自动演示' : '暂停自动演示';
    play.setAttribute('aria-pressed', String(manualPause || globalPause || reduced.matches));
  }
  bindTabs(payTabs, index => { manualPause = true; elapsed = 0; showPayment(index); syncPlay(); });
  play.addEventListener('click', () => { manualPause = !manualPause; elapsed = 0; syncPlay(); });
  payRoot.addEventListener('pointerover', e => { if(e.target.closest('button,a')) hover = true; });
  payRoot.addEventListener('pointerout', e => { if(!e.relatedTarget || !e.relatedTarget.closest?.('button,a')) hover = false; });
  payRoot.addEventListener('focusin', () => { focus = true; });
  payRoot.addEventListener('focusout', e => { if(!payRoot.contains(e.relatedTarget)) focus = false; });
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; last = performance.now(); }, {threshold: .25}).observe(payRoot);
  document.addEventListener('polawan:motion', e => { globalPause = !!e.detail?.paused; syncPlay(); });
  reduced.addEventListener('change', syncPlay); syncPlay();
  const timer = setInterval(() => {
    const now = performance.now(), dt = Math.min(now - last, 1000); last = now;
    if (!manualPause && !globalPause && !reduced.matches && visible && !document.hidden && !hover && !focus) {
      elapsed += dt;
      if (elapsed >= 5700) { elapsed = 0; showPayment((stageIndex + 1) % stages.length); }
    }
  }, 200);
  addEventListener('pagehide', () => clearInterval(timer), {once:true});

  const taxTabs = $$('[data-c-tax]');
  function showTax(index) {
    const company = index === 0; markTabs(taxTabs, index);
    $('#c-payee-panel').setAttribute('aria-labelledby', taxTabs[index].id);
    $('#c-payee-description').textContent = company ? '自己向企业开票，验收后按约定放款。' : '合作税务平台代征个税、代开发票，到手为税后金额。';
    $('#c-net-first').textContent = company ? '¥30,000' : '¥29,550';
    $('#c-net-second').textContent = company ? '¥50,000' : '¥49,250';
    $('#c-tax-total').textContent = company ? '¥0' : '¥1,200';
    $('#c-net-total').textContent = company ? '¥80,000' : '¥78,800';
  }
  bindTabs(taxTabs, showTax);

  const caseViews = [
    {label:'财务关注', title:'同一口径，核对每张单据。', records:[['司机上报单据','OCR 提取'],['结算规则核对','统一口径'],['差异与异常','人工复核']], note:'从拍照记录到结算依据，保留可回查的单据与复核过程。'},
    {label:'队长关注', title:'业务进展，回到同一张账。', records:[['司机提交记录','上报留痕'],['单据与业务信息','关联核对'],['异常事项','跟进处理']], note:'围绕司机上报与业务记录核对进展，让异常有据可查。'},
    {label:'老板关注', title:'统一数据，看到经营全貌。', records:[['多套结算规则','统一口径'],['财务与业务记录','汇总呈现'],['经营数据','辅助决策']], note:'以统一后的业务数据形成经营视图，为日常管理提供依据。'}
  ];
  const caseTabs = $$('[data-c-view]');
  bindTabs(caseTabs, index => {
    const item = caseViews[index]; markTabs(caseTabs, index);
    $('#c-case-panel').setAttribute('aria-labelledby', caseTabs[index].id);
    $('#c-case-role-label').textContent = item.label; $('#c-case-role-title').textContent = item.title; $('#c-case-role-note').textContent = item.note;
    item.records.forEach((r, i) => { $(`#c-record-name-${i}`).textContent = r[0]; $(`#c-record-value-${i}`).textContent = r[1]; });
  });

  let category = 'all';
  function filterDemands() {
    const query = $('#c-demand-search').value.trim().toLocaleLowerCase(); let count = 0;
    $$('[data-c-demand]').forEach(row => {
      const match = (!query || row.textContent.toLocaleLowerCase().includes(query)) && (category === 'all' || row.dataset.category === category);
      row.hidden = !match; if(match) count++;
    });
    $('#c-demand-empty').hidden = count !== 0;
    $('#c-demand-count').textContent = `展示 ${count} 条需求 · 原站内容节选`;
  }
  $('#c-demand-search').addEventListener('input', filterDemands);
  $$('[data-c-demand-filter]').forEach(button => button.addEventListener('click', () => {
    category = button.dataset.cDemandFilter;
    $$('[data-c-demand-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    filterDemands();
  }));

  const dialog = $('#c-contact-dialog'); let opener = null;
  document.addEventListener('click', e => {
    const button = e.target.closest('.c-contact-open'); if(!button) return;
    opener = button; dialog.showModal();
  });
  $('.c-contact-cancel').addEventListener('click', () => dialog.close());
  $('.c-dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if(e.target !== dialog) return; const r = dialog.getBoundingClientRect();
    if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
  $('#c-contact-budget').addEventListener('change', () => { $('#c-contact-custom-budget').hidden = $('#c-contact-budget').value !== '自定义'; });
  $('#c-contact-form').addEventListener('submit', e => {
    e.preventDefault(); const data = new FormData(e.currentTarget);
    const budget = data.get('budget') === '自定义' ? data.get('customBudget') : data.get('budget');
    $('#c-contact-preview-text').textContent = `${data.get('name')} · ${data.get('company')}\n手机号：${data.get('phone')}\n${data.get('matter')}\n预计预算：${budget || '未填写'}`;
    $('#c-contact-form').hidden = true; $('#c-contact-preview').hidden = false; $('#c-contact-preview').focus();
  });
// Enable submission only after the local preventDefault handler is attached.
document.querySelector('#c-contact-form [type="submit"]').disabled = false;
  $('.c-contact-edit').addEventListener('click', () => { $('#c-contact-form').hidden = false; $('#c-contact-preview').hidden = true; $('#c-contact-phone').focus(); });
}
