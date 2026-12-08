(() => {
  const hero = document.getElementById('market-stage');
  if (!hero) return;
  const art = hero.querySelector('.resource-art');
  art.innerHTML = window.polaMarketVisual();
  const digits = document.getElementById('resource-total');
  const total = Number(digits.textContent);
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
    digits.textContent = Math.round(total * (1 - (1 - t) ** 3));
    frame = t < 1 ? requestAnimationFrame(draw) : 0;
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = null;
    const paused = !visible || document.hidden || reduce.matches;
    art.toggleAttribute('data-paused',paused);
    if (reduce.matches) {elapsed = duration; digits.textContent = total;}
    if (!paused && elapsed < duration) frame = requestAnimationFrame(draw);
  }
  if (!reduce.matches) digits.textContent = '0';
  new IntersectionObserver(([entry]) => {visible = entry.isIntersecting; sync();}).observe(hero);
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener('change',sync);
})();
