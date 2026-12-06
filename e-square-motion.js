(() => {
  const square = document.getElementById('square');
  if (!square || !window.IntersectionObserver) return;

  const opening = square.querySelector('.ep-opening');
  const intro = document.querySelector('.eh-intro');
  const timeline = square.querySelector('.es-timeline');
  const title = square.querySelector('.es-story-title');
  const rail = square.querySelector('.es-rail-window');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const chapters = [title, ...timeline.children, rail];
  let sectionVisible = false;
  let frame = 0;
  let navHeight = 0;

  function render() {
    frame = 0;
    if (!sectionVisible || document.hidden || reduced.matches || intro?.isConnected) return;
    const screen = opening.getBoundingClientRect();
    // The preceding hero lifts this area through a star mask. The lifted
    // bounding box alone reports a full viewport before that mask opens.
    const portalOffset = parseFloat(square.style.getPropertyValue('--eh-lift')) || 0;
    const naturalTop = screen.top - portalOffset;
    const available = Math.max(1, innerHeight - navHeight);
    if (naturalTop > innerHeight * .9 || screen.bottom < navHeight) {
      square.classList.remove('es-arrived');
    } else if (naturalTop < navHeight + available * .44 && screen.bottom > navHeight + Math.min(screen.height, available) * .38) {
      square.classList.add('es-arrived');
    }
    const exit = Math.min(1, Math.max(0, (navHeight - screen.top) / screen.height));
    opening.style.setProperty('--es-lift', (-exit * Math.min(120, available * .15)).toFixed(1) + 'px');

    const bounds = timeline.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (navHeight + available * .72 - bounds.top) / bounds.height));
    timeline.style.setProperty('--es-progress', (progress * 100).toFixed(1) + '%');
  }

  function schedule() {
    if (sectionVisible && !frame && !document.hidden && !reduced.matches) frame = requestAnimationFrame(render);
  }
  function resize() {
    navHeight = document.querySelector('.e-nav')?.offsetHeight || 0;
    schedule();
  }
  const chapterObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= .24) entry.target.classList.add('es-visible');
      else if (!entry.isIntersecting) entry.target.classList.remove('es-visible');
    }
  }, {threshold:[0, .24]});
  chapters.forEach(chapter => chapterObserver.observe(chapter));
  new IntersectionObserver(([entry]) => {
    sectionVisible = entry.isIntersecting;
    if (!sectionVisible) square.classList.remove('es-arrived');
    schedule();
  }).observe(square);
  function preference() {
    square.classList.toggle('es-motion', !reduced.matches);
    square.classList.remove('es-arrived');
    timeline.style.removeProperty('--es-progress');
    opening.style.removeProperty('--es-lift');
    schedule();
  }
  function visibility() {
    square.toggleAttribute('data-es-paused', document.hidden);
    schedule();
  }
  if (intro) {
    const afterIntro = new MutationObserver(() => {
      if (!intro.isConnected) {
        afterIntro.disconnect();
        schedule();
      }
    });
    afterIntro.observe(document.body, {childList:true});
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', resize);
  addEventListener('pageshow', resize);
  document.addEventListener('visibilitychange', visibility);
  reduced.addEventListener('change', preference);
  resize();
  preference();
  visibility();
})();
