(() => {
  const stage = document.getElementById('market-stage');
  const catalog = window.polaMarketData;
  if (!stage || !catalog || !window.polaMarketVisual) return;

  const headlines = {
    workers: '接手日常任务',
    tools: '找到适合业务的工具',
    experts: '按业务方向协同工作',
    teams: '找到专业交付伙伴',
    packages: '按交付成果选择服务'
  };
  const categories = catalog.categories;
  const cycle = 6000;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const picks = ['需求拆解专家','合同智能解析','仓储履约 AI 专家团','仓储对账自动化服务包'];
  stage.innerHTML = `
    <div class="rc-shell">
      <div class="rc-hero">
        <div class="rc-rail">
          <div class="rc-tabs" role="tablist" aria-label="资源分类"></div>
          <button type="button" class="rc-play"></button>
        </div>
        <div class="rc-panels"></div>
      </div>
      <div class="rc-shortcuts" role="group" aria-label="快捷资源入口"></div>
    </div>`;

  const tabs = stage.querySelector('.rc-tabs');
  const panels = stage.querySelector('.rc-panels');
  const play = stage.querySelector('.rc-play');
  categories.forEach(({id,label,description}, i) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.id = 'rc-tab-' + id;
    tab.className = 'rc-tab';
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-controls','rc-panel-' + id);
    tab.textContent = label;
    tab.addEventListener('click', () => choose(i, true));
    tabs.append(tab);

    const panel = document.createElement('div');
    panel.id = 'rc-panel-' + id;
    panel.className = 'rc-panel';
    panel.setAttribute('role','tabpanel');
    panel.setAttribute('aria-labelledby',tab.id);
    panel.innerHTML = '<div class="rc-copy"><h1></h1><p></p><a href="#market-directory" class="solid rc-browse"></a></div><div class="rc-art" aria-hidden="true"></div>';
    const heading = panel.querySelector('h1');
    const accent = document.createElement('span');
    accent.className = 'rc-accent';
    accent.textContent = label;
    heading.append(accent, document.createElement('br'), headlines[id] || label);
    panel.querySelector('p').textContent = description;
    const link = panel.querySelector('a');
    link.textContent = '浏览' + label;
    link.addEventListener('click', () => window.dispatchEvent(new CustomEvent('market-category',{detail:{id}})));
    panel.querySelector('.rc-art').innerHTML = window.polaMarketVisual(id);
    panels.append(panel);
  });

  picks.forEach(title => {
    const item = catalog.items.find(entry => entry.title === title);
    if (!item) return;
    const link = document.createElement('button');
    link.type = 'button';
    link.className = 'rc-shortcut';
    link.innerHTML = '<span class="rc-short-type"></span><span class="rc-short-name"></span><span class="rc-go" aria-hidden="true">↗</span>';
    link.querySelector('.rc-short-type').textContent = categories.find(entry=>entry.id===item.category).label;
    link.querySelector('.rc-short-name').textContent = item.title;
    link.addEventListener('click', () => window.dispatchEvent(new CustomEvent('market-resource',{detail:{id:item.id}})));
    stage.querySelector('.rc-shortcuts').append(link);
  });

  let active = 0;
  let paused = reduced.matches;
  let inView = true;
  let timer;
  function schedule() {
    clearTimeout(timer);
    const running = !paused && inView && !document.hidden;
    stage.toggleAttribute('data-running',running);
    play.setAttribute('aria-label',paused ? '播放自动切换' : '暂停自动切换');
    play.toggleAttribute('data-paused',paused);
    if (running) timer = setTimeout(() => choose((active + 1) % categories.length),cycle);
  }
  function choose(index,manual = false) {
    active = index;
    if (manual) paused = true;
    for (let i=0; i<categories.length; i++) {
      const selected = i === active;
      tabs.children[i].setAttribute('aria-selected', String(selected));
      tabs.children[i].tabIndex = selected ? 0 : -1;
      const panel = panels.children[i];
      panel.toggleAttribute('data-active', selected);
      panel.inert = !selected;
      panel.setAttribute('aria-hidden', String(!selected));
    }
    stage.dataset.scene = categories[index].id;
    schedule();
  }
  tabs.addEventListener('keydown', e => {
    const next = {ArrowRight:(active+1)%categories.length,ArrowDown:(active+1)%categories.length,ArrowLeft:(active+categories.length-1)%categories.length,ArrowUp:(active+categories.length-1)%categories.length,Home:0,End:categories.length-1}[e.key];
    if (next === undefined) return;
    e.preventDefault();
    choose(next,true);
    tabs.children[next].focus();
  });
  play.addEventListener('click', () => { paused = !paused; schedule(); });
  panels.addEventListener('focusin', () => {paused = true; schedule();});
  window.addEventListener('market-category-select', e => {
    const next = categories.findIndex(c=>c.id === e.detail?.id);
    if (next >= 0) choose(next,true);
  });
  new IntersectionObserver(([entry]) => {inView = entry.isIntersecting; schedule();}).observe(stage);
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change', () => {paused = reduced.matches; schedule();});
  const wide = matchMedia('(min-width: 761px)');
  function orient() { tabs.setAttribute('aria-orientation',wide.matches ? 'vertical' : 'horizontal'); }
  wide.addEventListener('change',orient);
  orient();
  choose(0);
})();
