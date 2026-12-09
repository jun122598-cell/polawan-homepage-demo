(() => {
  const frame = document.querySelector('.ep-tablet iframe');
  if (frame) {
    const glass = frame.parentElement;
    function fit() {
      const width = glass.clientWidth;
      if (!width) return;
      const scale = width / frame.offsetWidth;
      frame.style.transform = 'scale('+scale+')';
    }
    new ResizeObserver(fit).observe(glass);
    fit();
  } else if (parent !== window && new URLSearchParams(location.search).get('view') === 'tablet') {
    document.documentElement.classList.add('tablet-view');
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href.startsWith('#') && !link.target) link.target = '_parent';
    });
  }
})();
