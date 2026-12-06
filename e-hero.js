(() => {
  const home = document.getElementById('home');
  if (!home) return;
  const square = document.getElementById('square');
  const spark = home.querySelector('.eh-spark');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateVisibility() {
    home.classList.toggle('eh-page-hidden', document.hidden);
  }
  document.addEventListener('visibilitychange', updateVisibility);
  updateVisibility();

  home.querySelectorAll('[data-eh-need]').forEach(link => {
    link.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('pola:prefill', {detail: {text: link.dataset.ehNeed}}));
    });
  });

  if (!reducedMotion.matches && !location.hash && window.scrollY < 2) {
    const intro = document.createElement('div');
    intro.className = 'eh-intro';
    intro.setAttribute('aria-hidden', 'true');
    const mark = document.createElement('img');
    mark.alt = '';
    mark.src = 'assets/logo-white.svg';
    intro.appendChild(mark);
    home.classList.add('eh-starting');
    document.body.appendChild(intro);
    function finishIntro() {
      home.classList.remove('eh-starting');
      intro.remove();
    }
    intro.addEventListener('animationend', event => {
      if (event.target === intro) finishIntro();
    });
    window.setTimeout(finishIntro, 1100);
  }

  if (!square || !spark) return;

  // Reveal the actual marketplace through the four tips of the brand sparkle.
  // Pixels are relative to the marketplace, so a responsive layout needs no duplicate scene.
  let queued = false;
  let lastShift = 0;
  function drawTransition() {
    queued = false;
    const stageHeight = home.offsetHeight;
    const top = square.getBoundingClientRect().top - lastShift;
    const progress = Math.max(0, Math.min(1, 1 - top / stageHeight));
    const running = !reducedMotion.matches && progress > .0001 && progress < .9999;

    home.classList.toggle('eh-resting', top < 1);
    home.classList.toggle('eh-pinned', running);
    if (!running) {
      square.classList.remove('eh-portal');
      square.style.removeProperty('--eh-mask');
      square.style.removeProperty('--eh-lift');
      square.style.removeProperty('--eh-star-cover');
      lastShift = 0;
      return;
    }

    const mark = spark.getBoundingClientRect();
    const x = mark.left + mark.width / 2 - square.getBoundingClientRect().left;
    const y = mark.top + mark.height / 2;
    const extent = 2.8 * Math.hypot(innerWidth, stageHeight);
    const eased = progress * progress * (3 - 2 * progress);
    const r = mark.width / 2 + extent * eased;
    // Keep the mark blue until the opening is large enough to read as the next scene.
    const shortSide = Math.min(innerWidth, stageHeight);
    const reveal = Math.max(0, Math.min(1, (r - shortSide * .22) / (shortSide * .56)));
    const cover = 1 - reveal * reveal * (3 - 2 * reveal);
    const n = r * .095, k = r * .28;
    const outline = [
      'M',x,y-r,
      'C',x+n,y-k,x+k,y-n,x+r,y,
      'C',x+k,y+n,x+n,y+k,x,y+r,
      'C',x-n,y+k,x-k,y+n,x-r,y,
      'C',x-k,y-n,x-n,y-k,x,y-r,'Z'
    ].join(' ');
    lastShift = -top;
    square.style.setProperty('--eh-lift', lastShift + 'px');
    square.style.setProperty('--eh-mask', 'path("' + outline + '")');
    square.style.setProperty('--eh-star-cover', cover.toFixed(4));
    square.classList.add('eh-portal');
  }

  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(drawTransition);
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  reducedMotion.addEventListener('change', schedule);
  schedule();
})();
