(() => {
  const square = document.getElementById('square');
  const search = square.querySelector('input[type="search"]');
  const filterMenu = square.querySelector('.es-filter');
  const filters = [...filterMenu.querySelectorAll('select')];
  const projects = [...square.querySelectorAll('.es-project')];
  const empty = square.querySelector('.ep-empty');
  const count = square.querySelector('[data-project-count]');

  function filterProjects() {
    const query = search.value.trim().toLocaleLowerCase();
    let shown = 0;
    for (const project of projects) {
      const matchesFilters = filters.every(field => !field.value || field.value === project.dataset[field.name]);
      project.hidden = !matchesFilters || !project.textContent.toLocaleLowerCase().includes(query);
      if (!project.hidden) shown++;
    }
    count.textContent = shown + ' 条需求';
    empty.hidden = shown > 0;
  }

  search.addEventListener('input', filterProjects);
  filterMenu.addEventListener('change', filterProjects);
  function closeFilters() {
    filterMenu.open = false;
    filterMenu.querySelector('summary').focus({preventScroll:true});
  }
  filterMenu.querySelector('[data-apply-filter]').addEventListener('click', closeFilters);
  filterMenu.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeFilters();
  });
  document.addEventListener('pointerdown', event => {
    if (filterMenu.open && !filterMenu.contains(event.target)) filterMenu.open = false;
  });
  empty.querySelector('button').addEventListener('click', () => {
    search.value = '';
    filters.forEach(field => { field.selectedIndex = 0; });
    filterProjects();
    search.focus({preventScroll:true});
  });

  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('ep-entered');
        reveal.unobserve(entry.target);
      }
    }
  }, {threshold: .12});
  document.querySelectorAll('.ep-sheet').forEach(card => reveal.observe(card));
})();
