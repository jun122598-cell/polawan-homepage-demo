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
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const opening = square.querySelector('.ep-opening');
  const cards = document.querySelectorAll('.ep-sheet');
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('ep-entered');
        reveal.unobserve(entry.target);
      }
    }
  }, {threshold: .12});
  cards.forEach(card => reveal.observe(card));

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
