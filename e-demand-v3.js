(() => {
  const search = document.getElementById('query');
  for (const link of document.querySelectorAll('.shortcut-grid [data-query]')) {
    link.addEventListener('click', () => {
      document.querySelector('#industries button')?.click();
      document.getElementById('status').value = '';
      document.getElementById('budget').value = '';
      search.value = link.dataset.query;
      search.dispatchEvent(new Event('input', {bubbles:true}));
    });
  }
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
