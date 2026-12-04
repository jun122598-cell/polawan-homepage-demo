export function initIndustryCases({root, reduce, getPaused}) {
  if (!root) return;
  const menu = root.querySelector('[role="tablist"]');
  const tabs = Array.from(menu.querySelectorAll('[role="tab"]'));
  const groups = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const stage = root.querySelector('.film-stage');
  const narrow = matchMedia('(max-width: 767px)');
  let current = 0;
  let visible = false;
  let reading = false;
  let timer;

  function expand(group, selected = group.firstElementChild) {
    for (const card of group.children) {
      const expanded = card === selected;
      card.classList.toggle('is-active', expanded);
      card.querySelector('.case-compact').inert = expanded || narrow.matches;
      card.querySelector('.case-detail').inert = !expanded && !narrow.matches;
    }
  }

  function schedule() {
    clearTimeout(timer);
    if (!visible || document.hidden || getPaused() || reduce.matches || reading ||
        stage.contains(document.activeElement)) return;
    timer = setTimeout(() => select((current + 1) % tabs.length), 8000);
  }

  function select(index) {
    current = index;
    tabs.forEach((tab, i) => {
      const selected = index === i;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      groups[i].hidden = !selected;
    });
    expand(groups[index]);
    menu.style.setProperty('--film-index', index);
    schedule();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      let index;
      switch (event.key) {
        case 'ArrowLeft': index = (i + tabs.length - 1) % tabs.length; break;
        case 'ArrowRight': index = (i + 1) % tabs.length; break;
        case 'Home': index = 0; break;
        case 'End': index = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      select(index);
      tabs[index].focus({preventScroll: true});
    });
  });

  for (const group of groups) {
    for (const card of group.children) {
      card.addEventListener('pointerenter', event => {
        if (narrow.matches || event.pointerType !== 'mouse' || stage.contains(document.activeElement)) return;
        reading = true;
        clearTimeout(timer);
        expand(group, card);
      });
      card.addEventListener('focusin', () => {
        clearTimeout(timer);
        expand(group, card);
      });
      card.addEventListener('click', event => {
        if (!event.target.closest('a')) expand(group, card);
      });
    }
  }
  stage.addEventListener('pointerleave', () => {
    reading = false;
    if (!stage.contains(document.activeElement)) expand(groups[current]);
    schedule();
  });
  stage.addEventListener('focusout', event => {
    if (!stage.contains(event.relatedTarget)) {
      queueMicrotask(() => {
        if (!reading) expand(groups[current]);
        schedule();
      });
    }
  });

  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) reading = false;
    schedule();
  });
  visibility.observe(stage);
  const entrance = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('film-in-view');
        entrance.unobserve(entry.target);
      }
    }
  });
  root.classList.add('film-enhanced');
  for (const element of [root.querySelector('.film-heading'), menu, stage]) entrance.observe(element);
  narrow.addEventListener('change', () => {
    reading = false;
    expand(groups[current]);
    schedule();
  });
  document.addEventListener('visibilitychange', schedule);
  reduce.addEventListener('change', schedule);
  new MutationObserver(schedule).observe(document.documentElement, {attributes: true, attributeFilter: ['class']});
  select(0);
}
