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
  window.createDemandCard = (project, showDetail) => window.createPlazaListing({
    label: project.industry, verified: project.platformVerified === true, title: project.title, heading: 'h4', description: project.summary,
    fieldLabel: '项目状态', fieldValue: project.status,
    priceLabel: project.related ? '配套资源参考价' : '项目预算',
    price: project.related?.price || project.budget, priceNote: project.related?.title,
    onOpen: () => showDetail(project)
  });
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
