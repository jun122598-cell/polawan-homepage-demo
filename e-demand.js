(async () => {
  'use strict';
  const projects = window.polaDemandDirectory || await loadHomepageProjects();
  async function loadHomepageProjects() {
    // The public plaza uses only the listings already displayed on the public homepage.
    const response = await fetch('e.html', {credentials:'omit'});
    if (!response.ok) throw new Error('Homepage unavailable');
    const home = new DOMParser().parseFromString(await response.text(),'text/html');
    const projects = Array.from(home.querySelectorAll('#square .es-project'), row => {
      const href = row.getAttribute('href');
      const detail = href && href.startsWith('https://dev.polawan.com/demand/');
      return {
        title:row.querySelector('h3').textContent,
        summary:row.querySelector('p').textContent,
        industry:row.dataset.direction,
        budget:row.dataset.budget === 'discuss' ? '面议' : row.querySelector('footer span').textContent,
        status:row.querySelector('.es-status')?.textContent || '公开需求',
        href:detail ? href : 'https://dev.polawan.com/demand',
        detail
      };
    });
    // Additional anonymized briefs from the plaza reference supplied for this layout.
    const briefs = document.getElementById('public-plaza-briefs');
    if (briefs) {
      for (const [title, summary, industry, budget] of JSON.parse(briefs.textContent)) {
        projects.push({title, summary, industry, budget, status:'征集中', detail:false, href:'https://dev.polawan.com/demand'});
      }
    }
    return projects;
  }
  const get = id => document.getElementById(id);
  const perPage = document.body.classList.contains('signal-plaza') ? 12 : 9;
  let selectedIndustry = '全部分类';
  let page = 1;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function action(label, run) {
    const btn = element('button', label);
    btn.type = 'button';
    btn.addEventListener('click', run);
    return btn;
  }
  function showDetail(item) {
    const dialog = get('detail');
    dialog.querySelector('.detail-meta').textContent = item.industry + '  /  ' + item.status;
    get('detail-title').textContent = item.title;
    dialog.querySelector('.detail-body').textContent = item.summary;
    if (item.related) {
      const link = element('a', '配套资源参考价 · ' + item.related.title + ' ' + item.related.price, 'related-price');
      link.href = item.related.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      dialog.querySelector('.detail-body').append(link);
    }
    get('detail-budget').textContent = item.budget;
    get('detail-link').href = item.href;
    get('detail-link').textContent = item.detail ? '前往项目页 ↗' : '前往平台广场 ↗';
    dialog.showModal();
  }
  function maxBudget(item) {
    const values = item.budget.replaceAll(',', '').match(/\d+/g);
    return values ? Math.max(...values.map(Number)) : -1;
  }
  function paint() {
    const query = get('query').value.trim().toLowerCase().split(/\s+/);
    const status = get('status').value;
    const budget = get('budget').value;
    const list = projects.filter(item => {
      if (window.demandRegionFilter && !window.demandRegionFilter.matches(item)) return false;
      const text = [item.title,item.summary,item.industry].join(' ').toLowerCase();
      return (selectedIndustry === '全部分类' || item.industry === selectedIndustry) &&
        (!status || item.status === status) &&
        (!budget || (budget === 'open') === (item.budget === '面议')) &&
        query.every(word => text.includes(word));
    });
    if (get('sort').value === 'budget') list.sort((a,b) => maxBudget(b)-maxBudget(a));
    if (get('sort').value === 'priced') {
      const rank = item => item.budget !== '面议' ? 0 : item.related ? 1 : 2;
      list.sort((a,b) => rank(a)-rank(b));
    }
    const count = Math.ceil(list.length / perPage);
    page = Math.max(1,Math.min(page,count));
    get('total').textContent = '找到 ' + list.length + ' 条需求';
    const cards = list.slice((page - 1) * perPage, page * perPage).map(item => window.createDemandCard(item, showDetail));
    get('cards').replaceChildren(...cards);
    get('empty').hidden = list.length !== 0;
    const pages = get('pages');
    pages.hidden = count <= 1;
    const step = direction => {
      page += direction;
      paint();
      get('total').scrollIntoView({block:'start',behavior:'instant'});
      get('total').focus({preventScroll:true});
    };
    const prev = action('上一页', () => step(-1));
    const next = action('下一页', () => step(1));
    prev.disabled = page === 1; next.disabled = page >= count;
    pages.replaceChildren(prev,element('span',page+' / '+count),next);
    for (const btn of get('industries').children) btn.setAttribute('aria-pressed',String(btn.textContent === selectedIndustry));
  }
  function resetPage() {page = 1;paint();}
  window.demandRegionFilter?.connect(projects, resetPage);
  const options = ['全部分类',...new Set(projects.map(item => item.industry))];
  options.forEach(name => get('industries').append(action(name,() => {selectedIndustry = name;resetPage();})));
  get('overview').textContent = projects.length + ' 项企业需求　·　按项目方向、预算与业务场景查找合作机会';
  const statusSelect = get('status');
  statusSelect.replaceChildren(new Option('全部状态',''), ...Array.from(new Set(projects.map(p => p.status)), s => new Option(s,s)));
  get('query').addEventListener('input',resetPage);
  for (const id of ['status','budget','sort']) get(id).addEventListener('change',resetPage);
  get('clear').addEventListener('click',() => {
    selectedIndustry = '全部分类';
    for (const id of ['query','status','budget']) get(id).value = '';
    resetPage(); get('query').focus();
  });
  get('close').addEventListener('click',() => get('detail').close());
  get('detail').addEventListener('click',event => {
    const box = get('detail').getBoundingClientRect();
    if (event.target === get('detail') && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) get('detail').close();
  });
  const menu = document.querySelector('.menu');
  function toggle(open) {
    get('main-nav').classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'收起导航':'展开导航');
  }
  menu.addEventListener('click',() => toggle(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus();}});
  get('total').tabIndex = -1;
  get('detail').setAttribute('aria-labelledby','detail-title');
  paint();
})().catch(() => {
  document.getElementById('overview').textContent = '需求列表暂时未能载入。';
  const link = document.createElement('a');
  link.className = 'outline'; link.href = 'e-demand.html#projects'; link.textContent = '重新加载';
  if (document.body.classList.contains('signal-plaza')) {
    link.href = location.href;
    link.addEventListener('click', event => { event.preventDefault(); location.reload(); });
  }
  document.getElementById('cards').replaceChildren(link);
});
