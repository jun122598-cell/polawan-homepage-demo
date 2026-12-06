// Open the brand's four-point silhouette from its centre as the welcome line appears.
(() => {
  const gate = document.querySelector('.eg-gate');
  if (!gate || !window.IntersectionObserver) return;
  const field = gate.querySelector('.eg-field');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let aperture;
  let observer;

  function outline(radius) {
    const points = Array.from({length: 96}, (_, i) => {
      const angle = 2 * Math.PI * i / 96;
      const coordinate = v => (50 + radius * Math.sign(v) * Math.pow(Math.abs(v), 3.2)).toFixed(2) + '%';
      return coordinate(Math.cos(angle)) + ' ' + coordinate(Math.sin(angle));
    });
    return 'polygon(' + points.join(',') + ')';
  }

  function configure() {
    observer?.disconnect();
    aperture?.cancel();
    gate.classList.remove('is-running');
    gate.toggleAttribute('data-animated', !reducedMotion.matches);
    if (reducedMotion.matches) return;
    aperture = field.animate([{clipPath: outline(78)}, {clipPath: outline(162)}],
      {duration: 1180, easing: 'cubic-bezier(.22,.68,.24,1)'});
    aperture.pause();
    aperture.currentTime = 0;
    observer = new IntersectionObserver(([entry]) => {
      const visible = entry.intersectionRect.height;
      const possible = Math.min(entry.boundingClientRect.height, innerHeight);
      if (!entry.isIntersecting || visible < possible * .5) return;
      gate.classList.add('is-running');
      aperture.play();
      observer.disconnect();
    }, {threshold: Array.from({length: 11}, (_, i) => i / 10)});
    observer.observe(gate);
  }
  configure();
  reducedMotion.addEventListener('change', configure);
})();
