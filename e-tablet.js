(() => {
  const frame = document.querySelector('.ep-tablet iframe');
  if (frame) {
    const glass = frame.parentElement;
    function fit() {
      const width = glass.clientWidth;
      if (!width) return;
      const scale = width / (width < 480 ? Math.max(480,width*1.32) : Math.max(960,width));
      frame.style.width = width/scale + 'px';
      frame.style.height = glass.clientHeight/scale + 'px';
      frame.style.transform = 'scale('+scale+')';
    }
    new ResizeObserver(fit).observe(glass);
    addEventListener('message', event => {
      if (event.source === frame.contentWindow && event.data === 'polawan:open-diagnosis') {
        location.hash = 'publish';
      }
    });
    fit();
  } else if (parent !== window && new URLSearchParams(location.search).get('view') === 'tablet') {
    document.documentElement.classList.add('tablet-view');
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href.startsWith('#') && !link.target) link.target = '_parent';
    });
    const diagnosis = document.querySelector('.account .solid');
    diagnosis.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      parent.postMessage('polawan:open-diagnosis', location.protocol === 'file:' ? '*' : location.origin);
    });
  }
})();
