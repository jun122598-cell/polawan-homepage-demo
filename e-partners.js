// Desktop reveals one composition; on narrow screens each portrait enters when its row arrives.
(() => {
  const section = document.getElementById('partners');
  if (!section || !('IntersectionObserver' in window)) return;
  const heading = section.querySelector('.ep-heading');
  const group = section.querySelector('.ep-people');
  const figures = [...group.querySelectorAll('.ep-person')];
  const compact = matchMedia('(max-width: 760px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const page = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) clear();
  });
  let entrances;

  function clear() {
    [heading, ...figures].forEach(element => element.classList.remove('ep-appear'));
  }

  function observeLayout() {
    entrances?.disconnect();
    clear();
    section.classList.toggle('ep-motion', !reduced.matches);
    if (reduced.matches) return;
    const targets = compact.matches ? figures : [group];
    entrances = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < .14) continue;
        const elements = entry.target === group ? figures : [entry.target];
        elements.forEach(element => element.classList.add('ep-appear'));
      }
    }, { threshold: .14 });
    [heading, ...targets].forEach(target => entrances.observe(target));
  }

  page.observe(section);
  compact.addEventListener('change', observeLayout);
  reduced.addEventListener('change', observeLayout);
  observeLayout();
})();
