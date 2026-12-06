(() => {
  const section = document.getElementById('positioning');
  if (!section || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    section.classList.add('is-arriving');
    observer.disconnect();
  }, { threshold: .28 });
  observer.observe(section);
})();
