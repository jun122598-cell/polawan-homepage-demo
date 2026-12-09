(() => {
  const region = document.getElementById('region');
  const status = document.getElementById('status');
  const budget = document.getElementById('budget');
  const filter = document.getElementById('plaza-filter');
  const filterCount = document.getElementById('filter-count');
  const unspecifiedRegion = '未注明地区';
  function regionOf(project) {
    return project.region?.trim() || unspecifiedRegion;
  }
  window.demandRegionFilter = {
    connect(projects, refresh) {
      const names = [...new Set(projects.map(regionOf))];
      names.sort((a,b) => a === unspecifiedRegion ? 1 : b === unspecifiedRegion ? -1 : a.localeCompare(b, 'zh-CN'));
      region.replaceChildren(new Option('全部区域',''), ...names.map(name=>new Option(name,name)));
      region.addEventListener('change', refresh);
    },
    matches(project) {
      return !region.value || regionOf(project) === region.value;
    }
  };
  function showFilterCount() {
    const count = Number(Boolean(status.value)) + Number(Boolean(budget.value));
    filterCount.hidden = count === 0;
    filterCount.textContent = count ? String(count) : '';
  }
  filter.addEventListener('change', showFilterCount);
  document.getElementById('filter-reset').addEventListener('click', () => {
    status.value = '';
    budget.value = '';
    budget.dispatchEvent(new Event('change',{bubbles:true}));
  });
  document.getElementById('clear').addEventListener('click', () => {
    region.value = '';
    filterCount.hidden = true;
  });
  document.addEventListener('click', event => {
    if (filter.open && !filter.contains(event.target)) filter.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && filter.open) {
      filter.open = false;
      filter.querySelector('summary').focus();
    }
  });
  const icons = {
    stock: '<path d="m3 8 9-5 9 5-9 5z M3 8v9l9 5 9-5V8 M12 13v9"/>',
    order: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6"/>',
    match: '<path d="M3 5h11v13H3z M14 9h7v12H10v-3 M6 11l2 2 4-5"/>',
    health: '<path d="M2 13h5l3-8 4 14 3-8 2 2h3"/>',
    chat: '<path d="M3 4h18v13H9l-5 4v-4H3z M7 9h9 M7 12h6"/>',
    inspect: '<path d="M9 3H4v5 M15 3h5v5 M20 15v6h-5 M9 21H4v-6 M8 12l3 3 5-6"/>',
    plan: '<path d="M4 4v16h17 M8 8h6 M12 12h7 M8 16h4"/>'
  };
  const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + icons[key] + '</svg>';
  const samples = [
    {match:/库存盘点|食安巡检/, key:'stock', displayTitle:'门店库存盘点自动化', title:'门店盘点单', result:'差异清单', theme:'lilac'},
    {match:/要货|补货/, key:'order', displayTitle:'门店要货上报工具', title:'门店要货单', result:'总部汇总', theme:'blue'},
    {match:/租赁|单据/, key:'match', displayTitle:'汽车租赁单据数字化', title:'租赁单据复核', result:'口径核对', theme:'indigo'},
    {match:/健康|红外/, key:'health', displayTitle:'红外健康设备服务', title:'健康数据分析', result:'指标趋势', theme:'aqua'},
    {match:/客服|对话/, key:'chat', displayTitle:'物流客服对话系统', title:'货主服务台', result:'异常件跟进', theme:'blue'},
    {match:/玻璃管|质检/, key:'inspect', displayTitle:'玻璃管在线智能质检', title:'在线检测工位', result:'缺陷复核', theme:'aqua'},
    {match:/排产/, key:'plan', displayTitle:'设备制造智能排产', title:'生产排程', result:'工序安排', theme:'lilac'}
  ];
  const sampleBody = {
    stock: '<div class="ui-stock"><div class="scan-box"><i></i></div><div><b>商品条码</b><span class="tiny-rule"></span><span class="tiny-rule short"></span></div></div><div class="ui-ledger"><span>账面库存</span><i></i><span>实盘库存</span><i></i></div>',
    order: '<div class="ui-sheet-row header-row"><b>门店</b><b>要货项目</b></div><div class="ui-sheet-row"><span>一店</span><i></i></div><div class="ui-sheet-row"><span>二店</span><i></i></div><div class="ui-sheet-row"><span>三店</span><i></i></div>',
    match: '<div class="ui-compare"><div><b>业务单</b><i></i><i></i><i></i></div><strong>⇄</strong><div><b>财务单</b><i></i><i></i><i></i></div></div>',
    health: '<div class="ui-chart"><svg viewBox="0 0 160 68" preserveAspectRatio="none"><path d="M0 17h160M0 36h160M0 55h160" stroke="#dceaf3"/><path d="M0 51C14 51 12 41 24 42S43 58 52 39S64 15 74 25S90 50 99 33S112 10 127 18S145 23 160 7V68H0Z" fill="#b1e5f2" opacity=".65"/><path d="M0 51C14 51 12 41 24 42S43 58 52 39S64 15 74 25S90 50 99 33S112 10 127 18S145 23 160 7" fill="none" stroke="#37a4be" stroke-width="3"/></svg></div>',
    chat: '<div class="ui-chat"><span>查询运单进度</span><span>查看物流记录</span><i></i></div>',
    inspect: '<div class="ui-inspect"><svg viewBox="0 0 150 64"><g fill="#d3f0f7" stroke="#76b8ca" stroke-width="1.6"><rect x="23" y="4" width="15" height="58" rx="7"/><rect x="56" y="4" width="15" height="58" rx="7"/><rect x="89" y="4" width="15" height="58" rx="7"/></g><path d="M46 18v-6h12m12 0h10v7m0 15v7H70m-14 0h-10v-6" fill="none" stroke="#5a78d5" stroke-width="2"/><path d="m61 20 4 5-4 4" stroke="#7271cc" fill="none"/></svg></div>',
    plan: '<div class="ui-gantt"><span>备料</span><i></i><span>加工</span><i></i><span>装配</span><i></i></div>'
  };
  function illustrate(card) {
    const sample = samples.find(row => row.match.test(card.querySelector('h4').textContent));
    if (!sample) return;
    const heading = card.querySelector('h4');
    heading.title = heading.textContent;
    heading.textContent = sample.displayTitle;
    card.querySelector('.card-foot small').textContent = '预算';
    const cover = card.querySelector('.card-cover');
    const meta = card.querySelector('.card-industry');
    const status = cover.querySelector('.state');
    meta.after(status);
    card.dataset.theme = sample.theme;
    cover.classList.add('ui-cover');
    cover.setAttribute('aria-hidden','true');
    // These fragments and labels are local illustration assets, independent of user input.
    cover.innerHTML = '<div class="ui-art"><div class="ui-back"></div><div class="ui-sheet"><div class="ui-title"><i>'
      + icon(sample.key) + '</i><b>' + sample.title + '</b><span></span></div><div class="ui-content">'
      + sampleBody[sample.key] + '</div></div><div class="ui-result"><i>' + icon(sample.key)
      + '</i><b>' + sample.result + '</b></div></div>';
  }
  window.demandListPresentation = {
    limit: 6,
    render(cards, featured) {
      if (featured && cards.length) {
        const group = document.createElement('div');
        group.className = 'feature-six';
        cards.forEach(illustrate);
        group.append(...cards);
        return [group];
      }
      for (const card of cards) {
        const cover = card.querySelector('.card-cover');
        card.querySelector('.card-industry').after(cover.querySelector('.state'));
        cover.remove();
        card.classList.add('demand-result');
      }
      return cards;
    }
  };
  const hero = document.querySelector('.signal-hero');
  const values = Array.from(hero.querySelectorAll('[data-total]'));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let elapsed = 0;
  let previous = null;
  let frame = 0;
  const duration = 1250;

  // The accessible values stay at the final totals while the visual digits count up.
  for (const value of values) {
    const digits = document.createElement('span');
    digits.setAttribute('aria-hidden', 'true');
    digits.textContent = value.dataset.total;
    const spoken = document.createElement('span');
    spoken.className = 'stat-spoken';
    spoken.textContent = value.dataset.total;
    value.replaceChildren(digits, spoken);
  }
  function draw(progress) {
    for (const value of values) {
      value.firstElementChild.textContent = Math.round(Number(value.dataset.total) * progress);
    }
  }
  function tick(now) {
    frame = 0;
    if (previous !== null) elapsed = Math.min(duration, elapsed + now - previous);
    previous = now;
    const t = elapsed / duration;
    draw(1 - Math.pow(1 - t, 2));
    if (elapsed < duration) frame = requestAnimationFrame(tick);
  }
  function sync() {
    const paused = !visible || document.hidden || reduced.matches;
    hero.toggleAttribute('data-paused', paused);
    if (!paused) hero.setAttribute('data-sequence', '');
    cancelAnimationFrame(frame);
    previous = null;
    if (reduced.matches) { elapsed = duration; draw(1); }
    else if (!paused && elapsed < duration) frame = requestAnimationFrame(tick);
  }
  if (!reduced.matches) draw(0);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(hero);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  sync();
})();
