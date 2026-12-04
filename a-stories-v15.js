export function initIndustryCases({root, reduce, getPaused}) {
  if (!root) return;
  const menu = root.querySelector('[role="tablist"]');
  const tabs = Array.from(menu.querySelectorAll('[role="tab"]'));
  const groups = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const stage = root.querySelector('.film-stage');
  const narrow = matchMedia('(max-width: 767px)');
  const count = root.querySelector('[data-company-count]');
  let current = 0;
  let scheduledCard = groups[0].firstElementChild;
  let visible = false;
  let reading = false;
  let timer;

  function expand(selected) {
    const cards = groups[current].children;
    for (const [index, card] of Array.from(cards).entries()) {
      const expanded = card === selected;
      card.classList.toggle('is-active', expanded);
      card.inert = narrow.matches && !expanded;
      card.querySelector('.case-compact').inert = expanded || narrow.matches;
      card.querySelector('.case-detail').inert = !expanded;
      if (expanded) count.textContent = (index + 1) + ' / ' + cards.length;
    }
  }

  function schedule() {
    clearTimeout(timer);
    if (!visible || document.hidden || getPaused() || reduce.matches || reading ||
        stage.contains(document.activeElement)) return;
    timer = setTimeout(() => step(1), 8000);
  }

  function step(direction) {
    const adjacent = direction > 0 ? scheduledCard.nextElementSibling : scheduledCard.previousElementSibling;
    if (adjacent) {
      scheduledCard = adjacent;
      expand(scheduledCard);
      schedule();
    } else {
      const index = (current + direction + groups.length) % groups.length;
      select(index, direction > 0 ? groups[index].firstElementChild : groups[index].lastElementChild);
    }
  }

  function select(index, card = groups[index].firstElementChild) {
    current = index;
    tabs.forEach((tab, i) => {
      const selected = index === i;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      groups[i].hidden = !selected;
    });
    scheduledCard = card;
    reading = false;
    expand(scheduledCard);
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

  root.querySelector('[data-company-prev]').addEventListener('click', () => step(-1));
  root.querySelector('[data-company-next]').addEventListener('click', () => step(1));

  for (const group of groups) {
    for (const card of group.children) {
      card.addEventListener('pointerenter', event => {
        if (narrow.matches || event.pointerType !== 'mouse' || stage.contains(document.activeElement)) return;
        reading = true;
        clearTimeout(timer);
        expand(card);
      });
      card.addEventListener('focusin', () => {
        clearTimeout(timer);
        expand(card);
      });
      card.addEventListener('click', () => expand(card));
    }
  }
  stage.addEventListener('pointerleave', () => {
    reading = false;
    if (!stage.contains(document.activeElement)) expand(scheduledCard);
    schedule();
  });
  stage.addEventListener('focusout', event => {
    if (!stage.contains(event.relatedTarget)) {
      queueMicrotask(() => {
        if (!reading) expand(scheduledCard);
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
    expand(scheduledCard);
    schedule();
  });
  document.addEventListener('visibilitychange', schedule);
  reduce.addEventListener('change', schedule);
  new MutationObserver(schedule).observe(document.documentElement, {attributes: true, attributeFilter: ['class']});
  select(0);
}
