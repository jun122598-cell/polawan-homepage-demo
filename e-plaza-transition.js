(() => {
  const html = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const marker = '_plaza_from';
  const supportsSnapshots = location.protocol !== 'file:' && window.isSecureContext &&
    'onpageswap' in window && 'onpagereveal' in window && 'startViewTransition' in document &&
    'navigation' in window;
  const isMarket = url => url.pathname.endsWith('/e-market.html');
  const isDemand = url => /\/e-demand(?:-v3|-network)?\.html$/.test(url.pathname);
  const current = new URL(location.href);
  const entered = current.searchParams.get(marker);
  let pending = '';
  let departureTimer = 0;
  let settleTimer = 0;

  function reset() {
    clearTimeout(departureTimer);
    clearTimeout(settleTimer);
    pending = '';
    delete html.dataset.plazaMotion;
  }

  // file:// documents can have independent storage origins. The destination
  // consumes this one-use flag before first paint and restores the original URL.
  if (isMarket(current) && entered !== null) {
    current.searchParams.delete(marker);
    try { history.replaceState(history.state, '', current.href); } catch { /* restricted file origins */ }
    const age = Date.now() - Number(entered);
    const type = performance.getEntriesByType('navigation')[0]?.type;
    if (!motion.matches && age >= 0 && age < 15000 && type === 'navigate') {
      html.dataset.plazaMotion = 'arriving';
      addEventListener('DOMContentLoaded', () => { settleTimer = setTimeout(reset, 950); }, {once:true});
    }
  }

  function targetOf(event) {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.altKey || event.shiftKey || event.metaKey) return;
    const anchor = event.target.closest?.('a[href]');
    if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
    // The offline ZIP can expose the demand plaza under the alias index.html.
    if (!document.getElementById('projects') || !document.getElementById('hero-title')) return;
    const url = new URL(anchor.href);
    if (url.protocol !== current.protocol || url.host !== current.host ||
        new URL('.',url).href !== new URL('.',current).href || !isMarket(url)) return;
    return url;
  }

  document.addEventListener('click', event => {
    const url = targetOf(event);
    if (!url || motion.matches) return;
    if (supportsSnapshots) {
      pending = url.href;
      // Keep native click behavior, referrers, history and scroll restoration.
      // An unrelated navigation after a canceled click must not inherit this intent.
      clearTimeout(settleTimer);
      settleTimer = setTimeout(reset, 2000);
      return;
    }
    event.preventDefault();
    if (departureTimer) return;
    html.dataset.plazaMotion = 'departing';
    url.searchParams.set(marker, String(Date.now()));
    departureTimer = setTimeout(() => {
      departureTimer = 0;
      location.assign(url.href);
    }, 260);
  });

  addEventListener('pageswap', event => {
    const transition = event.viewTransition;
    if (!transition) return;
    const destination = event.activation?.entry?.url;
    if (!motion.matches && pending && destination === pending) {
      clearTimeout(settleTimer);
      html.dataset.plazaMotion = 'snapshot-out';
    } else {
      transition.skipTransition();
    }
  });
  addEventListener('pagereveal', event => {
    const transition = event.viewTransition;
    if (!transition) return;
    const activation = window.navigation?.activation;
    const from = activation?.from?.url;
    const source = from ? new URL(from) : null;
    if (!motion.matches && activation?.navigationType === 'push' && source &&
        isDemand(source) && isMarket(current) && new URL('.',source).href === new URL('.',current).href) {
      html.dataset.plazaMotion = 'snapshot-in';
      transition.finished.finally(reset);
    } else {
      transition.skipTransition();
      reset();
    }
  });
  addEventListener('pageshow', event => { if (event.persisted) reset(); });
  addEventListener('pagehide', () => {
    clearTimeout(departureTimer);
    clearTimeout(settleTimer);
    departureTimer = 0;
  });
})();
