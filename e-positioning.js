(() => {
  const section = document.getElementById('capabilities');
  const stage = section.querySelector('.ep-features-inner');
  const cards = [...section.querySelectorAll('.ep-sheet')];
  const controls = stage.querySelector('.ep-layer-nav');
  const buttons = [...controls.querySelectorAll('button')];
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const copy = document.getElementById('positioning');
  const nav = document.querySelector('.e-nav');
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => value * value * (3 - 2 * value);
  // Progress is measured on the untransformed section. A reader can stop on
  // any layer, turn back, or jump directly to a resting card with the arrows.
  const stops = [0, .48, .97];
  const turns = [[.095, .43], [.56, .91]];
  let active = -1;
  let frame = 0;
  let inView = false;
  let navHeight = 0;

  function setActive(index) {
    if (index === active) return;
    active = index;
    cards.forEach((card, i) => { card.inert = i !== index; });
    controls.classList.toggle('on-blue', index === 1);
    buttons[0].setAttribute('aria-disabled', String(index === 0));
    buttons[1].setAttribute('aria-disabled', String(index === cards.length - 1));
  }

  function render() {
    frame = 0;
    if (!section.classList.contains('is-stacked')) return;
    const y = section.getBoundingClientRect().top - navHeight;
    const height = stage.offsetHeight;
    const travel = section.offsetHeight - height;
    const progress = clamp(-y / travel);
    const first = smooth(clamp(1 - y / height));
    const entering = [first, ...turns.map(([start, end]) => smooth(clamp((progress - start) / (end - start))))];
    const current = entering[2] > .84 ? 2 : entering[1] > .84 ? 1 : 0;
    setActive(current);
    controls.hidden = false;
    controls.classList.toggle('turning', first < .91 || entering.slice(1).some(t => t > .03 && t < .97));

    cards.forEach((card, i) => {
      const t = entering[i];
      const next = entering[i + 1] || 0;
      if ((i > 0 && t === 0) || next === 1) {
        card.style.visibility = 'hidden';
        return;
      }
      card.style.visibility = '';
      let transform;
      if (next > 0) {
        transform = 'perspective(1600px) translateX(' + (4.5 * next) + '%) rotateZ(' + (4.6 * next) + 'deg) rotateY(' + (-11 * next) + 'deg) scale(' + (1 - .17 * next) + ')';
      } else if (i === 0) {
        const tilt = 1 - t;
        transform = 'perspective(1100px) rotateX(' + (28 * tilt) + 'deg) scale(' + (1 - .34 * tilt) + ')';
      } else {
        const tilt = 1 - t;
        // The right corner crosses the bottom edge first. The coloured
        // face passes over the previous card before its interface resolves.
        transform = 'translateY(' + (114 * tilt) + '%) perspective(1600px) rotateZ(' + (-4.8 * tilt) + 'deg) rotateX(' + (12 * tilt) + 'deg) scale(' + (1 + .05 * tilt) + ')';
      }
      card.style.transform = transform;
      const detail = i === 0 ? clamp((t - .38) / .59) : clamp((t - .58) / .38);
      card.style.setProperty('--detail', smooth(detail).toFixed(3));
    });
  }

  function schedule() {
    if (inView && !frame) frame = requestAnimationFrame(render);
  }

  function layout() {
    navHeight = nav.offsetHeight;
    section.classList.toggle('is-stacked', motion.matches && innerHeight - navHeight >= 520);
    if (section.classList.contains('is-stacked') && cards.some(card => card.scrollHeight > stage.offsetHeight + 1)) {
      section.classList.remove('is-stacked');
    }
    if (section.classList.contains('is-stacked')) {
      render();
    } else {
      active = -1;
      controls.hidden = true;
      cards.forEach(card => {
        card.inert = false;
        card.style.removeProperty('visibility');
        card.style.removeProperty('transform');
        card.style.removeProperty('--detail');
      });
    }
  }

  function showLayer(index, behavior) {
    const start = scrollY + section.getBoundingClientRect().top - navHeight;
    const distance = section.offsetHeight - stage.offsetHeight;
    scrollTo({top: start + stops[index] * distance, behavior});
  }

  // Direct links to a layer refer to its resting position in the stack.
  function restoreAnchor() {
    if (!section.classList.contains('is-stacked')) return;
    const index = cards.findIndex(card => '#' + card.id === location.hash);
    if (index >= 0) showLayer(index, 'instant');
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    const index = active + Number(button.dataset.layerStep);
    if (index >= 0 && index < cards.length) showLayer(index, 'smooth');
  }));

  if ('IntersectionObserver' in window) {
    const titleObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        copy.classList.add('is-arriving');
        titleObserver.disconnect();
      }
    }, {threshold: .25});
    titleObserver.observe(copy);
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    }, {rootMargin: '120px 0px'}).observe(section);
  } else {
    inView = true;
  }
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', layout);
  addEventListener('pageshow', () => { layout(); restoreAnchor(); });
  addEventListener('hashchange', restoreAnchor);
  motion.addEventListener('change', layout);
  layout();
})();
