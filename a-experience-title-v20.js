// Color moves through the heading; its text and layout remain fixed.
export function initExperienceTitle({root, reduce, getPaused = () => false}) {
  const title = root?.querySelector('#experience-title');
  if (!title) return {sync() {}};
  if (!title.dataset.titlePrepared) {
    const label = title.innerText.replace(/\s+/g, '');
    let index = 0;
    for (const node of [...title.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const fragment = document.createDocumentFragment();
      for (const character of Array.from(node.textContent)) {
        const letter = document.createElement('span');
        letter.className = 'experience-title-letter';
        letter.textContent = character;
        letter.setAttribute('aria-hidden', 'true');
        letter.style.setProperty('--letter-delay', `${index++ * .12}s`);
        fragment.append(letter);
      }
      node.replaceWith(fragment);
    }
    title.setAttribute('aria-label', label);
    title.dataset.titlePrepared = 'true';
  }
  const rect = root.getBoundingClientRect();
  let visible = rect.bottom > 0 && rect.top < innerHeight;
  const sync = () => {
    title.dataset.titleMotion = visible && !document.hidden && !reduce?.matches && !getPaused() ? 'running' : 'paused';
  };
  new IntersectionObserver(entries => {visible = entries[0].isIntersecting;sync();}, {threshold: .05}).observe(root);
  document.addEventListener('visibilitychange', sync);
  reduce?.addEventListener('change', sync);
  sync();
  return {sync};
}
