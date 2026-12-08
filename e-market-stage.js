(() => {
  const hero = document.getElementById('market-stage');
  if (!hero) return;
  const art = hero.querySelector('.resource-art');
  art.innerHTML = window.polaMarketVisual();
  const counters = [...hero.querySelectorAll('.resource-stats dd[data-total]')].map(value => {
    const digits = document.createElement('span');
    digits.setAttribute('aria-hidden', 'true');
    digits.textContent = value.dataset.total;
    const spoken = document.createElement('span');
    spoken.className = 'stat-spoken';
    spoken.textContent = value.dataset.total;
    value.replaceChildren(digits, spoken);
    return {digits, total: Number(value.dataset.total)};
  });
  function paint(progress) {
    counters.forEach(({digits, total}) => {digits.textContent = Math.round(total * progress);});
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 1000;
  let elapsed = 0;
  let last = null;
  let frame = 0;
  let visible = false;
  function draw(now) {
    if (last !== null) elapsed = Math.min(duration,elapsed + now - last);
    last = now;
    const t = elapsed / duration;
    paint(1 - (1 - t) ** 3);
    frame = t < 1 ? requestAnimationFrame(draw) : 0;
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = null;
    const paused = !visible || document.hidden || reduce.matches;
    art.toggleAttribute('data-paused',paused);
    if (reduce.matches) {elapsed = duration; paint(1);}
    if (!paused && elapsed < duration) frame = requestAnimationFrame(draw);
  }
  if (!reduce.matches) paint(0);
  new IntersectionObserver(([entry]) => {visible = entry.isIntersecting; sync();}).observe(hero);
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener('change',sync);
})();
