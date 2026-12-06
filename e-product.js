(() => {
  const square = document.querySelector('#square');
  const filters = [...square.querySelectorAll('select')];
  const projects = [...square.querySelectorAll('.ep-list a')];
  function filter() {
    let count = 0;
    for (const project of projects) {
      project.hidden = filters.some(field => field.value && field.value !== project.dataset[field.name]);
      if (!project.hidden) count++;
    }
    square.querySelector('.ep-board-foot span').textContent = count + ' 个项目';
    square.querySelector('.ep-empty').hidden = count > 0;
  }
  filters.forEach(field => field.addEventListener('change', filter));
  square.querySelector('.ep-empty button').addEventListener('click', () => {
    filters.forEach(field => { field.selectedIndex = 0; });
    filter();
    filters[0].focus();
  });
  const deck = document.querySelector('.ep-deck');
  const sheets = [...deck.querySelectorAll('.ep-sheet')];
  const choices = [...deck.querySelectorAll('.ep-choices button')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0, visible = false, timer, cover;
  function show(index) {
    if (active === index) return;
    clearTimeout(cover);
    const previous = active;
    active = index;
    deck.dataset.active = index;
    sheets.forEach((sheet, i) => {
      sheet.hidden = i !== index && i !== previous;
      sheet.inert = i !== index;
      sheet.classList.toggle('ep-entered', i === index);
      choices[i].setAttribute('aria-pressed', String(i === index));
    });
    cover = setTimeout(() => { sheets[previous].hidden = true; }, reduced.matches ? 0 : 820);
  }
  function schedule() {
    clearTimeout(timer);
    if (visible && !reduced.matches && !document.hidden && !deck.contains(document.activeElement)) {
      timer = setTimeout(() => { show((active + 1) % sheets.length); schedule(); }, 4500);
    }
  }
  const featureSection = document.querySelector('#features');
  let lastBand = -1, pendingScroll = false;
  function followScroll() {
    pendingScroll = false;
    if (reduced.matches) return;
    const top = featureSection.getBoundingClientRect().top;
    const travel = featureSection.offsetHeight - deck.offsetHeight;
    if (top > 100 || top < -travel || travel <= 0) return;
    const band = Math.min(2, Math.floor(Math.max(0, (64 - top) / travel) * 3));
    if (band !== lastBand) {
      lastBand = band;
      if (!deck.contains(document.activeElement)) show(band);
      schedule();
    }
  }
  window.addEventListener('scroll', () => {
    if (!pendingScroll) { pendingScroll = true; requestAnimationFrame(followScroll); }
  }, {passive:true});
  choices.forEach((button, i) => button.addEventListener('click', () => { show(i); schedule(); }));
  deck.addEventListener('focusin', schedule);
  deck.addEventListener('focusout', () => setTimeout(schedule));
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }, {threshold:.35}).observe(deck);
  const opening = square.querySelector('.ep-opening');
  const bridge = square.querySelector('.ep-product-bridge');
  bridge.classList.add('ep-cued');
  const cue = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('ep-on', entry.isIntersecting);
    }
  }, {threshold:.13});
  bridge.querySelectorAll('.ep-statement,.ep-brief-example,.ep-how-in,.ep-field-strip').forEach(el => cue.observe(el));

  let openingVisible = false, pendingCamera = false;
  function moveCamera() {
    pendingCamera = false;
    if (!openingVisible || reduced.matches) return;
    const rect = opening.getBoundingClientRect();
    const progression = Math.max(0, Math.min(1, -rect.top / rect.height));
    opening.style.setProperty('--ep-rise', (-54 * progression).toFixed(1) + 'px');
    opening.style.setProperty('--ep-scale', (1 + .12 * progression).toFixed(3));
  }
  function queueCamera() {
    if (openingVisible && !pendingCamera && !reduced.matches) {
      pendingCamera = true;
      requestAnimationFrame(moveCamera);
    }
  }
  new IntersectionObserver(([entry]) => {
    openingVisible = entry.isIntersecting;
    square.classList.toggle('ep-shown', openingVisible);
    queueCamera();
  }).observe(opening);
  addEventListener('scroll', queueCamera, {passive:true});
  addEventListener('resize', queueCamera);
  reduced.addEventListener('change', queueCamera);
})();
