(() => {
  const section = document.querySelector('#why');
  const tabs = [...section.querySelectorAll('[role=tab]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let inView = false;
  let interacted = false;
  let pausedAt = 0;
  let timer;
  let arrival;
  let direction = 1;
  function cancel() {
    clearTimeout(timer);
    timer = undefined;
  }
  function schedule(delay = 3400) {
    cancel();
    if (!inView || reduced.matches || document.hidden || interacted) return;
    timer = setTimeout(() => {
      const view = panels[current];
      const max = view.scrollWidth - view.clientWidth;
      if (max < 2) return;
      const card = view.querySelector('.ew-card');
      const gap = parseFloat(getComputedStyle(card.parentNode).columnGap);
      const target = Math.max(0, Math.min(max, view.scrollLeft + direction * (card.offsetWidth + gap)));
      view.scrollTo({left:target, behavior:'smooth'});
      if (target <= 1 || target >= max - 1) direction *= -1;
      schedule(3800);
    }, delay);
  }
  function enter() {
    arrival?.cancel();
    if (!inView || document.hidden || reduced.matches || interacted) return;
    const track = panels[current].querySelector('.ew-rail');
    arrival = track.animate([
      {transform:'translateX(min(26vw, 320px))',opacity:.32},
      {transform:'translateX(0)',opacity:1}
    ], {duration:1080,easing:'cubic-bezier(.16,.72,.24,1)'});
  }
  function select(index) {
    if (index === current) return;
    current = index;
    interacted = false;
    direction = 1;
    panels.forEach((panel,i) => {
      const selected = i === index;
      panel.hidden = !selected;
      tabs[i].tabIndex = selected ? 0 : -1;
      tabs[i].setAttribute('aria-selected', String(selected));
    });
    panels[index].scrollLeft = 0;
    section.querySelector('#ew-summary').textContent = panels[index].dataset.summary;
    enter();
    schedule();
  }
  tabs.forEach((tab,i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const index = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (i + (event.key === 'ArrowLeft' ? -1 : 1) + tabs.length) % tabs.length;
      select(index);
      tabs[index].focus();
    });
  });
  panels.forEach(view => {
    function takeControl() { interacted = true; arrival?.cancel(); cancel(); }
    view.addEventListener('pointerdown', takeControl, {passive:true});
    view.addEventListener('keydown', takeControl);
    view.addEventListener('focus', takeControl);
    view.addEventListener('wheel', event => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) takeControl(); }, {passive:true});
    view.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') {pausedAt = Date.now(); cancel();} });
    view.addEventListener('pointerleave', () => {if(pausedAt) { pausedAt = 0; schedule(); }});
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) { enter(); schedule(); }
    else { arrival?.cancel(); cancel(); }
  }, {threshold:.14}).observe(section);
  document.addEventListener('visibilitychange', () => schedule());
  reduced.addEventListener('change', () => {arrival?.cancel();schedule();});
})();
